import { 
    Box,
    HStack, 
    Flex, Image,
    Heading, 
    Spacer, 
    Link, 
    Button 
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { useRef } from "react";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Header() {
    const header = useRef();

    useGSAP(() => {
        const tl = gsap.fromTo(
            header.current,
            { y: -100, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.4,
                ease: "power2.out",
                paused: true,
            }
        );

        let isVisible = false;

        ScrollTrigger.create({
            start: 100,
            end: "max",
            onUpdate: (self) => {
                if (self.direction === -1 && !isVisible) {
                    tl.play();
                    isVisible = true;
                }

                if (self.direction === 1 && isVisible) {
                    tl.reverse();
                    isVisible = false;
                }
            }
        });
    }, { scope: header })
    
    return(
        <Box 
        ref={header}
        position="fixed"
        top="0"
        left="0"
        width="100%"
        bg="white"
        backdropBlur={10}
        px={6}
        py={2}
        boxShadow="md"
        zIndex="1000"
        >
            <Flex 
            align="center">
                {/* Phần Logo của web */}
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

                {/* Phần navbar */}
                <HStack 
                ml={10}
                display={"flex"}
                items="center"
                spacing={6}>
                    <Link 
                        as={RouterLink} 
                        to="/" fontSize="lg" 
                        fontWeight="semibold"
                        _hover={{ textDecoration: "none", color: "black" }}
                    >
                        Trang chủ
                    </Link>
                    <Link 
                        as={RouterLink} 
                        to="/explore" fontSize="lg" 
                        fontWeight="semibold"
                        _hover={{ textDecoration: "none", color: "black" }}
                    >
                        Khám phá
                    </Link>
                </HStack>
            </Flex>
        </Box>
    )
}

export default Header;