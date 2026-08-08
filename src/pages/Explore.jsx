import { 
    Box, 
    Container, 
    Heading, 
    Text, 
    VStack, 
    SimpleGrid, 
    Card, 
    CardBody 
} from "@chakra-ui/react";

function Explore() {
    return (
        <Box pt={{ base: "100px", md: "130px" }} pb={16} bg="gray.50" minH="85vh">
            <Container maxW="container.xl">
                <VStack spacing={6} textAlign="center" mb={12}>
                    <Heading as="h1" size="2xl" color="blue.900">
                        Khám Phá
                    </Heading>
                    <Text fontSize="lg" color="gray.600" maxW="2xl">
                        Trang Khám Phá đang được phát triển. Bạn có thể tự do sáng tạo và cập nhật các ý tưởng mới cho trang này.
                    </Text>
                </VStack>

                <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
                    <Card shadow="md" borderRadius="lg" bg="white">
                        <CardBody textAlign="center">
                            <Heading size="md" mb={3} color="blue.700">
                                Ý tưởng 1
                            </Heading>
                            <Text color="gray.600">
                                Khu vực dành cho thông tin hệ sinh thái, sự đa dạng sinh học hoặc bản đồ tương tác.
                            </Text>
                        </CardBody>
                    </Card>

                    <Card shadow="md" borderRadius="lg" bg="white">
                        <CardBody textAlign="center">
                            <Heading size="md" mb={3} color="blue.700">
                                Ý tưởng 2
                            </Heading>
                            <Text color="gray.600">
                                Bộ sưu tập hình ảnh, video và tư liệu sống động về hành tinh Trái Đất.
                            </Text>
                        </CardBody>
                    </Card>

                    <Card shadow="md" borderRadius="lg" bg="white">
                        <CardBody textAlign="center">
                            <Heading size="md" mb={3} color="blue.700">
                                Ý tưởng 3
                            </Heading>
                            <Text color="gray.600">
                                Các góc nhìn khoa học, hành trình nghiên cứu và các chiến dịch bảo vệ thiên nhiên.
                            </Text>
                        </CardBody>
                    </Card>
                </SimpleGrid>
            </Container>
        </Box>
    );
}

export default Explore;
