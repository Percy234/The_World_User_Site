import {
    Box,
    VStack,
    HStack,
    Heading,
    Text,
    Badge,
    Image,
    SimpleGrid,
    Card,
    CardBody,
    Divider,
    Flex,
    Tag,
    TagLabel,
    Icon
} from '@chakra-ui/react';

// Helper maps for enum codes
const CELL_TYPES = {
    P: { label: 'Nhân sơ (Prokaryotic)', color: 'orange' },
    E: { label: 'Nhân thực (Eukaryotic)', color: 'green' },
    B: { label: 'Nhân sơ & Nhân thực', color: 'purple' },
};

const NUTRITION_MODES = {
    A: { label: 'Tự dưỡng (Autotroph)', color: 'teal' },
    H: { label: 'Dị dưỡng (Heterotroph)', color: 'red' },
    M: { label: 'Hỗn hợp (Mixotrophic)', color: 'cyan' },
};

const REPRODUCTION_TYPES = {
    A: { label: 'Sinh sản vô tính', color: 'blue' },
    S: { label: 'Sinh sản hữu tính', color: 'pink' },
    B: { label: 'Vô tính & Hữu tính', color: 'purple' },
};

function ExploreDetail({ selectedItem, taxonomyLevel }) {
    if (!selectedItem) {
        return (
            <Box
                w="100%"
                bg="white"
                borderRadius="2xl"
                boxShadow="0 10px 30px rgba(0, 0, 0, 0.05)"
                border="1px solid"
                borderColor="gray.100"
                p={{ base: 8, md: 12 }}
                textAlign="center"
            >
                <VStack spacing={4} maxW="500px" mx="auto">
                    <Text fontSize="6xl">🔬</Text>
                    <Heading size="lg" color="gray.800">
                        Khám Phá Sinh Học
                    </Heading>
                    <Text color="gray.500" fontSize="sm" lineHeight="1.6">
                        Vui lòng chọn một mục ở danh mục bên trái (Giới, Ngành, Lớp, Bộ, Họ, Chi, Loài) để xem thông tin chi tiết và dữ liệu khoa học phong phú.
                    </Text>
                    <HStack spacing={2} pt={3} flexWrap="wrap" justify="center">
                        <Tag size="md" colorScheme="purple" borderRadius="full">👑 5 Giới sinh học</Tag>
                        <Tag size="md" colorScheme="blue" borderRadius="full">🐟 Đa dạng lớp loài</Tag>
                        <Tag size="md" colorScheme="green" borderRadius="full">🌿 Dữ liệu chuẩn xác</Tag>
                    </HStack>
                </VStack>
            </Box>
        );
    }

    const cellInfo = CELL_TYPES[selectedItem.cell_type] || { label: selectedItem.cell_type, color: 'gray' };
    const nutritionInfo = NUTRITION_MODES[selectedItem.nutrition_mode] || { label: selectedItem.nutrition_mode, color: 'gray' };
    const reproductionInfo = REPRODUCTION_TYPES[selectedItem.reproduction_type] || { label: selectedItem.reproduction_type, color: 'gray' };

    return (
        <Box
            w="100%"
            bg="white"
            borderRadius="2xl"
            boxShadow="0 10px 30px rgba(0, 0, 0, 0.05)"
            border="1px solid"
            borderColor="gray.100"
            overflow="hidden"
        >
            {/* Header Banner */}
            <Box
                position="relative"
                minH="220px"
                bg={selectedItem.theme_color || "#1a365d"}
                bgImage={selectedItem.background_url ? `url(${selectedItem.background_url})` : undefined}
                bgSize="cover"
                bgPosition="center"
                p={{ base: 6, md: 8 }}
                display="flex"
                alignItems="flex-end"
            >
                <Box
                    position="absolute"
                    inset={0}
                    bgGradient="linear(to-t, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 100%)"
                />
                
                <Flex
                    position="relative"
                    zIndex={2}
                    direction={{ base: "column", sm: "row" }}
                    align={{ base: "flex-start", sm: "flex-end" }}
                    gap={5}
                    w="100%"
                >
                    {selectedItem.thumbnail_url && (
                        <Image
                            src={selectedItem.thumbnail_url}
                            alt={selectedItem.normal_name}
                            boxSize="100px"
                            objectFit="cover"
                            borderRadius="2xl"
                            border="3px solid white"
                            boxShadow="lg"
                            fallbackSrc="https://via.placeholder.com/100?text=No+Image"
                        />
                    )}
                    <VStack align="flex-start" spacing={1} color="white">
                        <HStack spacing={2}>
                            <Badge colorScheme={taxonomyLevel?.color || "green"} fontSize="xs" px={3} py={1} borderRadius="full">
                                {taxonomyLevel?.icon} {taxonomyLevel?.name} ({taxonomyLevel?.englishName})
                            </Badge>
                        </HStack>
                        <Heading size="xl" fontWeight="800">
                            {selectedItem.normal_name}
                        </Heading>
                        <Text fontSize="md" fontStyle="italic" color="gray.300" fontWeight="medium">
                            {selectedItem.science_name}
                        </Text>
                    </VStack>
                </Flex>
            </Box>

            {/* Quick Stat Cards */}
            <Box p={{ base: 5, md: 8 }}>
                <SimpleGrid columns={{ base: 1, sm: 3 }} spacing={4} mb={6}>
                    <Card variant="outline" borderRadius="xl" border="1px solid" borderColor="gray.100" bg="gray.50">
                        <CardBody p={4}>
                            <Text fontSize="xs" color="gray.500" fontWeight="bold" uppercase mb={1}>
                                Kiểu Tế Bào
                            </Text>
                            <Badge colorScheme={cellInfo.color} borderRadius="md" px={2} py={0.5} fontSize="xs">
                                {cellInfo.label}
                            </Badge>
                        </CardBody>
                    </Card>

                    <Card variant="outline" borderRadius="xl" border="1px solid" borderColor="gray.100" bg="gray.50">
                        <CardBody p={4}>
                            <Text fontSize="xs" color="gray.500" fontWeight="bold" uppercase mb={1}>
                                Dinh Dưỡng
                            </Text>
                            <Badge colorScheme={nutritionInfo.color} borderRadius="md" px={2} py={0.5} fontSize="xs">
                                {nutritionInfo.label}
                            </Badge>
                        </CardBody>
                    </Card>

                    <Card variant="outline" borderRadius="xl" border="1px solid" borderColor="gray.100" bg="gray.50">
                        <CardBody p={4}>
                            <Text fontSize="xs" color="gray.500" fontWeight="bold" uppercase mb={1}>
                                Hình Thức Sinh Sản
                            </Text>
                            <Badge colorScheme={reproductionInfo.color} borderRadius="md" px={2} py={0.5} fontSize="xs">
                                {reproductionInfo.label}
                            </Badge>
                        </CardBody>
                    </Card>
                </SimpleGrid>

                {/* Additional Species Attributes if available */}
                {(selectedItem.habitat?.length > 0 || selectedItem.distribution?.length > 0 || selectedItem.lifespan?.value) && (
                    <Box mb={6} p={4} borderRadius="xl" bg="blue.50" border="1px solid" borderColor="blue.100">
                        <Heading size="xs" color="blue.800" textTransform="uppercase" mb={3} letterSpacing="0.5px">
                            Đặc Điểm Sinh Học Bổ Sung
                        </Heading>
                        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={3} fontSize="xs">
                            {selectedItem.habitat?.length > 0 && (
                                <Box>
                                    <Text color="gray.500" fontWeight="bold">Môi trường sống:</Text>
                                    <Text color="gray.800">{selectedItem.habitat.join(', ')}</Text>
                                </Box>
                            )}
                            {selectedItem.distribution?.length > 0 && (
                                <Box>
                                    <Text color="gray.500" fontWeight="bold">Phân bố địa lý:</Text>
                                    <Text color="gray.800">{selectedItem.distribution.join(', ')}</Text>
                                </Box>
                            )}
                            {selectedItem.lifespan?.value && (
                                <Box>
                                    <Text color="gray.500" fontWeight="bold">Tuổi thọ trung bình:</Text>
                                    <Text color="gray.800">{selectedItem.lifespan.value} {selectedItem.lifespan.unit}</Text>
                                </Box>
                            )}
                        </SimpleGrid>
                    </Box>
                )}

                {/* Description Blocks */}
                {selectedItem.description && selectedItem.description.length > 0 ? (
                    <VStack align="stretch" spacing={6} pt={2}>
                        <Heading size="md" color="gray.800" borderBottom="2px solid" borderColor="green.400" pb={2} w="fit-content">
                            Nội Dung Chi Tiết
                        </Heading>
                        {selectedItem.description.map((block, idx) => (
                            <Box key={idx} p={4} borderRadius="xl" bg={block.bg_color || "gray.50"}>
                                {block.heading && (
                                    <Heading size="sm" color="gray.800" mb={2}>
                                        {block.heading}
                                    </Heading>
                                )}
                                {block.img_url && (
                                    <Image
                                        src={block.img_url}
                                        alt={block.heading || "Hình ảnh sinh học"}
                                        borderRadius="lg"
                                        maxH="300px"
                                        w="100%"
                                        objectFit="cover"
                                        mb={3}
                                    />
                                )}
                                <Text fontSize="sm" color="gray.700" lineHeight="1.7">
                                    {block.content}
                                </Text>
                            </Box>
                        ))}
                    </VStack>
                ) : (
                    <Text fontSize="sm" color="gray.500" fontStyle="italic" pt={2}>
                        Chưa có mô tả chi tiết cho sinh vật này.
                    </Text>
                )}
            </Box>
        </Box>
    );
}

export default ExploreDetail;
