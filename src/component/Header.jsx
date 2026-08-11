import { 
    Box,
    HStack, 
    Flex,
    Image,
    Heading, 
    Link 
} from "@chakra-ui/react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { useRef } from "react";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Header() {
    const header = useRef();
    const location = useLocation();

    useGSAP(() => {
        let isVisible = true;

        // Determine initial visibility based on scroll position
        if (window.scrollY > 100) {
            gsap.set(header.current, { y: -100, opacity: 0 });
            isVisible = false;
        } else {
            gsap.set(header.current, { y: 0, opacity: 1 });
            isVisible = true;
        }

        const showHeader = () => {
            if (!isVisible) {
                gsap.to(header.current, {
                    y: 0,
                    opacity: 1,
                    duration: 0.35,
                    ease: "power2.out",
                    overwrite: "auto"
                });
                isVisible = true;
            }
        };

        const hideHeader = () => {
            if (isVisible) {
                gsap.to(header.current, {
                    y: -100,
                    opacity: 0,
                    duration: 0.35,
                    ease: "power2.in",
                    overwrite: "auto"
                });
                isVisible = false;
            }
        };

        const trigger = ScrollTrigger.create({
            start: 0,
            end: "max",
            onUpdate: (self) => {
                const currentScroll = self.scroll();

                // Always show header at top of page
                if (currentScroll <= 50) {
                    showHeader();
                } else if (self.direction === 1 && currentScroll > 100) {
                    // Scrolling DOWN past 100px -> hide header
                    hideHeader();
                } else if (self.direction === -1) {
                    // Scrolling UP -> show header
                    showHeader();
                }
            }
        });

        return () => {
            trigger.kill();
        };
    }, { scope: header, dependencies: [location.pathname] });
    
    return (
        <Box 
            ref={header}
            position="sticky"
            top="0"
            left="0"
            width="100%"
            bg="white"
            px={6}
            py={2}
            boxShadow="md"
            zIndex="1000"
        >
            <Flex align="center">
                {/* Logo */}
                <Link 
                    as={RouterLink} 
                    to="/" 
                    _hover={{ textDecoration: "none" }}
                >
                    <HStack spacing={3}>
                        <Image 
                            src="/images/logo/earth-black.svg"
                            alt="Logo"
                            boxSize="60px"
                        />
                        <Heading as="h1" size="md">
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
                        _hover={{ textDecoration: "none", color: "black" }}
                    >
                        Trang chủ
                    </Link>
                    <Link 
                        as={RouterLink} 
                        to="/explore" 
                        fontSize="lg" 
                        fontWeight="semibold"
                        _hover={{ textDecoration: "none", color: "black" }}
                    >
                        Khám phá
                    </Link>
                </HStack>
            </Flex>
        </Box>
    );
}

export default Header;