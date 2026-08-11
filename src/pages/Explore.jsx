import { useState, useRef } from 'react';
import {
    Box,
    Flex,
    Image,
    Text,
    IconButton,
    Drawer,
    DrawerBody,
    DrawerOverlay,
    DrawerContent,
    useDisclosure,
    useBreakpointValue
} from "@chakra-ui/react";
import { HamburgerIcon, ChevronLeftIcon, ChevronRightIcon } from "@chakra-ui/icons";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ExploreSidebar from '../component/ExploreSidebar';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Explore() {
    const [selectedItem, setSelectedItem] = useState(null);
    const [isRightOpen, setIsRightOpen] = useState(false);
    const { isOpen: isLeftOpen, onOpen: onLeftOpen, onClose: onLeftClose } = useDisclosure();
    const { isOpen: isRightDrawerOpen, onOpen: onRightDrawerOpen, onClose: onRightDrawerClose } = useDisclosure();
    const isDesktop = useBreakpointValue({ base: false, lg: true });

    const hamburgerBtnRef = useRef();
    const rightBtnRef = useRef();

    useGSAP(() => {
        let isVisible = true;

        if (window.scrollY > 100) {
            gsap.set(hamburgerBtnRef.current, { x: -100, opacity: 0 });
            gsap.set(rightBtnRef.current, { x: 100, opacity: 0 });
            isVisible = false;
        } else {
            gsap.set(hamburgerBtnRef.current, { x: 0, opacity: 1 });
            gsap.set(rightBtnRef.current, { x: 0, opacity: 1 });
            isVisible = true;
        }

        const showButtons = () => {
            if (!isVisible) {
                gsap.to(hamburgerBtnRef.current, {
                    x: 0,
                    opacity: 1,
                    duration: 0.35,
                    ease: "power2.out",
                    overwrite: "auto"
                });
                gsap.to(rightBtnRef.current, {
                    x: 0,
                    opacity: 1,
                    duration: 0.35,
                    ease: "power2.out",
                    overwrite: "auto"
                });
                isVisible = true;
            }
        };

        const hideButtons = () => {
            if (isVisible) {
                gsap.to(hamburgerBtnRef.current, {
                    x: -100,
                    opacity: 0,
                    duration: 0.35,
                    ease: "power2.in",
                    overwrite: "auto"
                });
                gsap.to(rightBtnRef.current, {
                    x: 100,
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

                if (currentScroll <= 50) {
                    showButtons();
                } else if (self.direction === 1 && currentScroll > 100) {
                    hideButtons();
                } else if (self.direction === -1) {
                    showButtons();
                }
            }
        });

        return () => {
            trigger.kill();
        };
    });

    const handleSelectItem = (item, level) => {
        setSelectedItem(item);
        onLeftClose(); // Automatically close mobile left drawer when an item is selected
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

    const backgroundUrl = selectedItem?.background_url ? getImageUrl(selectedItem.background_url) : null;
    const thumbnailUrl = selectedItem?.thumbnail_url ? getImageUrl(selectedItem.thumbnail_url) : null;

    return (
        <Box bg="gray.50" minH="calc(100vh - 76px)" position="relative">
            {/* Mobile / Tablet Left Hamburger Button */}
            <IconButton
                ref={hamburgerBtnRef}
                icon={<HamburgerIcon boxSize="20px" color="black" />}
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
                _hover={{ bg: "gray.100" }}
                _active={{ bg: "gray.200" }}
                onClick={onLeftOpen}
            />

            {/* Right Sidebar Toggle Button - Always visible on both mobile and desktop */}
            <IconButton
                ref={rightBtnRef}
                icon={isDesktop && isRightOpen ? <ChevronRightIcon boxSize="24px" color="black" /> : <ChevronLeftIcon boxSize="24px" color="black" />}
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
                transition="right 0.45s cubic-bezier(0.25, 1, 0.5, 1)"
                _hover={{ bg: "gray.100" }}
                _active={{ bg: "gray.200" }}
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

                {/* Middle Content Area - Full Width Background Image behind Avatar */}
                <Box
                    flex="1"
                    minH="calc(100vh - 76px)"
                    bg={selectedItem?.theme_color || selectedItem?.bg_color || "transparent"}
                    position="relative"
                    overflow="hidden"
                    transition="background-color 0.3s ease"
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

                    {/* Content overlay containing Avatar Image */}
                    <Box
                        position="relative"
                        zIndex={2}
                        p={{ base: 4, lg: 6 }}
                        pt={{ base: backgroundUrl ? "116px" : 14, lg: backgroundUrl ? "136px" : 6 }}
                    >
                        {thumbnailUrl && (
                            <Image
                                src={thumbnailUrl}
                                alt={selectedItem?.normal_name || ''}
                                boxSize={{ base: "180px", sm: "220px", md: "240px" }}
                                aspectRatio="1"
                                objectFit="cover"
                                borderRadius="8px"
                                boxShadow="lg"
                                border="3px solid white"
                            />
                        )}
                    </Box>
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
