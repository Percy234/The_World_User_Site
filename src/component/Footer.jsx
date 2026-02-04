import { useRef } from "react";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Box, Grid, Image, Text, GridItem, Flex } from "@chakra-ui/react";
import { Link } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Footer() {

    return(
        <Box
            minH="50vh"
            mx="auto"
            bg={"white"}
            position="relative"
        >
            <Box
                mx="auto"
                h="20vh"
                bg={"black"}
                display="flex"
                flexDirection="column"
                justifyContent="center"
                alignItems="center"
                borderBottom="1px solid white"
                borderTop="1px solid white"
            >
                <Image
                    src="/images/logo/earth-white.svg"
                    alt="Logo The Earth"
                    boxSize="70px"
                />
                <Text
                    color="white"
                    fontSize="40px"
                    fontWeight="bold"
                >
                    The Earth
                </Text>
            </Box>
            <Box
                mx="auto"
                h="30vh "
                bg={"black"}
            >
                <Grid
                    templateColumns="repeat(3, 1fr)"
                    gap={6}
                    p={10}
                >
                    <GridItem
                        colSpan={1}
                    >
                        <Flex
                            flexDirection="column"
                            alignItems="flex-start"
                            mx="auto"
                            width="fit-content"    
                        >
                            <Text 
                                color="white"
                                fontSize="24px"
                                fontWeight="bold"
                            >
                                Theo Dõi
                            </Text>
                            <Box display="flex" flexDirection="column" gap={2}>
                                <Link href="#" color="gray.400" _hover={{ color: "white" }}>
                                Facebook
                                </Link>
                                <Link href="#" color="gray.400" _hover={{ color: "white" }}>
                                YouTube
                                </Link>
                                <Link href="#" color="gray.400" _hover={{ color: "white" }}>
                                GitHub
                                </Link>
                            </Box>
                        </Flex>
                    </GridItem>
                    <GridItem
                        colSpan={1}
                    >
                        <Flex
                            flexDirection="column"
                            alignItems="flex-start"
                            mx="auto"
                            width="fit-content"    
                        >
                            <Text 
                                color="white"
                                fontSize="24px"
                                fontWeight="bold"    
                            >
                                Danh Mục
                            </Text>
                            <Box display="flex" flexDirection="column" gap={2}>
                                <Link as={RouterLink} to="/" color="gray.400" _hover={{ color: "white" }}>
                                Trang chủ
                                </Link>
                                <Link as={RouterLink} to="/hierarchy" color="gray.400" _hover={{ color: "white" }}>
                                Hierarchy
                                </Link>
                                <Link as={RouterLink} to="/explore" color="gray.400" _hover={{ color: "white" }}>
                                Explore
                                </Link>
                            </Box>
                        </Flex>
                    </GridItem>
                    <GridItem>
                        <Flex
                            flexDirection="column"
                            alignItems="flex-start"
                            mx="auto"
                            width="fit-content"    
                        >
                            <Text 
                                color="white"
                                fontSize="24px"
                                fontWeight="bold"
                            >
                                Liên Hệ
                            </Text>
                            <Box display="flex" flexDirection="column" gap={2}>
                                <Text color="gray.400">Email: cc123456@gmail.com</Text>
                                <Text color="gray.400">Hotline: 0123 456 789</Text>
                                <Text color="gray.400">Việt Nam</Text>
                            </Box>
                        </Flex>
                    </GridItem>
                </Grid>
            </Box>
        </Box>
    )
}
export default Footer;