import { useState, useRef, useEffect, useMemo } from 'react';
import {
    Box,
    Flex,
    Image,
    Text,
    Heading,
    IconButton,
    Drawer,
    DrawerBody,
    DrawerOverlay,
    DrawerContent,
    useDisclosure,
    useBreakpointValue,
    Grid,
    GridItem,
    Stack,
    VStack,
    HStack,
    Input,
    InputGroup,
    InputLeftElement,
    InputRightElement,
    Skeleton,
    Button,
    Divider,
    useColorMode
} from "@chakra-ui/react";
import { HamburgerIcon, ChevronLeftIcon, ChevronRightIcon, SearchIcon, CloseIcon, RepeatIcon } from "@chakra-ui/icons";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ExploreSidebar from '../component/ExploreSidebar';
import CanvasBlockViewer from '../component/CanvasBlockViewer';
import SpeciesProfileSection from '../component/SpeciesProfileSection';
import { CELL_TYPES, NUTRITION_MODES, REPRODUCTION_TYPES, TAXONOMY_LEVELS, fetchTaxonomyList } from '../services/api';

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Parent field mapping for child lookup
const PARENT_FIELD_MAP = {
    phylums: 'kingdom_id',
    classes: 'phylum_id',
    orders: 'class_id',
    families: 'order_id',
    genuses: 'family_id',
    species: 'genus_id',
};

// Parent field of the item itself (for sibling lookup)
const SELF_PARENT_FIELD_MAP = {
    kingdoms: null,
    phylums: 'kingdom_id',
    classes: 'phylum_id',
    orders: 'class_id',
    families: 'order_id',
    genuses: 'family_id',
    species: 'genus_id',
};

function getChildLevel(currentKey) {
    const idx = TAXONOMY_LEVELS.findIndex((l) => l.key === currentKey);
    if (idx === -1 || idx >= TAXONOMY_LEVELS.length - 1) return null;
    return TAXONOMY_LEVELS[idx + 1];
}

