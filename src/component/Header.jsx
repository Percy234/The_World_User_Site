import { 
    Box,
    HStack, 
    Flex,
    Image,
    Heading, 
    Link,
    useColorMode
} from "@chakra-ui/react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { useRef } from "react";
import { HiSun, HiMoon } from "react-icons/hi";
import { Switch } from "./ui/Switch";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Header({ showThemeToggle = true }) {
    const header = useRef();
    const location = useLocation();
    const { colorMode, setColorMode } = useColorMode();
    const theme = colorMode;
    const setTheme = setColorMode;
    const isDark = theme === "dark";

    const isHome = location.pathname === "/";
    const isExplore = location.pathname.startsWith("/explore");

    // Header stays sticky at top="0" always visible
    return (
        <Box 
            ref={header}
            position="sticky"
            top="0"
            left="0"
            width="100%"
            bg={isDark ? "gray.900" : "white"}
            color={isDark ? "white" : "gray.800"}
            px={6}
            py={2}
            boxShadow="none"
            borderBottom="1px solid"
            borderColor={isDark ? "whiteAlpha.200" : "gray.200"}
            borderRadius="none"
            transition="background-color 0.4s ease, border-color 0.2s ease, color 0.2s ease"
            zIndex="1000"
        >
            <Flex align="center" justify="space-between">
                <Flex align="center">
                    {/* Logo */}
                    <Link 
                        as={RouterLink} 
                        to="/" 
                        _hover={{ textDecoration: "none" }}
                    >
                        <HStack spacing={3}>
                            <Image 
                                src={isDark ? "/images/logo/earth-white.svg" : "/images/logo/earth-black.svg"}
                                alt="Logo"
                                boxSize="60px"
                            />
                            <Heading as="h1" size="md" color={isDark ? "white" : "gray.900"} transition="color 0.2s ease">
                                Trái Đất
                            </Heading>
                        </HStack>
                    </Link>

                    {/* Navigation links */}
                    <HStack 
                        ml={10}
                        display="flex"
                        alignItems="center"
                        spacing={6}
                    >
                        <Link 
                            as={RouterLink} 
                            to="/" 
                            fontSize="lg" 
                            fontWeight="semibold"
                            color={isHome ? (isDark ? "green.400" : "green.500") : (isDark ? "gray.300" : "gray.700")}
                            _hover={{ textDecoration: "none", color: isDark ? "green.300" : "green.600" }}
                            borderBottom={isHome ? "2px solid" : "2px solid transparent"}
                            borderColor={isHome ? (isDark ? "green.400" : "green.500") : "transparent"}
                            pb={1}
                            transition="color 0.2s ease, border-color 0.2s ease"
                        >
                            Trang chủ
                        </Link>
                        <Link 
                            as={RouterLink} 
                            to="/explore" 
                            fontSize="lg" 
                            fontWeight="semibold"
                            color={isExplore ? (isDark ? "green.400" : "green.500") : (isDark ? "gray.300" : "gray.700")}
                            _hover={{ textDecoration: "none", color: isDark ? "green.300" : "green.600" }}
                            borderBottom={isExplore ? "2px solid" : "2px solid transparent"}
                            borderColor={isExplore ? (isDark ? "green.400" : "green.500") : "transparent"}
                            pb={1}
                            transition="color 0.2s ease, border-color 0.2s ease"
                        >
                            Khám phá
                        </Link>
                    </HStack>
                </Flex>

                <Flex align="center" gap={4} flex="0 0 auto">
                    {showThemeToggle && (
                        <Switch.Root
                            size='lg'
                            checked={theme === 'dark'}
                            onCheckedChange={(e) => setTheme(e.checked ? 'dark' : 'light')}
                        >
                            <Switch.HiddenInput />
                            <Switch.Control>
                                <Switch.Thumb>
                                    <Switch.ThumbIndicator fallback={<HiSun />}>
                                        <HiMoon />
                                    </Switch.ThumbIndicator>
                                </Switch.Thumb>
                            </Switch.Control>
                        </Switch.Root>
                    )}
                </Flex>
            </Flex>
        </Box>
    );
}

export default Header;