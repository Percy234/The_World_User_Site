import { useState, useRef } from 'react';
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
    Stack
} from "@chakra-ui/react";
import { HamburgerIcon, ChevronLeftIcon, ChevronRightIcon } from "@chakra-ui/icons";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ExploreSidebar from '../component/ExploreSidebar';
import { CELL_TYPES, NUTRITION_MODES, REPRODUCTION_TYPES } from '../services/api';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Explore() {
    const [selectedItem, setSelectedItem] = useState(null);
    const [isRightOpen, setIsRightOpen] = useState(false);
    const { isOpen: isLeftOpen, onOpen: onLeftOpen, onClose: onLeftClose } = useDisclosure();
    const { isOpen: isRightDrawerOpen, onOpen: onRightDrawerOpen, onClose: onRightDrawerClose } = useDisclosure();
    const isDesktop = useBreakpointValue({ base: false, lg: true });

    const hamburgerBtnRef = useRef();
    const rightBtnRef = useRef();

    const handleSelectItem = (item, level) => {
        setSelectedItem(item);
        onLeftClose(); // Automatically close mobile left drawer when an item is selected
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
        if (url.startsWith('http://') || url.startsWith('https://')) return url;
        if (url.startsWith('/')) return `http://localhost:3000${url}`;
        return `http://localhost:3000/${url}`;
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
        <Box bg="gray.50" minH="calc(100vh - 76px)" position="relative">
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
                border="3px solid black"
                bg="white"
                color="black"
                boxShadow="none"
                _hover={{ bg: "green.500", color: "white" }}
                _active={{ bg: "green.600" }}
                onClick={onLeftOpen}
            />

            {/* Right Sidebar Toggle Button - Always visible on both mobile and desktop */}
            <IconButton
                ref={rightBtnRef}
                icon={isDesktop && isRightOpen ? <ChevronRightIcon boxSize="24px" /> : <ChevronLeftIcon boxSize="24px" />}
                aria-label="Toggle Right Sidebar"
                display="inline-flex"
                position="fixed"
                top="82px"
                right={isDesktop && isRightOpen ? { lg: "180px", xl: "192px" } : "2"}
                zIndex={900}
                borderRadius="0"
                border="3px solid black"
                bg="white"
                color="black"
                boxShadow="none"
                transition="right 0.45s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.2s ease, color 0.2s ease"
                _hover={{ bg: "green.500", color: "white" }}
                _active={{ bg: "green.600" }}
                onClick={handleRightBtnClick}
            />

            {/* Mobile / Tablet Left Sidebar Drawer */}
            <Drawer placement="left" isOpen={isLeftOpen} onClose={onLeftClose} size="xs">
                <DrawerOverlay />
                <DrawerContent borderRight="3px solid black" borderRadius="0" zIndex={1400}>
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
                <DrawerContent borderLeft="3px solid black" borderRadius="0" zIndex={1400}>
                    <DrawerBody p={4}>
                        {/* Mobile right sidebar content */}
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
                                    default:
                                        return null;
                                }
                            })}
                        </Stack>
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
                    overflowY="auto"
                    zIndex={800}
                    borderLeft={isRightOpen ? "2px solid black" : "none"}
                    bg="white"
                    p={isRightOpen ? 4 : 0}
                    transition="all 0.45s cubic-bezier(0.25, 1, 0.5, 1)"
                    sx={{
                        '&::-webkit-scrollbar': {
                            width: '4px',
                        },
                        '&::-webkit-scrollbar-thumb': {
                            background: 'gray.300',
                        },
                    }}
                >
                </Box>
            </Flex>
        </Box>
    );
}

export default Explore;