// ────────────────────────────────────────────────────────────────────────────
// Right sidebar content component
// ────────────────────────────────────────────────────────────────────────────
function RightSidebarContent({
    selectedItem,
    selectedLevel,
    childLevel,
    childItems,
    childLoading,
    childError,
    childSearch,
    setChildSearch,
    filteredChildren,
    siblingItems,
    siblingLoading,
    siblingSearch,
    setSiblingSearch,
    filteredSiblings,
    onSelectItem,
    onRetry,
}) {
    const { colorMode } = useColorMode();
    const isDark = colorMode === "dark";

    if (!selectedItem) {
        return (
            <Box w="100%" h="100%" py={4} px={3} display="flex" flexDirection="column" alignItems="center" justifyContent="center" minH="200px">
                <Text fontSize="xs" color="gray.400" fontWeight="bold" textAlign="center" fontStyle="italic">
                    Chọn một mục ở sidebar trái để xem thông tin
                </Text>
            </Box>
        );
    }

    const cellLabel = CELL_TYPES[selectedItem.cell_type] || selectedItem.cell_type || '—';
    const nutritionLabel = NUTRITION_MODES[selectedItem.nutrition_mode] || selectedItem.nutrition_mode || '—';
    const reproductionLabel = REPRODUCTION_TYPES[selectedItem.reproduction_type] || selectedItem.reproduction_type || '—';

    return (
        <Box w="100%" py={4} px={3} display="flex" flexDirection="column" color={isDark ? "white" : "gray.900"}>
            <VStack align="stretch" spacing={3}>

                {/* Header */}
                <Box pb={3} textAlign="center">
                    <Heading size="xs" color={isDark ? "white" : "gray.900"} fontWeight="900" textTransform="uppercase" letterSpacing="1px">
                        Thông Tin
                    </Heading>
                </Box>

                <Divider borderColor={isDark ? "whiteAlpha.200" : "gray.200"} />

                {/* Selected item summary card */}
                <Box py={1}>
                    {/* Level badges */}
                    <HStack mb={2} spacing={1.5} flexWrap="wrap">
                        <Box
                            px={2} py={0.5}
                            bg="black" color="white"
                            fontSize="9px" fontWeight="900"
                            textTransform="uppercase" letterSpacing="0.5px"
                        >
                            {selectedLevel?.name}
                        </Box>
                        {selectedLevel?.englishName && (
                            <Box
                                px={2} py={0.5}
                                border="2px solid black"
                                fontSize="9px" fontWeight="700"
                                color="gray.600"
                                textTransform="uppercase" letterSpacing="0.5px"
                            >
                                {selectedLevel.englishName}
                            </Box>
                        )}
                    </HStack>

                    {/* Names */}
                    <Box mb={3}>
                        <Text fontSize="sm" fontWeight="900" color="gray.900" lineHeight="tight">
                            {selectedItem.normal_name || selectedItem.science_name}
                        </Text>
                        {selectedItem.science_name && selectedItem.normal_name && (
                            <Text fontSize="10px" fontStyle="italic" color="gray.500" mt={0.5}>
                                {selectedItem.science_name}
                            </Text>
                        )}
                    </Box>

                    {/* Bio stats */}
                    <VStack align="stretch" spacing={1.5}>
                        {[
                            { label: 'Tế bào', value: cellLabel },
                            { label: 'Dinh dưỡng', value: nutritionLabel },
                            { label: 'Sinh sản', value: reproductionLabel },
                        ].map(({ label, value }) => (
                            <Flex key={label} justify="space-between" align="center">
                                <Text fontSize="9px" fontWeight="700" color="gray.500" textTransform="uppercase" letterSpacing="0.3px">
                                    {label}
                                </Text>
                                <Text fontSize="10px" fontWeight="800" color="gray.900">
                                    {value}
                                </Text>
                            </Flex>
                        ))}
                    </VStack>
                </Box>

                <Divider borderColor="gray.200" />

                {/* Sibling level section — same level, same parent */}
                {siblingItems.length > 0 && (
                    <Box>
                        <Box pb={2}>
                            <Heading size="xs" color="gray.900" fontWeight="900" textTransform="uppercase" letterSpacing="1px">
                                {selectedLevel?.name} khác
                            </Heading>
                        </Box>

                        {/* Sibling search */}
                        {siblingItems.filter(i => i._id !== selectedItem._id).length > 5 && (
                            <Box position="relative" mb={2.5} mr="3px" w="calc(100% - 3px)">
                                <Box position="absolute" top="2px" right="-2px" w="100%" h="100%" bg="black" zIndex={1} />
                                <InputGroup
                                    size="xs" position="relative" zIndex={2}
                                    transition="transform 0.15s"
                                    _hover={{ transform: 'translate(2px, 2px)' }}
                                    _focusWithin={{ transform: 'translate(2px, 2px)' }}
                                >
                                    <InputLeftElement pointerEvents="none">
                                        <SearchIcon color="gray.500" boxSize="10px" />
                                    </InputLeftElement>
                                    <Input
                                        placeholder={`Lọc ${selectedLevel?.name?.toLowerCase()}...`}
                                        borderRadius="0" bg="white" border="2px solid black"
                                        fontSize="10px" fontWeight="medium"
                                        value={siblingSearch}
                                        onChange={(e) => setSiblingSearch(e.target.value)}
                                        _hover={{ bg: 'gray.50' }}
                                        _focus={{ bg: 'white', borderColor: 'black', boxShadow: 'none' }}
                                    />
                                    {siblingSearch && (
                                        <InputRightElement>
                                            <IconButton
                                                size="xs" variant="ghost" borderRadius="0"
                                                icon={<CloseIcon boxSize="8px" />}
                                                onClick={() => setSiblingSearch('')}
                                                aria-label="Clear"
                                            />
                                        </InputRightElement>
                                    )}
                                </InputGroup>
                            </Box>
                        )}

                        {siblingLoading && (
                            <VStack spacing={2} mt={1}>
                                {[1, 2, 3].map((i) => (
                                    <Skeleton key={i} height="36px" w="100%" borderRadius="0" startColor="gray.100" endColor="gray.300" />
                                ))}
                            </VStack>
                        )}

                        {!siblingLoading && (
                            filteredSiblings.filter(i => i._id !== selectedItem._id).length === 0 ? (
                                <Box textAlign="center" py={3}>
                                    <Text fontSize="xs" color="gray.400" fontWeight="bold">Không có kết quả.</Text>
                                </Box>
                            ) : (
                                <VStack align="stretch" spacing={2.5}>
                                    {filteredSiblings.filter(i => i._id !== selectedItem._id).map((item) => (
                                        <Box key={item._id} position="relative" mr="3px" w="calc(100% - 3px)" role="group">
                                            <Box position="absolute" top="3px" right="-3px" w="100%" h="100%" bg={isDark ? "white" : "black"} zIndex={1} />
                                            <Box
                                                position="relative" zIndex={2}
                                                bg={isDark ? "#17243e" : "white"}
                                                border={isDark ? "2px solid white" : "3px solid black"} p={2}
                                                cursor="pointer"
                                                transition="transform 0.15s ease-in-out, background-color 0.15s ease-in-out"
                                                _hover={{ bg: 'green.500', transform: 'translate(3px, 3px)' }}
                                                onClick={() => onSelectItem(item, selectedLevel)}
                                            >
                                                <Text
                                                    fontSize="xs" fontWeight="bold"
                                                    color={isDark ? "white" : "gray.900"}
                                                    isTruncated lineHeight="tight"
                                                    transition="color 0.15s"
                                                    _groupHover={{ color: 'white' }}
                                                >
                                                    {item.normal_name || item.science_name}
                                                </Text>
                                                {item.science_name && item.normal_name && (
                                                    <Text
                                                        fontSize="9px" fontStyle="italic"
                                                        color={isDark ? "gray.400" : "gray.500"}
                                                        isTruncated transition="color 0.15s"
                                                        _groupHover={{ color: 'white' }}
                                                    >
                                                        {item.science_name}
                                                    </Text>
                                                )}
                                            </Box>
                                        </Box>
                                    ))}
                                </VStack>
                            )
                        )}
                    </Box>
                )}

                <Divider borderColor="gray.200" />

                {childLevel ? (
                    <Box>
                        {/* Child header */}
                        <Box pb={2}>
                            <Heading size="xs" color="gray.900" fontWeight="900" textTransform="uppercase" letterSpacing="1px">
                                {childLevel.name}
                            </Heading>
                        </Box>

                        {/* Child search */}
                        {childItems.length > 5 && (
                            <Box position="relative" mb={2.5} mr="3px" w="calc(100% - 3px)">
                                <Box
                                    position="absolute" top="2px" right="-2px"
                                    w="100%" h="100%" bg="black" zIndex={1}
                                />
                                <InputGroup
                                    size="xs"
                                    position="relative" zIndex={2}
                                    transition="transform 0.15s"
                                    _hover={{ transform: 'translate(2px, 2px)' }}
                                    _focusWithin={{ transform: 'translate(2px, 2px)' }}
                                >
                                    <InputLeftElement pointerEvents="none">
                                        <SearchIcon color="gray.500" boxSize="10px" />
                                    </InputLeftElement>
                                    <Input
                                        placeholder={`Lọc ${childLevel.name.toLowerCase()}...`}
                                        borderRadius="0"
                                        bg="white"
                                        border="2px solid black"
                                        fontSize="10px"
                                        fontWeight="medium"
                                        value={childSearch}
                                        onChange={(e) => setChildSearch(e.target.value)}
                                        _hover={{ bg: 'gray.50' }}
                                        _focus={{ bg: 'white', borderColor: 'black', boxShadow: 'none' }}
                                    />
                                    {childSearch && (
                                        <InputRightElement>
                                            <IconButton
                                                size="xs" variant="ghost" borderRadius="0"
                                                icon={<CloseIcon boxSize="8px" />}
                                                onClick={() => setChildSearch('')}
                                                aria-label="Clear"
                                            />
                                        </InputRightElement>
                                    )}
                                </InputGroup>
                            </Box>
                        )}

                        {/* Loading */}
                        {childLoading && (
                            <VStack spacing={2} mt={1}>
                                {[1, 2, 3].map((i) => (
                                    <Skeleton key={i} height="36px" w="100%" borderRadius="0" startColor="gray.100" endColor="gray.300" />
                                ))}
                            </VStack>
                        )}

                        {/* Error */}
                        {childError && !childLoading && (
                            <VStack py={2} spacing={1.5} align="center" bg="red.50" border="1px solid red" p={3}>
                                <Text fontSize="10px" color="red.600" textAlign="center" fontWeight="bold">{childError}</Text>
                                <Button size="xs" leftIcon={<RepeatIcon />} colorScheme="red" variant="outline" borderRadius="0" onClick={onRetry}>
                                    Thử lại
                                </Button>
                            </VStack>
                        )}

                        {/* Child list */}
                        {!childLoading && !childError && (
                            filteredChildren.length === 0 ? (
                                <Box textAlign="center" py={4}>
                                    <Text fontSize="xs" color="gray.400" fontWeight="bold">
                                        {childItems.length === 0
                                            ? `Chưa có ${childLevel.name.toLowerCase()} nào.`
                                            : 'Không có kết quả.'}
                                    </Text>
                                </Box>
                            ) : (
                                <VStack align="stretch" spacing={2.5}>
                                    {filteredChildren.map((item) => (
                                        <Box key={item._id} position="relative" mr="3px" w="calc(100% - 3px)" role="group">
                                            {/* Shadow */}
                                            <Box
                                                position="absolute" top="3px" right="-3px"
                                                w="100%" h="100%" bg={isDark ? "white" : "black"} zIndex={1}
                                            />
                                            {/* Card */}
                                            <Box
                                                position="relative" zIndex={2}
                                                bg={isDark ? "#17243e" : "white"} border={isDark ? "2px solid white" : "3px solid black"} p={2}
                                                cursor="pointer"
                                                transition="transform 0.15s ease-in-out, background-color 0.15s ease-in-out"
                                                _hover={{ bg: 'green.500', transform: 'translate(3px, 3px)' }}
                                                onClick={() => onSelectItem(item, childLevel)}
                                            >
                                                <Text
                                                    fontSize="xs" fontWeight="bold"
                                                    color={isDark ? "white" : "gray.900"} isTruncated lineHeight="tight"
                                                    transition="color 0.15s"
                                                    _groupHover={{ color: 'white' }}
                                                >
                                                    {item.normal_name || item.science_name}
                                                </Text>
                                                {item.science_name && item.normal_name && (
                                                    <Text
                                                        fontSize="9px" fontStyle="italic"
                                                        color={isDark ? "gray.400" : "gray.500"} isTruncated
                                                        transition="color 0.15s"
                                                        _groupHover={{ color: 'white' }}
                                                    >
                                                        {item.science_name}
                                                    </Text>
                                                )}
                                            </Box>
                                        </Box>
                                    ))}
                                </VStack>
                            )
                        )}
                    </Box>
                ) : selectedItem ? (
                    <Box textAlign="center" py={4}>
                        <Text fontSize="xs" color="gray.400" fontWeight="bold" fontStyle="italic">
                            Đây là cấp phân loại thấp nhất.
                        </Text>
                    </Box>
                ) : null}

            </VStack>
        </Box>
    );
}


