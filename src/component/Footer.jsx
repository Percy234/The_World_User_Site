import { useRef } from "react";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Box, Grid, Image, Text, GridItem, Flex, useColorMode } from "@chakra-ui/react";
import { Link } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Footer() {
    const { colorMode } = useColorMode();
    const isDark = colorMode === "dark";

    return(
        <Box
            minH="50vh"
            mx="auto"
            bg={isDark ? "#0a0f1d" : "white"}
            position="relative"
            transition="background-color 0.4s ease, border-color 0.2s ease"
        >
            {/* Top Logo Banner */}
            <Box
                mx="auto"
                h="20vh"
                bg={isDark ? "#060913" : "#f8fafc"}
                display="flex"
                flexDirection="column"
                justifyContent="center"
                alignItems="center"
                borderBottom="1px solid"
                borderTop="1px solid"
                borderColor={isDark ? "rgba(255,255,255,0.12)" : "gray.200"}
                transition="background-color 0.4s ease, border-color 0.2s ease"
            >
                <Image
                    src={isDark ? "/images/logo/earth-white.svg" : "/images/logo/earth-black.svg"}
                    alt="Logo The Earth"
                    boxSize="70px"
                />
                <Text
                    color={isDark ? "white" : "gray.900"}
                    fontSize="40px"
                    fontWeight="bold"
                    letterSpacing="1px"
                    transition="color 0.2s ease"
                >
                    The Earth
                </Text>
            </Box>

            {/* Bottom Links Grid */}
            <Box
                mx="auto"
                h="30vh"
                bg={isDark ? "#0a0f1d" : "white"}
                transition="background-color 0.4s ease, color 0.2s ease"
            >
                <Grid
                    templateColumns="repeat(3, 1fr)"
                    gap={6}
                    p={10}
                >
                    <GridItem colSpan={1}>
                        <Flex
                            flexDirection="column"
                            alignItems="flex-start"
                            mx="auto"
                            width="fit-content"    
                        >
                            <Text 
                                color={isDark ? "white" : "gray.900"}
                                fontSize="24px"
                                fontWeight="bold"
                                mb={3}
                            >
                                Theo Dõi
                            </Text>
                            <Box display="flex" flexDirection="column" gap={2}>
                                <Link href="#" color={isDark ? "gray.400" : "gray.600"} _hover={{ color: isDark ? "white" : "green.600" }}>
                                    Facebook
                                </Link>
                                <Link href="#" color={isDark ? "gray.400" : "gray.600"} _hover={{ color: isDark ? "white" : "green.600" }}>
                                    YouTube
                                </Link>
                                <Link href="#" color={isDark ? "gray.400" : "gray.600"} _hover={{ color: isDark ? "white" : "green.600" }}>
                                    GitHub
                                </Link>
                            </Box>
                        </Flex>
                    </GridItem>

                    <GridItem colSpan={1}>
                        <Flex
                            flexDirection="column"
                            alignItems="flex-start"
                            mx="auto"
                            width="fit-content"    
                        >
                            <Text 
                                color={isDark ? "white" : "gray.900"}
                                fontSize="24px"
                                fontWeight="bold"    
                                mb={3}
                            >
                                Danh Mục
                            </Text>
                            <Box display="flex" flexDirection="column" gap={2}>
                                <Link as={RouterLink} to="/" color={isDark ? "gray.400" : "gray.600"} _hover={{ color: isDark ? "white" : "green.600" }}>
                                    Trang chủ
                                </Link>
                                <Link as={RouterLink} to="/explore" color={isDark ? "gray.400" : "gray.600"} _hover={{ color: isDark ? "white" : "green.600" }}>
                                    Khám phá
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
                                color={isDark ? "white" : "gray.900"}
                                fontSize="24px"
                                fontWeight="bold"
                                mb={3}
                            >
                                Liên Hệ
                            </Text>
                            <Box display="flex" flexDirection="column" gap={2}>
                                <Link href="mailto:phamtheduyet111020@gmail.com" color={isDark ? "gray.400" : "gray.600"} _hover={{ color: isDark ? "white" : "green.600" }}>
                                    Email: phamtheduyet111020@gmail.com
                                </Link>
                                <Link href="tel:0334026440" color={isDark ? "gray.400" : "gray.600"} _hover={{ color: isDark ? "white" : "green.600" }}>
                                    Hotline: 0334026440
                                </Link>
                                <Text color={isDark ? "gray.400" : "gray.600"}>Việt Nam</Text>
                            </Box>
                        </Flex>
                    </GridItem>
                </Grid>
            </Box>
        </Box>
    )
}
export default Footer;