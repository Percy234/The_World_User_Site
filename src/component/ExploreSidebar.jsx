import { useState, useEffect, useMemo } from 'react';
import {
    Box,
    VStack,
    HStack,
    Text,
    Heading,
    Accordion,
    AccordionItem,
    AccordionButton,
    AccordionPanel,
    Input,
    InputGroup,
    InputLeftElement,
    InputRightElement,
    Button,
    Flex,
    Skeleton,
    IconButton,
    Divider,
    Badge,
    useColorMode
} from '@chakra-ui/react';
import { SearchIcon, RepeatIcon, ChevronRightIcon, CloseIcon } from '@chakra-ui/icons';
import { TAXONOMY_LEVELS, fetchTaxonomyList } from '../services/api';

function ExploreSidebar({ selectedItem, onSelectItem }) {
    const { colorMode } = useColorMode();
    const isDark = colorMode === "dark";

    const [loadedData, setLoadedData] = useState({});
    const [loadingState, setLoadingState] = useState({});
    const [errorState, setErrorState] = useState({});
    const [searchTerms, setSearchTerms] = useState({});
    const [globalSearch, setGlobalSearch] = useState('');
    const [expandedIndex, setExpandedIndex] = useState([]);

    const loadLevelData = async (key) => {
        setLoadingState((prev) => ({ ...prev, [key]: true }));
        setErrorState((prev) => ({ ...prev, [key]: null }));
        try {
            const data = await fetchTaxonomyList(key);
            setLoadedData((prev) => ({ ...prev, [key]: data }));
        } catch (err) {
            console.error(`Failed to load ${key}:`, err);
            setErrorState((prev) => ({
                ...prev,
                [key]: 'Không thể kết nối đến máy chủ API (port 3000).'
            }));
        } finally {
            setLoadingState((prev) => ({ ...prev, [key]: false }));
        }
    };

    // Auto load unloaded taxonomy levels when user types in global search
    useEffect(() => {
        if (globalSearch.trim()) {
            TAXONOMY_LEVELS.forEach((level) => {
                if (!loadedData[level.key] && !loadingState[level.key]) {
                    loadLevelData(level.key);
                }
            });
        }
    }, [globalSearch]);

    // Real-time search results across all taxonomy levels
    const searchResults = useMemo(() => {
        if (!globalSearch.trim()) return [];
        const query = globalSearch.toLowerCase().trim();
        const results = [];

        TAXONOMY_LEVELS.forEach((level) => {
            const items = loadedData[level.key] || [];
            items.forEach((item) => {
                const matchesNormal = item.normal_name && item.normal_name.toLowerCase().includes(query);
                const matchesScience = item.science_name && item.science_name.toLowerCase().includes(query);
                if (matchesNormal || matchesScience) {
                    results.push({
                        ...item,
                        _levelKey: level.key,
                        _levelLabel: level.label
                    });
                }
            });
        });

        return results;
    }, [globalSearch, loadedData]);

    const handleAccordionChange = (expandedIndex) => {
        setExpandedIndex(expandedIndex);

        const idx = typeof expandedIndex === 'number' ? expandedIndex : null;
        if (idx !== null && idx >= 0) {
            const level = TAXONOMY_LEVELS[idx];
            if (level && !loadedData[level.key] && !loadingState[level.key]) {
                loadLevelData(level.key);
            }
        }
    };

    const handleItemClick = (item, level) => {
        if (onSelectItem) {
            onSelectItem(item, level);
        }
    };

    const handleSearchChange = (key, value) => {
        setSearchTerms((prev) => ({ ...prev, [key]: value }));
    };

    return (
        <Box
            w="100%"
            h="100%"
            minH="100%"
            bg={isDark ? "#0d1527" : "white"}
            borderRight={isDark ? "2px solid white" : "2px solid black"}
            borderRadius="0"
            py={4}
            px={3}
            display="flex"
            flexDirection="column"
            color={isDark ? "white" : "gray.900"}
            transition="background-color 0.25s ease"
        >
            <VStack align="stretch" spacing={3}>
                {/* Header */}
                <Box pb={1}>
                    <Heading size="xs" color={isDark ? "white" : "gray.900"} fontWeight="900" textTransform="uppercase" letterSpacing="1px">
                        Phân Loại Học
                    </Heading>
                </Box>

                {/* Global Search Bar - Floating Style with Press-Down Focus/Hover */}
                <Box position="relative" mb={1} ml="4px" w="calc(100% - 6px)">
                    <Box
                        position="absolute"
                        top="3px"
                        left="-3px"
                        w="100%"
                        h="100%"
                        bg={isDark ? "white" : "black"}
                        zIndex={1}
                    />
                    <InputGroup
                        size="sm"
                        position="relative"
                        zIndex={2}
                        transition="transform 0.15s ease-in-out"
                        _hover={{
                            transform: "translate(-3px, 3px)"
                        }}
                        _focusWithin={{
                            transform: "translate(-3px, 3px)"
                        }}
                    >
                        <InputLeftElement pointerEvents="none" h="38px">
                            <SearchIcon color={isDark ? "gray.400" : "gray.600"} boxSize="13px" />
                        </InputLeftElement>
                        <Input
                            placeholder="Tìm kiếm nhanh..."
                            h="38px"
                            borderRadius="0"
                            border={isDark ? "2px solid white" : "3px solid black"}
                            fontSize="xs"
                            fontWeight="bold"
                            bg={isDark ? "#1e293b" : "white"}
                            color={isDark ? "white" : "black"}
                            value={globalSearch}
                            onChange={(e) => setGlobalSearch(e.target.value)}
                            _placeholder={{ color: isDark ? "gray.500" : "gray.400", fontWeight: "normal" }}
                            _hover={{ bg: isDark ? "#283852" : "gray.50" }}
                            _focus={{ bg: isDark ? "#1e293b" : "white", borderColor: isDark ? "green.400" : "black", boxShadow: "none" }}
                        />
                        {globalSearch && (
                            <InputRightElement h="38px">
                                <IconButton
                                    size="xs"
                                    variant="ghost"
                                    borderRadius="0"
                                    icon={<CloseIcon boxSize="8px" />}
                                    onClick={() => setGlobalSearch('')}
                                    aria-label="Clear search"
                                />
                            </InputRightElement>
                        )}
                    </InputGroup>

                    {/* Real-time Search Results Dropdown Popup Box */}
                    {globalSearch.trim() !== '' && (
                        <Box
                            position="absolute"
                            top="calc(100% + 6px)"
                            left="0"
                            right="0"
                            zIndex={1500}
                            bg={isDark ? "#141e33" : "white"}
                            border={isDark ? "2px solid white" : "3px solid black"}
                            boxShadow={isDark ? "4px 4px 0px white" : "4px 4px 0px black"}
                            maxH="300px"
                            overflowY="auto"
                            p={2}
                            sx={{
                                '&::-webkit-scrollbar': {
                                    width: '4px',
                                },
                                '&::-webkit-scrollbar-thumb': {
                                    background: isDark ? 'gray.600' : 'black',
                                },
                            }}
                        >
                            <Box px={2} py={1.5} borderBottom={isDark ? "2px solid white" : "2px solid black"} mb={2.5}>
                                <Text fontSize="10px" fontWeight="900" color={isDark ? "gray.200" : "gray.900"} letterSpacing="0.5px">
                                    KẾT QUẢ TÌM KIẾM
                                </Text>
                            </Box>

                            {searchResults.length > 0 ? (
                                <VStack align="stretch" spacing={2.5} px={1} pb={1}>
                                    {searchResults.map((item) => (
                                        <Box key={`${item._levelKey}-${item._id}`} position="relative" ml="3px" w="calc(100% - 3px)">
                                            {/* Black backing shadow */}
                                            <Box
                                                position="absolute"
                                                top="3px"
                                                left="-3px"
                                                w="100%"
                                                h="100%"
                                                bg={isDark ? "white" : "black"}
                                                zIndex={1}
                                            />
                                            {/* Main floating card */}
                                            <Box
                                                position="relative"
                                                zIndex={2}
                                                bg={isDark ? "#1e293b" : "white"}
                                                border={isDark ? "2px solid white" : "2px solid black"}
                                                p={2}
                                                cursor="pointer"
                                                transition="transform 0.15s ease-in-out, background-color 0.15s ease-in-out, color 0.15s ease-in-out"
                                                _hover={{
                                                    bg: "green.500",
                                                    color: "white",
                                                    transform: "translate(-3px, 3px)"
                                                }}
                                                onClick={() => {
                                                    handleItemClick(item, item._levelKey);
                                                    setGlobalSearch('');
                                                }}
                                            >
                                                <Flex justify="space-between" align="center">
                                                    <Box flex="1" pr={2} minW="0">
                                                        <Text fontSize="xs" fontWeight="bold" isTruncated color={isDark ? "white" : "gray.900"}>
                                                            {item.normal_name || item.science_name}
                                                        </Text>
                                                        {item.science_name && item.normal_name && (
                                                            <Text fontSize="10px" fontStyle="italic" opacity={0.85} isTruncated color={isDark ? "gray.400" : "gray.600"}>
                                                                {item.science_name}
                                                            </Text>
                                                        )}
                                                    </Box>
                                                </Flex>
                                            </Box>
                                        </Box>
                                    ))}
                                </VStack>
                            ) : (
                                <Box p={4} textAlign="center">
                                    <Text fontSize="xs" fontWeight="bold" color="gray.500">
                                        Không tìm thấy kết quả phù hợp cho "{globalSearch}"
                                    </Text>
                                </Box>
                            )}
                        </Box>
                    )}
                </Box>

                <Divider borderColor={isDark ? "whiteAlpha.200" : "gray.300"} />

                {/* Accordion List */}
                <Accordion
                    allowToggle
                    index={expandedIndex}
                    onChange={handleAccordionChange}
                    border="none"
                >
                    {TAXONOMY_LEVELS.map((level, levelIdx) => {
                        const items = loadedData[level.key] || [];
                        const isLoading = loadingState[level.key];
                        const errorMsg = errorState[level.key];

                        const levelSearch = (searchTerms[level.key] || '').toLowerCase();
                        const filterQuery = (globalSearch || levelSearch).toLowerCase();

                        const filteredItems = items.filter(
                            (item) =>
                                (item.normal_name && item.normal_name.toLowerCase().includes(filterQuery)) ||
                                (item.science_name && item.science_name.toLowerCase().includes(filterQuery))
                        );

                        const isExpanded = expandedIndex === levelIdx;

                        return (
                            <Box key={level.key} position="relative" mb={3} ml="4px" w="calc(100% - 6px)">
                                {/* Black offset backing shadow card */}
                                <Box
                                    position="absolute"
                                    top="4px"
                                    left="-4px"
                                    w="100%"
                                    h="100%"
                                    bg={isDark ? "white" : "black"}
                                    zIndex={1}
                                />

                                {/* Main floating card */}
                                <AccordionItem
                                    sx={{
                                        borderTopWidth: "3px !important",
                                        borderBottomWidth: "3px !important",
                                        borderLeftWidth: "3px !important",
                                        borderRightWidth: "3px !important",
                                        borderStyle: "solid !important",
                                        borderColor: isDark ? "white !important" : "black !important",
                                    }}
                                    borderRadius="0"
                                    bg={isExpanded ? "green.500" : (isDark ? "#141e33" : "white")}
                                    position="relative"
                                    zIndex={2}
                                    transform={isExpanded ? "translate(-4px, 4px)" : "none"}
                                    transition="transform 0.15s ease-in-out"
                                    _hover={{
                                        transform: "translate(-4px, 4px)"
                                    }}
                                >
                                    <h2>
                                        <AccordionButton
                                            role="group"
                                            py={2.5}
                                            px={3}
                                            position="relative"
                                            overflow="hidden"
                                            bg={isExpanded ? "green.500" : (isDark ? "#141e33" : "white")}
                                            borderRadius="0"
                                            _before={{
                                                content: '""',
                                                position: "absolute",
                                                top: "-4px",
                                                left: "-4px",
                                                right: "-4px",
                                                bottom: "-4px",
                                                bg: "green.500",
                                                transform: isExpanded ? "scaleX(1)" : "scaleX(0)",
                                                transformOrigin: "left",
                                                transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                zIndex: 1
                                            }}
                                            _hover={{
                                                _before: {
                                                    transform: "scaleX(1)"
                                                }
                                            }}
                                        >
                                            <Flex flex="1" textAlign="left" align="center" position="relative" zIndex={2}>
                                                <Text
                                                    fontWeight="800"
                                                    fontSize="xs"
                                                    color={isExpanded ? "white" : (isDark ? "gray.100" : "gray.900")}
                                                    textTransform="uppercase"
                                                    letterSpacing="0.5px"
                                                    transition="color 0.2s ease"
                                                    _groupHover={{ color: "white" }}
                                                >
                                                    {level.name}
                                                </Text>
                                            </Flex>

                                            <ChevronRightIcon
                                                color={isExpanded ? "white" : (isDark ? "gray.300" : "black")}
                                                boxSize="18px"
                                                transform={isExpanded ? "rotate(90deg)" : "none"}
                                                transition="all 0.2s ease"
                                                position="relative"
                                                zIndex={2}
                                                _groupHover={{ color: "white" }}
                                            />
                                        </AccordionButton>
                                    </h2>

                                    <AccordionPanel
                                        pb={3}
                                        px={3}
                                        pt={2}
                                        bg={isDark ? "#10192e" : "white"}
                                        borderRadius="0"
                                        borderTop={isDark ? "2px solid white" : "3px solid black"}
                                        minH="50px"
                                        maxH="340px"
                                        overflowY="auto"
                                        sx={{
                                            '&::-webkit-scrollbar': {
                                                width: '4px',
                                            },
                                            '&::-webkit-scrollbar-thumb': {
                                                background: isDark ? 'gray.600' : 'gray.300',
                                            },
                                        }}
                                    >
                                        {/* Loading State - 1 Item Height Skeleton */}
                                        {isLoading && (
                                            <Box py={1}>
                                                <Skeleton height="34px" borderRadius="0" startColor={isDark ? "gray.700" : "gray.200"} endColor={isDark ? "gray.600" : "gray.400"} />
                                            </Box>
                                        )}

                                        {/* Error State */}
                                        {!isLoading && errorMsg && (
                                            <VStack py={2} px={2} spacing={1.5} align="center" bg={isDark ? "red.950" : "red.50"} border="1px solid red" borderRadius="0" my={1}>
                                                <Text fontSize="10px" color={isDark ? "red.300" : "red.600"} textAlign="center" fontWeight="bold">
                                                    {errorMsg}
                                                </Text>
                                                <Button
                                                    size="xs"
                                                    leftIcon={<RepeatIcon />}
                                                    colorScheme="red"
                                                    variant="outline"
                                                    borderRadius="0"
                                                    onClick={() => loadLevelData(level.key)}
                                                >
                                                    Thử lại
                                                </Button>
                                            </VStack>
                                        )}

                                        {/* Loaded Item List */}
                                        {!isLoading && !errorMsg && loadedData[level.key] && (
                                            <VStack align="stretch" spacing={2.5}>
                                                {items.length > 5 && !globalSearch && (
                                                    <Box position="relative" my={1} ml="3px" w="calc(100% - 4px)">
                                                        <Box
                                                            position="absolute"
                                                            top="2px"
                                                            left="-2px"
                                                            w="100%"
                                                            h="100%"
                                                            bg={isDark ? "white" : "black"}
                                                            zIndex={1}
                                                        />
                                                        <InputGroup
                                                            size="xs"
                                                            position="relative"
                                                            zIndex={2}
                                                            transition="transform 0.15s ease-in-out"
                                                            _hover={{
                                                                transform: "translate(-2px, 2px)"
                                                            }}
                                                            _focusWithin={{
                                                                transform: "translate(-2px, 2px)"
                                                            }}
                                                        >
                                                            <InputLeftElement pointerEvents="none">
                                                                <SearchIcon color={isDark ? "gray.400" : "gray.500"} boxSize="10px" />
                                                            </InputLeftElement>
                                                            <Input
                                                                placeholder={`Lọc ${level.name.toLowerCase()}...`}
                                                                borderRadius="0"
                                                                bg={isDark ? "#1e293b" : "white"}
                                                                color={isDark ? "white" : "black"}
                                                                border={isDark ? "2px solid white" : "2px solid black"}
                                                                fontSize="10px"
                                                                fontWeight="medium"
                                                                value={searchTerms[level.key] || ''}
                                                                onChange={(e) => handleSearchChange(level.key, e.target.value)}
                                                                _placeholder={{ color: isDark ? "gray.500" : "gray.400" }}
                                                                _hover={{ bg: isDark ? "#283852" : "gray.50" }}
                                                                _focus={{ bg: isDark ? "#1e293b" : "white", borderColor: isDark ? "green.400" : "black", boxShadow: "none" }}
                                                            />
                                                        </InputGroup>
                                                    </Box>
                                                )}

                                                {filteredItems.length === 0 ? (
                                                    <Box textAlign="center" py={3} px={2}>
                                                        <Text fontSize="11px" color="gray.500" fontWeight="bold">
                                                            {items.length === 0
                                                                ? 'Chưa có dữ liệu.'
                                                                : 'Không có kết quả.'}
                                                        </Text>
                                                    </Box>
                                                ) : (
                                                    <VStack
                                                        align="stretch"
                                                        spacing={2.5}
                                                        maxH="240px"
                                                        overflowY="auto"
                                                        pr={1}
                                                        pb={1}
                                                        pl={1}
                                                        sx={{
                                                            '&::-webkit-scrollbar': {
                                                                width: '4px',
                                                            },
                                                            '&::-webkit-scrollbar-thumb': {
                                                                background: 'black',
                                                            },
                                                        }}
                                                    >
                                                        {filteredItems.map((item) => {
                                                            const isSelected = selectedItem?._id === item._id;
                                                            return (
                                                                <Box key={item._id || item.id || item.science_name} position="relative" ml="4px" w="calc(100% - 6px)" role="group">
                                                                    {/* Sub-item Black offset backing shadow card */}
                                                                    <Box
                                                                        position="absolute"
                                                                        top="3px"
                                                                        left="-3px"
                                                                        w="100%"
                                                                        h="100%"
                                                                        bg={isDark ? "white" : "black"}
                                                                        zIndex={1}
                                                                    />

                                                                    {/* Sub-item Main Floating Card */}
                                                                    <Box
                                                                        position="relative"
                                                                        zIndex={2}
                                                                        p={2}
                                                                        borderRadius="0"
                                                                        cursor="pointer"
                                                                        overflow="hidden"
                                                                        bg={isSelected ? "green.500" : (isDark ? "#17233d" : "white")}
                                                                        sx={{
                                                                            borderTopWidth: "3px !important",
                                                                            borderBottomWidth: "3px !important",
                                                                            borderLeftWidth: "3px !important",
                                                                            borderRightWidth: "3px !important",
                                                                            borderStyle: "solid !important",
                                                                            borderColor: isDark ? "white !important" : "black !important",
                                                                        }}
                                                                        transform={isSelected ? "translate(-3px, 3px)" : "none"}
                                                                        transition="all 0.15s ease-in-out"
                                                                        _before={{
                                                                            content: '""',
                                                                            position: "absolute",
                                                                            top: "-3px",
                                                                            left: "-3px",
                                                                            right: "-3px",
                                                                            bottom: "-3px",
                                                                            bg: "green.500",
                                                                            transform: isSelected ? "scaleX(1)" : "scaleX(0)",
                                                                            transformOrigin: "left",
                                                                            transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                                            zIndex: 1
                                                                        }}
                                                                        _hover={{
                                                                            transform: "translate(-3px, 3px)",
                                                                            _before: {
                                                                                transform: "scaleX(1)"
                                                                            }
                                                                        }}
                                                                        onClick={() => handleItemClick(item, level)}
                                                                    >
                                                                        <Box overflow="hidden" position="relative" zIndex={2}>
                                                                            <Text
                                                                                fontSize="xs"
                                                                                fontWeight={isSelected ? "900" : "700"}
                                                                                color={isSelected ? "white" : (isDark ? "white" : "gray.900")}
                                                                                isTruncated
                                                                                lineHeight="tight"
                                                                                transition="color 0.2s ease"
                                                                                _groupHover={{ color: "white" }}
                                                                            >
                                                                                {item.normal_name || item.science_name}
                                                                            </Text>
                                                                            {item.science_name && (
                                                                                <Text
                                                                                    fontSize="9px"
                                                                                    color={isSelected ? "white" : (isDark ? "gray.400" : "gray.600")}
                                                                                    fontStyle="italic"
                                                                                    fontWeight="medium"
                                                                                    isTruncated
                                                                                    transition="color 0.2s ease"
                                                                                    _groupHover={{ color: "white" }}
                                                                                >
                                                                                    {item.science_name}
                                                                                </Text>
                                                                            )}
                                                                        </Box>
                                                                    </Box>
                                                                </Box>
                                                            );
                                                        })}
                                                    </VStack>
                                                )}
                                            </VStack>
                                        )}
                                    </AccordionPanel>
                                </AccordionItem>
                            </Box>
                        );
                    })}
                </Accordion>
            </VStack>
        </Box>
    );
}

export default ExploreSidebar;