function ExploreDefaultHero() {
    const { colorMode } = useColorMode();
    const isDark = colorMode === "dark";

    const containerRef = useRef(null);
    const headingRef = useRef(null);
    const textRef = useRef(null);
    const showcaseRef = useRef(null);
    const forestRef = useRef(null);
    const forestImages = ['/images/backgrounds/rung2.jpg', '/images/backgrounds/rung1.jpg'];
    const [forestImgIndex, setForestImgIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setForestImgIndex((prev) => (prev + 1) % forestImages.length);
        }, 10000);
        return () => clearInterval(timer);
    }, [forestImages.length]);

    const titleText = "Khám phá thế giới sinh vật";

    useGSAP(() => {
        const chars = headingRef.current?.querySelectorAll('.hero-char');
        if (!chars || chars.length === 0) return;

        const tl = gsap.timeline({ delay: 0.2 });

        tl.fromTo(
            chars,
            {
                y: (i) => (i % 2 === 0 ? -90 : 90),
                opacity: 0,
                rotate: (i) => (i % 2 === 0 ? -10 : 10),
                scale: 0.85,
            },
            {
                y: 0,
                opacity: 1,
                rotate: 0,
                scale: 1,
                duration: 0.85,
                ease: 'back.out(1.4)',
                stagger: 0.035,
            }
        ).fromTo(
            textRef.current,
            { y: 25, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.75, ease: 'power2.out' },
            "-=0.4"
        );
    }, { scope: containerRef });

    useGSAP(() => {
        if (!showcaseRef.current) return;

        gsap.fromTo(
            '.showcase-text-item',
            {
                x: -60,
                opacity: 0,
                filter: 'blur(8px)',
            },
            {
                x: 0,
                opacity: 1,
                filter: 'blur(0px)',
                duration: 1.6,
                ease: 'power2.out',
                stagger: 0.35,
                scrollTrigger: {
                    trigger: showcaseRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none none',
                },
            }
        );

        gsap.fromTo(
            '.showcase-fox-img',
            {
                scale: 0.85,
                y: 50,
                rotate: 1.5,
                opacity: 0,
            },
            {
                scale: 1,
                y: 0,
                rotate: 0,
                opacity: 1,
                duration: 1.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: showcaseRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none none',
                },
            }
        );

        gsap.fromTo(
            '.showcase-bear-img',
            {
                scale: 0.65,
                x: -35,
                y: 50,
                rotate: -3,
                opacity: 0,
            },
            {
                scale: 1,
                x: 0,
                y: 0,
                rotate: 0,
                opacity: 1,
                duration: 1.6,
                delay: 0.45,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: showcaseRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none none',
                },
            }
        );
    }, { scope: showcaseRef });

    useGSAP(() => {
        if (!forestRef.current) return;

        gsap.fromTo(
            '.forest-text-item',
            {
                x: 60,
                opacity: 0,
                filter: 'blur(8px)',
            },
            {
                x: 0,
                opacity: 1,
                filter: 'blur(0px)',
                duration: 1.6,
                ease: 'power2.out',
                stagger: 0.35,
                scrollTrigger: {
                    trigger: forestRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none none',
                },
            }
        );

        gsap.fromTo(
            '.forest-main-img',
            {
                scale: 0.85,
                y: 50,
                rotate: -1.5,
                opacity: 0,
            },
            {
                scale: 1,
                y: 0,
                rotate: 0,
                opacity: 1,
                duration: 1.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: forestRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none none',
                },
            }
        );
    }, { scope: forestRef });

    return (
        <Box w="100%">
            <Box
                ref={containerRef}
                position="relative"
                w="100%"
                minH="calc(100vh - 76px)"
                h="calc(100vh - 76px)"
                overflow="hidden"
                display="flex"
                flexDirection="column"
                justifyContent="flex-end"
                p={{ base: 6, sm: 8, md: 12, xl: 16 }}
                bg="#2A241F"
                bgImage="url('/images/backgrounds/explore.jpg')"
                bgSize="cover"
                bgPosition="center"
                bgRepeat="no-repeat"
            >
                <Box
                    position="absolute"
                    inset={0}
                    bg="blackAlpha.200"
                    zIndex={1}
                />

                <Box
                    position="relative"
                    zIndex={2}
                    maxW={{ base: "100%", md: "850px", xl: "1000px" }}
                >
                    <Heading
                        ref={headingRef}
                        as="h1"
                        fontSize={{ base: "2xl", sm: "3xl", md: "5xl", lg: "6xl" }}
                        fontWeight="900"
                        color="white"
                        lineHeight="1.15"
                        letterSpacing="-0.5px"
                        mb={{ base: 2, md: 3 }}
                        textShadow="0 2px 12px rgba(0,0,0,0.85)"
                    >
                        {titleText.split(' ').map((word, wIdx) => (
                            <Box as="span" key={wIdx} display="inline-block" whiteSpace="nowrap" mr="0.28em">
                                {word.split('').map((char, cIdx) => (
                                    <Box
                                        as="span"
                                        key={cIdx}
                                        className="hero-char"
                                        display="inline-block"
                                        opacity={0}
                                    >
                                        {char}
                                    </Box>
                                ))}
                            </Box>
                        ))}
                    </Heading>

                    <Text
                        ref={textRef}
                        fontSize={{ base: "xs", sm: "sm", md: "md", lg: "lg" }}
                        color="white"
                        maxW="720px"
                        lineHeight="1.6"
                        fontWeight="600"
                        textShadow="0 2px 10px rgba(0,0,0,0.85)"
                        opacity={0}
                    >
                        Tra cứu và nghiên cứu cây phả hệ sinh học từ các Giới, Ngành, Lớp, Bộ, Họ, Chi cho đến từng Loài sinh vật trên Trái Đất.
                    </Text>
                </Box>
            </Box>

            <Box
                ref={showcaseRef}
                w="100%"
                bg={isDark ? "#080d1a" : "white"}
                py={{ base: 12, md: 16, lg: 24 }}
                px={{ base: 6, sm: 8, md: 12, xl: 16 }}
                position="relative"
                transition="background-color 0.25s ease"
            >
                <Grid
                    templateColumns={{ base: "1fr", lg: "1.1fr 1fr" }}
                    gap={{ base: 10, lg: 16 }}
                    alignItems="center"
                    maxW="1400px"
                    mx="auto"
                >
                    <VStack align="flex-start" spacing={5}>
                        <Heading
                            as="h2"
                            className="showcase-text-item"
                            fontSize={{ base: "2xl", sm: "3xl", md: "4xl", xl: "5xl" }}
                            fontWeight="900"
                            color={isDark ? "white" : "gray.900"}
                            lineHeight="1.2"
                            letterSpacing="-0.5px"
                            opacity={0}
                        >
                            Sự thích nghi của động vật hoang dã
                        </Heading>

                        <Text
                            className="showcase-text-item"
                            fontSize={{ base: "sm", md: "md", lg: "lg" }}
                            color={isDark ? "gray.300" : "gray.700"}
                            lineHeight="1.8"
                            opacity={0}
                        >
                            Trong môi trường tự nhiên khắc nghiệt, mỗi loài sinh vật đều tiến hóa những đặc điểm độc đáo để sinh tồn. Từ lớp lông kép dày dặn giữ nhiệt và thính giác siêu nhạy của loài Cáo đến lớp mỡ cách nhiệt dày cùng sức bền vượt trội của Gấu Bắc Cực.
                        </Text>

                        <Text
                            className="showcase-text-item"
                            fontSize={{ base: "sm", md: "md", lg: "lg" }}
                            color={isDark ? "gray.300" : "gray.700"}
                            lineHeight="1.8"
                            opacity={0}
                        >
                            Việc nghiên cứu và tìm hiểu các mắt xích trong cây phả hệ sinh học giúp chúng ta hiểu rõ hơn về quá trình chọn lọc tự nhiên, mối liên kết giữa các loài và tầm quan trọng của việc bảo tồn đa dạng sinh thái toàn cầu.
                        </Text>
                    </VStack>

                    <Box
                        position="relative"
                        w="100%"
                        minH={{ base: "380px", sm: "460px", md: "540px", lg: "600px" }}
                        display="flex"
                        alignItems="center"
                        justifyContent="flex-end"
                    >
                        <Box
                            className="showcase-fox-img"
                            position="relative"
                            w={{ base: "88%", sm: "86%", md: "84%", lg: "86%" }}
                            aspectRatio={{ base: 4 / 4.5, md: 4 / 4.8, lg: 4 / 5 }}
                            borderRadius={{ base: "16px", md: "24px" }}
                            overflow="hidden"
                            zIndex={1}
                            opacity={0}
                            bg="#2A241F"
                            bgImage="url('/images/backgrounds/cao.jpg')"
                            bgSize="cover"
                            bgPosition="center"
                            bgRepeat="no-repeat"
                            willChange="transform, opacity"
                        />

                        <Box
                            className="showcase-bear-img"
                            position="absolute"
                            left={{ base: "-8px", sm: "0px", md: "5px", lg: "-10px", xl: "0px" }}
                            bottom={{ base: "-35px", sm: "-25px", md: "-15px", lg: "-10px", xl: "-5px" }}
                            w={{ base: "62%", sm: "60%", md: "56%", lg: "58%" }}
                            aspectRatio={1 / 1}
                            borderRadius={{ base: "16px", md: "24px" }}
                            overflow="hidden"
                            zIndex={2}
                            opacity={0}
                            bg="#2A241F"
                            bgImage="url('/images/backgrounds/gaubc.jpg')"
                            bgSize="cover"
                            bgPosition="center"
                            bgRepeat="no-repeat"
                            willChange="transform, opacity"
                        />
                    </Box>
                </Grid>
            </Box>

            <Box
                w="100%"
                minH={{ base: "360px", sm: "450px", md: "550px", lg: "650px", xl: "750px" }}
                h={{ base: "360px", sm: "460px", md: "560px", lg: "700px", xl: "800px" }}
                position="relative"
                overflow="hidden"
                bg="#0B132B"
                bgImage="url('/images/backgrounds/mars_desert.png')"
                bgSize="cover"
                bgPosition="center"
                bgRepeat="no-repeat"
                bgAttachment="fixed"
            />

            <Box
                ref={forestRef}
                w="100%"
                bg={isDark ? "#080d1a" : "white"}
                py={{ base: 12, md: 16, lg: 24 }}
                px={{ base: 6, sm: 8, md: 12, xl: 16 }}
                position="relative"
                transition="background-color 0.25s ease"
            >
                <Grid
                    templateColumns={{ base: "1fr", lg: "1fr 1.1fr" }}
                    gap={{ base: 10, lg: 16 }}
                    alignItems="center"
                    maxW="1400px"
                    mx="auto"
                >
                    <Box
                        position="relative"
                        w="100%"
                        minH={{ base: "380px", sm: "460px", md: "540px", lg: "600px" }}
                        display="flex"
                        alignItems="center"
                        justifyContent="flex-start"
                    >
                        <Box
                            className="forest-main-img"
                            position="relative"
                            w={{ base: "100%", md: "92%", lg: "95%" }}
                            aspectRatio={{ base: 4 / 4.5, md: 4 / 4.8, lg: 4 / 5 }}
                            borderRadius={{ base: "16px", md: "24px" }}
                            overflow="hidden"
                            zIndex={1}
                            opacity={0}
                            bg="#1B2E1B"
                            willChange="transform, opacity"
                        >
                            {forestImages.map((imgSrc, idx) => (
                                <Box
                                    key={imgSrc}
                                    position="absolute"
                                    inset={0}
                                    bgImage={`url('${imgSrc}')`}
                                    bgSize="cover"
                                    bgPosition="center"
                                    bgRepeat="no-repeat"
                                    opacity={forestImgIndex === idx ? 1 : 0}
                                    transition="opacity 1.4s ease-in-out"
                                    willChange="opacity"
                                />
                            ))}
                        </Box>
                    </Box>

                    <VStack align="flex-start" spacing={5}>
                        <Heading
                            as="h2"
                            className="forest-text-item"
                            fontSize={{ base: "2xl", sm: "3xl", md: "4xl", xl: "5xl" }}
                            fontWeight="900"
                            color={isDark ? "white" : "gray.900"}
                            lineHeight="1.2"
                            letterSpacing="-0.5px"
                            opacity={0}
                        >
                            Hệ sinh thái rừng và thảm thực vật
                        </Heading>

                        <Text
                            className="forest-text-item"
                            fontSize={{ base: "sm", md: "md", lg: "lg" }}
                            color={isDark ? "gray.300" : "gray.700"}
                            lineHeight="1.8"
                            opacity={0}
                        >
                            Rừng là mái nhà nuôi dưỡng hơn 80% sự đa dạng sinh học trên cạn của Trái Đất. Từ những tầng tán lá cao vút hứng trọn ánh sáng mặt trời đến thảm thực vật tầng đáy ẩm ướt, mọi thành phần đều tham gia điều hòa chu trình khí hậu và dòng nước.
                        </Text>

                        <Text
                            className="forest-text-item"
                            fontSize={{ base: "sm", md: "md", lg: "lg" }}
                            color={isDark ? "gray.300" : "gray.700"}
                            lineHeight="1.8"
                            opacity={0}
                        >
                            Việc bảo tồn các cánh rừng nguyên sinh không chỉ bảo vệ nguồn gen quý giá của muôn loài mà còn duy trì sự bền vững cho toàn bộ sinh quyển trước những biến đổi không ngừng của thiên nhiên.
                        </Text>
                    </VStack>
                </Grid>
            </Box>
        </Box>
    );
}


function Explore() {
    const { colorMode } = useColorMode();
    const isDark = colorMode === "dark";

    const [selectedItem, setSelectedItem] = useState(null);
    const [selectedLevel, setSelectedLevel] = useState(null);
    const [isRightOpen, setIsRightOpen] = useState(false);
    const { isOpen: isLeftOpen, onOpen: onLeftOpen, onClose: onLeftClose } = useDisclosure();
    const { isOpen: isRightDrawerOpen, onOpen: onRightDrawerOpen, onClose: onRightDrawerClose } = useDisclosure();
    const isDesktop = useBreakpointValue({ base: false, lg: true });

    const hamburgerBtnRef = useRef();
    const rightBtnRef = useRef();

    // ── Right sidebar: child items state
    const [childItems, setChildItems] = useState([]);
    const [childLoading, setChildLoading] = useState(false);
    const [childError, setChildError] = useState(null);
    const [childSearch, setChildSearch] = useState('');

    // ── Sibling items state
    const [siblingItems, setSiblingItems] = useState([]);
    const [siblingLoading, setSiblingLoading] = useState(false);
    const [siblingSearch, setSiblingSearch] = useState('');

    const selfParentField = selectedLevel ? SELF_PARENT_FIELD_MAP[selectedLevel.key] : null;

    // Load sibling items whenever selection changes
    useEffect(() => {
        if (!selectedItem || !selectedLevel) {
            setSiblingItems([]);
            return;
        }
        setSiblingLoading(true);
        setSiblingSearch('');
        fetchTaxonomyList(selectedLevel.key)
            .then((data) => {
                let siblings;
                if (!selfParentField) {
                    // Top level (kingdoms) — all items are siblings
                    siblings = data;
                } else {
                    const parentVal = selectedItem[selfParentField];
                    siblings = data.filter((item) => {
                        const val = item[selfParentField];
                        if (!val || !parentVal) return false;
                        return val.toString() === parentVal.toString();
                    });
                }
                setSiblingItems(siblings);
            })
            .catch(() => setSiblingItems([]))
            .finally(() => setSiblingLoading(false));
    }, [selectedItem?._id, selectedLevel?.key]);

    const filteredSiblings = useMemo(() => {
        if (!siblingSearch.trim()) return siblingItems;
        const q = siblingSearch.toLowerCase();
        return siblingItems.filter(
            (item) =>
                (item.normal_name && item.normal_name.toLowerCase().includes(q)) ||
                (item.science_name && item.science_name.toLowerCase().includes(q))
        );
    }, [siblingItems, siblingSearch]);

    const childLevel = selectedItem && selectedLevel ? getChildLevel(selectedLevel.key) : null;
    const parentField = childLevel ? PARENT_FIELD_MAP[childLevel.key] : null;

    // Load child items whenever selection changes
    useEffect(() => {
        if (!selectedItem || !childLevel) {
            setChildItems([]);
            return;
        }
        setChildLoading(true);
        setChildError(null);
        setChildSearch('');
        fetchTaxonomyList(childLevel.key)
            .then((data) => {
                const filtered = data.filter((item) => {
                    const val = item[parentField];
                    if (!val) return false;
                    return val.toString() === selectedItem._id.toString();
                });
                setChildItems(filtered);
            })
            .catch(() => setChildError('Không thể tải dữ liệu cấp con.'))
            .finally(() => setChildLoading(false));
    }, [selectedItem?._id, childLevel?.key]);

    const filteredChildren = useMemo(() => {
        if (!childSearch.trim()) return childItems;
        const q = childSearch.toLowerCase();
        return childItems.filter(
            (item) =>
                (item.normal_name && item.normal_name.toLowerCase().includes(q)) ||
                (item.science_name && item.science_name.toLowerCase().includes(q))
        );
    }, [childItems, childSearch]);

    const handleSelectItem = (item, level) => {
        const isCurrentSelected = Boolean(
            selectedItem && item && (
                (selectedItem._id && item._id && selectedItem._id.toString() === item._id.toString()) ||
                (selectedItem.id && item.id && selectedItem.id.toString() === item.id.toString())
            )
        );

        if (isCurrentSelected) {
            setSelectedItem(null);
            setSelectedLevel(null);
            setIsRightOpen(false);
        } else {
            setSelectedItem(item);
            setSelectedLevel(level);
        }
        onLeftClose();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleRightBtnClick = () => {
        if (isDesktop) {
            setIsRightOpen(!isRightOpen);
        } else {
            onRightDrawerOpen();
        }
    };

    const getImageUrl = (url) => {
        if (!url) return null;
        if (typeof url !== 'string') return null;
        let cleanUrl = url;
        if (cleanUrl.includes('localhost:3000')) {
            cleanUrl = cleanUrl.replace(/https?:\/\/localhost:3000\/?/g, '/');
        }
        if (cleanUrl.startsWith('https://')) return cleanUrl;
        if (cleanUrl.startsWith('/')) return `https://the-earth-server.onrender.com${cleanUrl}`;
        return `https://the-earth-server.onrender.com/${cleanUrl}`;
    };

    const getContrastTextColor = (hexColor) => {
        if (!hexColor || hexColor === 'transparent') return 'black';
        const color = hexColor.replace('#', '');
        if (color.length !== 6) return 'black';
        const r = parseInt(color.substring(0, 2), 16);
        const g = parseInt(color.substring(2, 4), 16);
        const b = parseInt(color.substring(4, 6), 16);
        const yiq = (r * 299 + g * 587 + b * 114) / 1000;
        return yiq >= 128 ? 'black' : 'white';
    };

    const backgroundUrl = selectedItem?.background_url ? getImageUrl(selectedItem.background_url) : null;
    const thumbnailUrl = selectedItem?.thumbnail_url ? getImageUrl(selectedItem.thumbnail_url) : null;
    const themeBg = selectedItem?.theme_color || selectedItem?.bg_color || "transparent";
    const textColor = selectedItem?.text_color || getContrastTextColor(themeBg);
    const subTextColor = textColor === 'white' ? 'gray.300' : 'gray.700';

    return (
        <Box bg={isDark ? "#080d1a" : "gray.50"} minH="calc(100vh - 76px)" position="relative" transition="background-color 0.25s ease">
            {/* Mobile / Tablet Left Hamburger Button */}
            <IconButton
                ref={hamburgerBtnRef}
                icon={<HamburgerIcon boxSize="20px" />}
                aria-label="Open Taxonomy Menu"
                display={{ base: "inline-flex", lg: "none" }}
                position="fixed"
                top="82px"
                left="2"
                zIndex={700}
                borderRadius="0"
                border={isDark ? "2px solid white" : "3px solid black"}
                bg={isDark ? "gray.800" : "white"}
                color={isDark ? "white" : "black"}
                boxShadow="none"
                _hover={{ bg: "green.500", color: "white" }}
                _active={{ bg: "green.600" }}
                onClick={onLeftOpen}
            />

            {/* Right Sidebar Toggle Button - Only visible when an item is selected */}
            <IconButton
                ref={rightBtnRef}
                icon={isDesktop && isRightOpen ? <ChevronRightIcon boxSize="24px" /> : <ChevronLeftIcon boxSize="24px" />}
                aria-label="Toggle Right Sidebar"
                display={selectedItem ? "inline-flex" : "none"}
                position="fixed"
                top="82px"
                right={isDesktop && isRightOpen ? { lg: "180px", xl: "192px" } : "2"}
                zIndex={900}
                borderRadius="0"
                border={isDark ? "2px solid white" : "3px solid black"}
                bg={isDark ? "gray.800" : "white"}
                color={isDark ? "white" : "black"}
                boxShadow="none"
                transition="right 0.45s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.2s ease, color 0.2s ease"
                _hover={{ bg: "green.500", color: "white" }}
                _active={{ bg: "green.600" }}
                onClick={handleRightBtnClick}
            />


            {/* Mobile / Tablet Left Sidebar Drawer */}
            <Drawer placement="left" isOpen={isLeftOpen} onClose={onLeftClose} size="xs">
                <DrawerOverlay />
                <DrawerContent borderRight={isDark ? "3px solid white" : "3px solid black"} borderRadius="0" zIndex={1400}>
                    <DrawerBody p={0}>
                        <ExploreSidebar
                            selectedItem={selectedItem}
                            onSelectItem={handleSelectItem}
                        />
                    </DrawerBody>
                </DrawerContent>
            </Drawer>

            {/* Mobile / Tablet Right Sidebar Drawer */}
            <Drawer placement="right" isOpen={isRightDrawerOpen} onClose={onRightDrawerClose} size="xs">
                <DrawerOverlay />
                <DrawerContent borderLeft={isDark ? "3px solid white" : "3px solid black"} borderRadius="0" zIndex={1400}>
                    <DrawerBody p={0}>
                        <RightSidebarContent
                            selectedItem={selectedItem}
                            selectedLevel={selectedLevel}
                            childLevel={childLevel}
                            childItems={childItems}
                            childLoading={childLoading}
                            childError={childError}
                            childSearch={childSearch}
                            setChildSearch={setChildSearch}
                            filteredChildren={filteredChildren}
                            siblingItems={siblingItems}
                            siblingLoading={siblingLoading}
                            siblingSearch={siblingSearch}
                            setSiblingSearch={setSiblingSearch}
                            filteredSiblings={filteredSiblings}
                            parentField={parentField}
                            onSelectItem={handleSelectItem}
                            onRetry={() => {
                                setChildError(null);
                                setChildLoading(true);
                                fetchTaxonomyList(childLevel.key)
                                    .then((data) => setChildItems(data.filter((item) => item[parentField]?.toString() === selectedItem._id.toString())))
                                    .catch(() => setChildError('Không thể tải dữ liệu cấp con.'))
                                    .finally(() => setChildLoading(false));
                            }}
                        />
                    </DrawerBody>
                </DrawerContent>
            </Drawer>

            <Flex align="stretch">
                {/* Desktop Left Sidebar Column (Shown on lg >= 992px) */}
                <Box
                    display={{ base: "none", lg: "block" }}
                    w={{ lg: "220px", xl: "240px" }}
                    flexShrink={0}
                    position="sticky"
                    top="76px"
                    maxH="calc(100vh - 76px)"
                    overflowY="auto"
                    zIndex={800}
                    transition="top 0.35s ease-in-out, max-height 0.35s ease-in-out"
                    sx={{
                        '&::-webkit-scrollbar': {
                            width: '4px',
                        },
                        '&::-webkit-scrollbar-thumb': {
                            background: 'gray.300',
                        },
                    }}
                >
                    <ExploreSidebar
                        selectedItem={selectedItem}
                        onSelectItem={handleSelectItem}
                    />
                </Box>

                {/* Middle Content Area */}
                <Box
                    flex="1"
                    minH="calc(100vh - 76px)"
                    bg="gray.50"
                >
                    {!selectedItem ? (
                        <ExploreDefaultHero />
                    ) : (
                        <>
                            {/* Top Header Box (Box chứa màu nền) */}
                            <Box
                                bg={selectedItem?.theme_color || selectedItem?.bg_color || "transparent"}
                                position="relative"
                                overflow="hidden"
                                transition="background-color 0.3s ease"
                                pb={6}
                            >
                                {/* Full-width Background Image */}
                                {backgroundUrl && (
                                    <Image
                                        src={backgroundUrl}
                                        alt="Background"
                                        w="100%"
                                        h={{ base: "200px", md: "450px" }}
                                        objectFit="cover"
                                        position="absolute"
                                        top="30px"
                                        left="0"
                                        zIndex={1}
                                    />
                                )}

                                {/* Content overlay containing Avatar Image - Shifted further down and away from right margin */}
                                <Box
                                    position="relative"
                                    zIndex={2}
                                    p={{ base: 4, lg: 6 }}
                                    pt={{ base: backgroundUrl ? "120px" : 24, md: backgroundUrl ? "270px" : 20, lg: backgroundUrl ? "260px" : 16, xl: backgroundUrl ? "240px" : 16 }}
                                    pr={{ base: 10, md: "120px", lg: "140px", xl: "200px" }}
                                    display="flex"
                                    justifyContent="flex-end"
                                >
                                    {thumbnailUrl && (
                                        <Image
                                            src={thumbnailUrl}
                                            alt={selectedItem?.normal_name || ''}
                                            boxSize={{ base: "110px", sm: "150px", md: "260px", lg: "280px", xl: "320px" }}
                                            maxW="100%"
                                            aspectRatio="1"
                                            objectFit="cover"
                                            borderRadius="8px"
                                            boxShadow="lg"
                                            border="3px solid white"
                                        />
                                    )}
                                </Box>

                                {/* Name Section - Science Name on Top, Normal Name Below with Dynamic Color */}
                                {selectedItem && (selectedItem.normal_name || selectedItem.science_name) && (
                                    <Box
                                        position="relative"
                                        zIndex={2}
                                        pl={{ base: "54px", md: "70px" }}
                                        pr={{ base: 6, md: 10 }}
                                        py={2}
                                        mt={{ base: backgroundUrl ? "-40px" : "-10px", md: backgroundUrl ? "-60px" : "0px" }}
                                    >
                                        {/* Scientific Name (Tên khoa học) - On Top with Metallic Gold Color */}
                                        {selectedItem?.science_name && (
                                            <Text
                                                fontSize={{ base: "md", sm: "lg", md: "xl" }}
                                                fontStyle="italic"
                                                fontWeight="600"
                                                color="#C8AA6E"
                                                mb={1}
                                            >
                                                {selectedItem.science_name}
                                            </Text>
                                        )}

                                        {/* Normal Name (Tên thường gọi) - Below with Dynamic Contrast Color */}
                                        {selectedItem?.normal_name && (
                                            <Heading
                                                as="h1"
                                                fontSize={{ base: "2xl", sm: "3xl", md: "4xl", lg: "5xl" }}
                                                fontWeight="900"
                                                color={textColor}
                                                letterSpacing="-0.5px"
                                                transition="color 0.3s ease"
                                            >
                                                {selectedItem.normal_name}
                                            </Heading>
                                        )}
                                    </Box>
                                )}
                            </Box>

                            {/* Grid Box below the background color box for Biological Classification Data (3 Equal Full-Width Columns) */}
                            {selectedItem && (
                                <Box
                                    w="100%"
                                    bg="black"
                                    py={{ base: 4, sm: 5, md: 6 }}
                                    px={{ base: 3, sm: 6, md: 10, xl: 14 }}
                                >
                                    <Grid
                                        minH={{ base: "60px", sm: "80px", md: "95px" }}
                                        alignItems="center"
                                        templateColumns="repeat(3, 1fr)"
                                        gap={{ base: 2, sm: 4, md: 6, lg: 8 }}
                                    >
                                        {/* Cell Type */}
                                        <GridItem
                                            display="flex"
                                            alignItems="center"
                                            justifyContent="center"
                                            gap={{ base: "6px", sm: "10px", md: "14px" }}
                                            minW="0"
                                        >
                                            <Image
                                                src="/backgrounds/home/cell.png"
                                                boxSize={{ base: "20px", sm: "28px", md: "36px", lg: "44px" }}
                                                objectFit="contain"
                                                flexShrink={0}
                                            />
                                            <Box minW="0" overflow="hidden">
                                                <Text
                                                    fontSize={{ base: "9px", sm: "11px", md: "xs", lg: "sm" }}
                                                    color="#A1A1AA"
                                                    fontWeight="semibold"
                                                    isTruncated
                                                    lineHeight="tight"
                                                >
                                                    Loại Tế Bào
                                                </Text>
                                                <Text
                                                    fontSize={{ base: "10px", sm: "13px", md: "sm", lg: "md", xl: "lg" }}
                                                    color="white"
                                                    fontWeight="800"
                                                    isTruncated
                                                    mt={{ base: "1px", sm: "2px" }}
                                                >
                                                    {CELL_TYPES[selectedItem.cell_type] || "Chưa chọn"}
                                                </Text>
                                            </Box>
                                        </GridItem>

                                        {/* Nutrition Mode */}
                                        <GridItem
                                            display="flex"
                                            alignItems="center"
                                            justifyContent="center"
                                            gap={{ base: "6px", sm: "10px", md: "14px" }}
                                            minW="0"
                                        >
                                            <Image
                                                src="/backgrounds/home/nutrition.png"
                                                boxSize={{ base: "20px", sm: "28px", md: "36px", lg: "44px" }}
                                                objectFit="contain"
                                                flexShrink={0}
                                            />
                                            <Box minW="0" overflow="hidden">
                                                <Text
                                                    fontSize={{ base: "9px", sm: "11px", md: "xs", lg: "sm" }}
                                                    color="#A1A1AA"
                                                    fontWeight="semibold"
                                                    isTruncated
                                                    lineHeight="tight"
                                                >
                                                    Loại Dinh Dưỡng
                                                </Text>
                                                <Text
                                                    fontSize={{ base: "10px", sm: "13px", md: "sm", lg: "md", xl: "lg" }}
                                                    color="white"
                                                    fontWeight="800"
                                                    isTruncated
                                                    mt={{ base: "1px", sm: "2px" }}
                                                >
                                                    {NUTRITION_MODES[selectedItem.nutrition_mode] || "Chưa chọn"}
                                                </Text>
                                            </Box>
                                        </GridItem>

                                        {/* Reproduction Type */}
                                        <GridItem
                                            display="flex"
                                            alignItems="center"
                                            justifyContent="center"
                                            gap={{ base: "6px", sm: "10px", md: "14px" }}
                                            minW="0"
                                        >
                                            <Image
                                                src="/backgrounds/home/reproduction.png"
                                                boxSize={{ base: "20px", sm: "28px", md: "36px", lg: "44px" }}
                                                objectFit="contain"
                                                flexShrink={0}
                                            />
                                            <Box minW="0" overflow="hidden">
                                                <Text
                                                    fontSize={{ base: "9px", sm: "11px", md: "xs", lg: "sm" }}
                                                    color="#A1A1AA"
                                                    fontWeight="semibold"
                                                    isTruncated
                                                    lineHeight="tight"
                                                >
                                                    Loại Sinh Sản
                                                </Text>
                                                <Text
                                                    fontSize={{ base: "10px", sm: "13px", md: "sm", lg: "md", xl: "lg" }}
                                                    color="white"
                                                    fontWeight="800"
                                                    isTruncated
                                                    mt={{ base: "1px", sm: "2px" }}
                                                >
                                                    {REPRODUCTION_TYPES[selectedItem.reproduction_type] || "Chưa chọn"}
                                                </Text>
                                            </Box>
                                        </GridItem>
                                    </Grid>
                                </Box>
                            )}

                            {selectedItem && selectedLevel?.key === 'species' && (
                                <SpeciesProfileSection item={selectedItem} />
                            )}

                            {/* Description Content Blocks (matching Review.jsx layout - Full Screen Frames) */}
                            {selectedItem && selectedItem.description && selectedItem.description.length > 0 && (
                                <Stack spacing={0} w="100%">
                                    {selectedItem.description.map((block, index) => {
                                        const blockBg = block.bg_color || "#FFFFFF";
                                        const blockTextColor = getContrastTextColor(blockBg);
                                        const blockImgUrl = getImageUrl(block.img_url);

                                        switch (block.block_type) {
                                            case "standard": {
                                                return (
                                                    <Box
                                                        key={block._id || index}
                                                        bg={blockBg}
                                                        minH="calc(100vh - 76px)"
                                                        display="flex"
                                                        flexDirection="column"
                                                        justifyContent="center"
                                                        alignItems="center"
                                                        px={{ base: 5, sm: 8, md: 12 }}
                                                        py={{ base: 6, md: 10 }}
                                                    >
                                                        <Box
                                                            display="flex"
                                                            flexDirection="column"
                                                            alignItems="center"
                                                            w="100%"
                                                        >
                                                            {block.heading && (
                                                                <Text
                                                                    fontSize={{ base: "xl", sm: "2xl", md: "3xl", lg: "4xl" }}
                                                                    fontWeight="800"
                                                                    color={blockTextColor}
                                                                    mb={{ base: 4, md: 6 }}
                                                                    textAlign="center"
                                                                >
                                                                    {block.heading}
                                                                </Text>
                                                            )}
                                                            <Text
                                                                color={blockTextColor}
                                                                fontSize={{ base: "md", sm: "lg", md: "xl" }}
                                                                textAlign="center"
                                                                whiteSpace="pre-wrap"
                                                                wordBreak="break-word"
                                                                w={{ base: "95%", md: "85%" }}
                                                                mx="auto"
                                                                lineHeight={{ base: "1.8", md: "2.0" }}
                                                            >
                                                                {block.content}
                                                            </Text>
                                                        </Box>
                                                    </Box>
                                                );
                                            }
                                            case "image_left": {
                                                return (
                                                    <Box
                                                        key={block._id || index}
                                                        bg={blockBg}
                                                        minH="calc(100vh - 76px)"
                                                        display="flex"
                                                        flexDirection="column"
                                                        justifyContent="center"
                                                        px={{ base: 5, sm: 8, md: 12 }}
                                                        py={{ base: 6, md: 10 }}
                                                    >
                                                        <Box display="flex" flexDirection="column" w={{ base: "100%", md: "96%", lg: "92%" }} mx="auto">
                                                            {block.heading && (
                                                                <Text
                                                                    fontSize={{ base: "xl", sm: "2xl", md: "3xl", lg: "4xl" }}
                                                                    fontWeight="800"
                                                                    color={blockTextColor}
                                                                    mb={{ base: 4, md: 6 }}
                                                                >
                                                                    {block.heading}
                                                                </Text>
                                                            )}
                                                            <Grid
                                                                templateColumns={{ base: "1fr", md: "repeat(14, 1fr)" }}
                                                                gap={{ base: 5, md: 8, lg: 10 }}
                                                                w="100%"
                                                                alignItems="center"
                                                            >
                                                                <GridItem colSpan={{ base: 1, md: 8 }}>
                                                                    <Box w="100%" aspectRatio={16 / 9} overflow="hidden" borderRadius="xl" boxShadow="xl">
                                                                        {blockImgUrl ? (
                                                                            <Image
                                                                                src={blockImgUrl}
                                                                                alt={block.heading || ""}
                                                                                w="100%"
                                                                                h="100%"
                                                                                objectFit="cover"
                                                                            />
                                                                        ) : (
                                                                            <Box w="100%" h="100%" bg="gray.200" display="flex" justifyContent="center" alignItems="center" fontSize="md" color="gray.500">
                                                                                Chưa có hình ảnh
                                                                            </Box>
                                                                        )}
                                                                    </Box>
                                                                </GridItem>
                                                                <GridItem colSpan={{ base: 1, md: 6 }}>
                                                                    <Text
                                                                        color={blockTextColor}
                                                                        fontSize={{ base: "md", sm: "lg", md: "xl" }}
                                                                        whiteSpace="pre-wrap"
                                                                        wordBreak="break-word"
                                                                        lineHeight={{ base: "1.8", md: "2.0" }}
                                                                    >
                                                                        {block.content}
                                                                    </Text>
                                                                </GridItem>
                                                            </Grid>
                                                        </Box>
                                                    </Box>
                                                );
                                            }
                                            case "image_right": {
                                                return (
                                                    <Box
                                                        key={block._id || index}
                                                        bg={blockBg}
                                                        minH="calc(100vh - 76px)"
                                                        display="flex"
                                                        flexDirection="column"
                                                        justifyContent="center"
                                                        px={{ base: 5, sm: 8, md: 12 }}
                                                        py={{ base: 6, md: 10 }}
                                                    >
                                                        <Box display="flex" flexDirection="column" w={{ base: "100%", md: "96%", lg: "92%" }} mx="auto">
                                                            {block.heading && (
                                                                <Text
                                                                    fontSize={{ base: "xl", sm: "2xl", md: "3xl", lg: "4xl" }}
                                                                    fontWeight="800"
                                                                    color={blockTextColor}
                                                                    textAlign={{ base: "left", md: "right" }}
                                                                    mb={{ base: 4, md: 6 }}
                                                                >
                                                                    {block.heading}
                                                                </Text>
                                                            )}
                                                            <Grid
                                                                templateColumns={{ base: "1fr", md: "repeat(14, 1fr)" }}
                                                                gap={{ base: 5, md: 8, lg: 10 }}
                                                                w="100%"
                                                                alignItems="center"
                                                            >
                                                                <GridItem colSpan={{ base: 1, md: 6 }} order={{ base: 2, md: 1 }}>
                                                                    <Text
                                                                        color={blockTextColor}
                                                                        fontSize={{ base: "md", sm: "lg", md: "xl" }}
                                                                        whiteSpace="pre-wrap"
                                                                        wordBreak="break-word"
                                                                        lineHeight={{ base: "1.8", md: "2.0" }}
                                                                    >
                                                                        {block.content}
                                                                    </Text>
                                                                </GridItem>
                                                                <GridItem colSpan={{ base: 1, md: 8 }} order={{ base: 1, md: 2 }}>
                                                                    <Box w="100%" aspectRatio={16 / 9} overflow="hidden" borderRadius="xl" boxShadow="xl">
                                                                        {blockImgUrl ? (
                                                                            <Image
                                                                                src={blockImgUrl}
                                                                                alt={block.heading || ""}
                                                                                w="100%"
                                                                                h="100%"
                                                                                objectFit="cover"
                                                                            />
                                                                        ) : (
                                                                            <Box w="100%" h="100%" bg="gray.200" display="flex" justifyContent="center" alignItems="center" fontSize="md" color="gray.500">
                                                                                Chưa có hình ảnh
                                                                            </Box>
                                                                        )}
                                                                    </Box>
                                                                </GridItem>
                                                            </Grid>
                                                        </Box>
                                                    </Box>
                                                );
                                            }
                                            case "image_top": {
                                                const topBg = selectedItem.theme_color || selectedItem.bg_color || "#1f2852";
                                                const topTextColor = getContrastTextColor(topBg);
                                                return (
                                                    <Box
                                                        key={block._id || index}
                                                        bg={topBg}
                                                        minH="calc(100vh - 76px)"
                                                        display="flex"
                                                        flexDirection="column"
                                                        justifyContent="center"
                                                        px={{ base: 5, sm: 8, md: 12 }}
                                                        py={{ base: 6, md: 10 }}
                                                    >
                                                        <Box display="flex" flexDirection="column" w={{ base: "100%", md: "92%", lg: "85%" }} mx="auto">
                                                            {block.heading && (
                                                                <Text
                                                                    fontSize={{ base: "xl", sm: "2xl", md: "3xl", lg: "4xl" }}
                                                                    fontWeight="800"
                                                                    color={topTextColor}
                                                                    mb={{ base: 4, md: 6 }}
                                                                >
                                                                    {block.heading}
                                                                </Text>
                                                            )}
                                                            <Grid
                                                                templateColumns="1fr"
                                                                w="100%"
                                                                gap={{ base: 5, md: 8 }}
                                                            >
                                                                <GridItem>
                                                                    <Box w="100%" aspectRatio={16 / 9} overflow="hidden" borderRadius="xl" boxShadow="xl">
                                                                        {blockImgUrl ? (
                                                                            <Image
                                                                                src={blockImgUrl}
                                                                                alt={block.heading || ""}
                                                                                w="100%"
                                                                                h="100%"
                                                                                objectFit="cover"
                                                                            />
                                                                        ) : (
                                                                            <Box w="100%" h="100%" bg="gray.200" display="flex" justifyContent="center" alignItems="center" fontSize="md" color="gray.500">
                                                                                Chưa có hình ảnh
                                                                            </Box>
                                                                        )}
                                                                    </Box>
                                                                </GridItem>
                                                                <GridItem>
                                                                    <Text
                                                                        color={topTextColor}
                                                                        fontSize={{ base: "md", sm: "lg", md: "xl" }}
                                                                        whiteSpace="pre-wrap"
                                                                        wordBreak="break-word"
                                                                        lineHeight={{ base: "1.8", md: "2.0" }}
                                                                    >
                                                                        {block.content}
                                                                    </Text>
                                                                </GridItem>
                                                            </Grid>
                                                        </Box>
                                                    </Box>
                                                );
                                            }
                                            case "canvas": {
                                                return (
                                                    <CanvasBlockViewer
                                                        key={block.id || block._id || index}
                                                        block={block}
                                                        getImageUrl={getImageUrl}
                                                    />
                                                );
                                            }
                                            default:
                                                return null;
                                        }
                                    })}
                                </Stack>
                            )}
                        </>
                    )}
                </Box>

                {/* Desktop Right Sidebar Column (Collapsible) */}
                <Box
                    display={{ base: "none", lg: "block" }}
                    w={isRightOpen ? { lg: "220px", xl: "240px" } : "0px"}
                    flexShrink={0}
                    position="sticky"
                    top="76px"
                    maxH="calc(100vh - 76px)"
                    overflowY="hidden"
                    zIndex={800}
                    borderLeft={isRightOpen ? (isDark ? "2px solid white" : "2px solid black") : "none"}
                    bg={isDark ? "#0d1527" : "white"}
                    transition="all 0.45s cubic-bezier(0.25, 1, 0.5, 1)"
                    overflow="hidden"
                >
                    <Box
                        w={{ lg: "220px", xl: "240px" }}
                        h="100%"
                        overflowY="auto"
                        sx={{
                            '&::-webkit-scrollbar': { width: '4px' },
                            '&::-webkit-scrollbar-thumb': { background: 'gray.300' },
                        }}
                    >
                        <RightSidebarContent
                            selectedItem={selectedItem}
                            selectedLevel={selectedLevel}
                            childLevel={childLevel}
                            childItems={childItems}
                            childLoading={childLoading}
                            childError={childError}
                            childSearch={childSearch}
                            setChildSearch={setChildSearch}
                            filteredChildren={filteredChildren}
                            siblingItems={siblingItems}
                            siblingLoading={siblingLoading}
                            siblingSearch={siblingSearch}
                            setSiblingSearch={setSiblingSearch}
                            filteredSiblings={filteredSiblings}
                            parentField={parentField}
                            onSelectItem={handleSelectItem}
                            onRetry={() => {
                                setChildError(null);
                                setChildLoading(true);
                                fetchTaxonomyList(childLevel.key)
                                    .then((data) => setChildItems(data.filter((item) => item[parentField]?.toString() === selectedItem._id.toString())))
                                    .catch(() => setChildError('Không thể tải dữ liệu cấp con.'))
                                    .finally(() => setChildLoading(false));
                            }}
                        />
                    </Box>
                </Box>
            </Flex>
        </Box>
    );
}

export default Explore;
