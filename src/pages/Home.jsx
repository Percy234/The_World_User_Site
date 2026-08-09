import {
    Box,
    Text,
    Heading,
    Grid,
    GridItem,
    Badge,
    Stat,
    Image
} from "@chakra-ui/react";
import { keyframes } from "@emotion/react";
import { useRef } from "react";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Home() {
    const container = useRef();
    const container_2 = useRef();
    const container_3 = useRef();
    const container_stats = useRef();
    const introOverlay = useRef();
    const introText = useRef();
    const domePathRef = useRef();
    const numRef1 = useRef();
    const numRef2 = useRef();
    const numRef3 = useRef();

    useGSAP(() => {
        const tl = gsap.timeline({ delay: 0.3 });

        // 1. Text turns green and nudges up
        tl.to(introText.current, {
            color: "#27cf64",
            textShadow: "0 0 20px #27cf64ff",
            y: -50,
            duration: 0.6,
            ease: "power2.out",
        })
            // 2. Pull up keeping exact middle peak height at 0.325 while nudging side edges slightly up to 0.58
            .to(domePathRef.current, {
                attr: { d: "M 0,0 L 1,0 L 1,0.58 Q 0.5,0.07 0,0.58 Z" },
                duration: 0.5,
                ease: "power2.out",
            }, "+=0.1")
            // 3. Pause 0.2s in middle, then pull up rest of the way off screen
            .to(domePathRef.current, {
                attr: { d: "M 0,0 L 1,0 L 1,-0.35 Q 0.5,-0.75 0,-0.35 Z" },
                duration: 0.5,
                ease: "power2.in",
                onComplete: () => {
                    if (introOverlay.current) {
                        introOverlay.current.style.display = "none";
                    }
                }
            }, "+=0.2");

        // 4. Larger side-to-side sway animations on scroll & mouse move for 4 decorative shapes
        gsap.to(".hero-deco-1", {
            x: 220,
            y: -25,
            scrollTrigger: {
                trigger: container.current,
                start: "top top",
                end: "bottom top",
                scrub: 1,
            }
        });
        gsap.to(".hero-deco-2", {
            x: -260,
            scale: 1.35,
            scrollTrigger: {
                trigger: container.current,
                start: "top top",
                end: "bottom top",
                scrub: 1,
            }
        });
        gsap.to(".hero-deco-3", {
            x: 200,
            rotate: 90,
            scrollTrigger: {
                trigger: container.current,
                start: "top top",
                end: "bottom top",
                scrub: 1,
            }
        });
        gsap.to(".hero-deco-4", {
            x: -230,
            rotate: 360,
            scrollTrigger: {
                trigger: container.current,
                start: "top top",
                end: "bottom top",
                scrub: 1,
            }
        });

        // Mouse movement parallax effect (moving mouse up/down shifts shapes further left/right)
        const handleMouseMove = (e) => {
            const moveVal = (e.clientY / window.innerHeight - 0.5) * 160;
            gsap.to(".hero-deco-1", { xPercent: moveVal * 1.5, duration: 0.6, ease: "power1.out" });
            gsap.to(".hero-deco-2", { xPercent: -moveVal * 2.0, duration: 0.6, ease: "power1.out" });
            gsap.to(".hero-deco-3", { xPercent: moveVal * 1.8, duration: 0.6, ease: "power1.out" });
            gsap.to(".hero-deco-4", { xPercent: -moveVal * 1.6, duration: 0.6, ease: "power1.out" });
        };
        window.addEventListener("mousemove", handleMouseMove);

        return () => window.removeEventListener("mousemove", handleMouseMove);

    }, {
        scope: container,
    })

    // Animation for full-screen statistics section (2 left, 1 right + number counters - runs strictly ONCE)
    useGSAP(() => {
        gsap.fromTo(".stat-block-left-1",
            { x: -140, opacity: 0 },
            {
                x: 0,
                opacity: 1,
                duration: 1.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: ".stat-block-left-1",
                    start: "top 85%",
                    once: true,
                }
            }
        );

        gsap.fromTo(".stat-block-right",
            { x: 140, opacity: 0 },
            {
                x: 0,
                opacity: 1,
                duration: 1.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: ".stat-block-right",
                    start: "top 85%",
                    once: true,
                }
            }
        );

        gsap.fromTo(".stat-block-left-2",
            { x: -140, opacity: 0 },
            {
                x: 0,
                opacity: 1,
                duration: 1.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: ".stat-block-left-2",
                    start: "top 85%",
                    once: true,
                }
            }
        );

        // Number counter animations (strictly run ONCE and lock final values)
        const obj1 = { val: 0 };
        gsap.to(obj1, {
            val: 10,
            duration: 2.2,
            ease: "power1.out",
            scrollTrigger: {
                trigger: ".stat-block-left-1",
                start: "top 85%",
                once: true,
            },
            onUpdate: () => {
                if (numRef1.current) {
                    numRef1.current.innerText = Math.floor(obj1.val) + " Triệu";
                }
            },
            onComplete: () => {
                if (numRef1.current) {
                    numRef1.current.innerText = "10 Triệu";
                }
            }
        });

        const obj2 = { val: 0 };
        gsap.to(obj2, {
            val: 71,
            duration: 2.2,
            ease: "power1.out",
            scrollTrigger: {
                trigger: ".stat-block-right",
                start: "top 85%",
                once: true,
            },
            onUpdate: () => {
                if (numRef2.current) {
                    numRef2.current.innerText = Math.floor(obj2.val) + "%";
                }
            },
            onComplete: () => {
                if (numRef2.current) {
                    numRef2.current.innerText = "71%";
                }
            }
        });

        const obj3 = { val: 0 };
        gsap.to(obj3, {
            val: 4.5,
            duration: 2.2,
            ease: "power1.out",
            scrollTrigger: {
                trigger: ".stat-block-left-2",
                start: "top 85%",
                once: true,
            },
            onUpdate: () => {
                if (numRef3.current) {
                    numRef3.current.innerText = obj3.val.toFixed(1) + " Tỷ";
                }
            },
            onComplete: () => {
                if (numRef3.current) {
                    numRef3.current.innerText = "4.5 Tỷ";
                }
            }
        });

    }, {
        scope: container_stats,
    })
    useGSAP(() => {
        gsap.fromTo(".dna-heading",
            {
                y: 100,
                opacity: 0,
            },
            {
                y: 0,
                opacity: 1,
                duration: 2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: container_2.current,
                    toggleActions: "restart pause resume none",
                }
            }
        )
        gsap.fromTo(".dna-description",
            {
                x: -100,
                opacity: 0,
            },
            {
                x: 0,
                opacity: 1,
                duration: 1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: container_2.current,
                    toggleActions: "restart pause resume none",
                }
            }
        )
        gsap.fromTo(".dna-img",
            {
                rotate: -60,
                opacity: 0,
            },
            {
                rotate: 0,
                opacity: 1,
                duration: 1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: container_2.current,
                    toggleActions: "restart pause resume none",
                }
            }
        )
    }, {
        scope: container_2,
    })
    //slide kingdoms animation
    useGSAP(() => {
        const tl = gsap.timeline();
        tl.from(".blue", {
            xPercent: -100,
        })
            .from(".orange", {
                xPercent: -100,
            })
            .from(".green", {
                xPercent: -100,
            })
            .from(".red", {
                xPercent: -100,
            })
            .from(".yellow", {
                xPercent: -100,
            })

        ScrollTrigger.create({
            animation: tl,
            trigger: container_3.current,
            start: "top top",
            end: "+=4500",
            toggleActions: "restart pause resume none",
            scrub: 1,
            pin: true,
            pinSpacing: true,
        })
    })

    return (
        <Box
            display={"flex"}
            flexDirection={"column"}
        >
            <Box
                ref={container}
                position="relative"
                width="100%"
                minH="100vh"
                overflow="hidden"
                bgImage={"url('/images/home/bg/the-earth.jpg')"}
                bgSize="cover"
                bgPosition="center"
                bgRepeat="no-repeat"
            >
                {/* SVG ClipPath Definition for Hemisphere/Dome Arc animation */}
                <svg width="0" height="0" style={{ position: "absolute" }}>
                    <defs>
                        <clipPath id="domeClip" clipPathUnits="objectBoundingBox">
                            <path ref={domePathRef} d="M 0,0 L 1,0 L 1,1 Q 0.5,1 0,1 Z" />
                        </clipPath>
                    </defs>
                </svg>

                {/* Subtitle text and 4 decorative shapes under grey overlay (zIndex={5}) */}
                <Box
                    position="absolute"
                    top={0}
                    left={0}
                    w="100%"
                    h="100%"
                    zIndex={5}
                    display="flex"
                    flexDirection="column"
                    alignItems="center"
                    justifyContent="center"
                    pointerEvents="none"
                    px={6}
                >
                    {/* 1. Hollow Circle Top-Left (Solid Outline - Small) */}
                    <Box
                        className="hero-deco-1"
                        position="absolute"
                        top="14%"
                        left="10%"
                        w="26px"
                        h="26px"
                        borderRadius="full"
                        border="3px solid"
                        borderColor="white"
                        opacity={0.85}
                        boxShadow="0 0 12px rgba(255, 255, 255, 0.6)"
                    />

                    {/* 2. Star Top-Right */}
                    <Box
                        className="hero-deco-2"
                        position="absolute"
                        top="16%"
                        right="12%"
                        opacity={0.9}
                    >
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                            <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"/>
                        </svg>
                    </Box>

                    {/* 3. Star Middle-Left */}
                    <Box
                        className="hero-deco-3"
                        position="absolute"
                        top="36%"
                        left="15%"
                        opacity={0.9}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                            <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"/>
                        </svg>
                    </Box>

                    {/* 4. Hollow Circle Middle-Right */}
                    <Box
                        className="hero-deco-4"
                        position="absolute"
                        top="34%"
                        right="18%"
                        w="38px"
                        h="38px"
                        borderRadius="full"
                        border="4px dashed"
                        borderColor="white"
                        opacity={0.85}
                        boxShadow="0 0 16px rgba(255, 255, 255, 0.6)"
                    />

                    <Box h="180px" />
                    <Text
                        fontSize={{ base: "lg", md: "2xl", lg: "3xl" }}
                        color="gray.100"
                        fontStyle="italic"
                        textAlign="center"
                        maxW="800px"
                        textShadow="0 2px 12px rgba(0,0,0,0.8)"
                        px={4}
                    >
                        Ngôi nhà xanh của hơn <Text as="span" color="green.300" fontWeight="bold">10 triệu</Text> loài sinh vật.
                        <br />
                        Nơi duy trì sự sống và vẻ đẹp đa dạng của muôn loài.
                    </Text>
                </Box>

                {/* Intro Screen Overlay #545454 */}
                <Box
                    ref={introOverlay}
                    position="absolute"
                    top={0}
                    left={0}
                    w="100%"
                    h="100%"
                    bg="#545454"
                    zIndex={10}
                    style={{
                        clipPath: "url(#domeClip)",
                        WebkitClipPath: "url(#domeClip)"
                    }}
                />

                {/* Text TRÁI ĐẤT (stays visible on screen after overlay retracts) */}
                <Box
                    position="absolute"
                    top={0}
                    left={0}
                    w="100%"
                    h="100%"
                    zIndex={20}
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    pointerEvents="none"
                >
                    <Heading
                        ref={introText}
                        fontSize={{ base: "4xl", md: "7xl", lg: "8xl" }}
                        textTransform="uppercase"
                        letterSpacing={4}
                        color="white"
                        fontWeight="bold"
                    >
                        TRÁI ĐẤT
                    </Heading>
                </Box>
            </Box>

            {/* Thống kê sinh vật, diện tích, năm tuổi (Full-screen Section with Floating Offset Black Shadow Cards) */}
            <Box
                ref={container_stats}
                minH="100vh"
                bg="white"
                display="flex"
                flexDirection="column"
                justifyContent="center"
                alignItems="center"
                position="relative"
                py={20}
                px={{ base: 6, md: 16 }}
                overflow="hidden"
            >
                <Box maxW="1200px" w="100%">
                    {/* Block 1: Card Left, Info Right */}
                    <Box
                        display="grid"
                        gridTemplateColumns={{ base: "1fr", md: "440px 1fr" }}
                        gap={{ base: 6, md: 16 }}
                        alignItems="center"
                        w="100%"
                        mb={16}
                        role="group"
                    >
                        <Box
                            className="stat-block-left-1"
                            position="relative"
                            w="100%"
                            cursor="pointer"
                        >
                            {/* Black offset backing card (bottom-left 6px) */}
                            <Box
                                position="absolute"
                                top="6px"
                                left="-6px"
                                w="100%"
                                h="100%"
                                bg="black"
                                zIndex={1}
                            />
                            {/* Main white card with 6px border */}
                            <Box
                                position="relative"
                                zIndex={2}
                                w="100%"
                                p={8}
                                bg="white"
                                border="6px solid"
                                borderColor="green.500"
                                borderRadius="none"
                                transition="all 0.25s ease-in-out"
                                _groupHover={{
                                    transform: "translate(-6px, 6px)",
                                    borderColor: "black",
                                }}
                            >
                                <Text
                                    ref={numRef1}
                                    fontSize={{ base: "4xl", md: "6xl" }}
                                    fontWeight="extrabold"
                                    color="green.500"
                                    lineHeight="1"
                                    mb={2}
                                >
                                    0 Triệu
                                </Text>
                                <Heading fontSize={{ base: "xl", md: "2xl" }} color="gray.700">
                                    Loài Sinh Vật
                                </Heading>
                            </Box>
                        </Box>

                        {/* Clean Text in Empty Space on Right (no border, no box) */}
                        <Box
                            pointerEvents="none"
                            opacity={0}
                            transform="translateX(20px)"
                            transition="all 0.35s ease-in-out"
                            _groupHover={{
                                opacity: 1,
                                transform: "translateX(0)",
                            }}
                            pl={{ md: 4 }}
                        >
                            <Text fontSize={{ base: "lg", md: "xl" }} color="gray.800" fontWeight="medium" lineHeight="relaxed">
                                Trái Đất là ngôi nhà đa dạng sinh học vô cùng phong phú với hơn 10 triệu loài sinh vật cùng sinh sống, tạo nên sự cân bằng kỳ diệu của hệ sinh thái toàn cầu.
                            </Text>
                        </Box>
                    </Box>

                    {/* Block 2: Info Left, Card Right */}
                    <Box
                        display="grid"
                        gridTemplateColumns={{ base: "1fr", md: "1fr 440px" }}
                        gap={{ base: 6, md: 16 }}
                        alignItems="center"
                        w="100%"
                        mb={16}
                        role="group"
                    >
                        {/* Clean Text in Empty Space on Left (no border, no box) */}
                        <Box
                            pointerEvents="none"
                            opacity={0}
                            transform="translateX(-20px)"
                            transition="all 0.35s ease-in-out"
                            _groupHover={{
                                opacity: 1,
                                transform: "translateX(0)",
                            }}
                            pr={{ md: 4 }}
                            order={{ base: 2, md: 1 }}
                        >
                            <Text fontSize={{ base: "lg", md: "xl" }} color="gray.800" fontWeight="medium" lineHeight="relaxed">
                                Đại dương mênh mông bao phủ tới 71% bề mặt Trái Đất, điều hòa khí hậu toàn cầu và là chiếc nôi duy trì sự sống muôn loài.
                            </Text>
                        </Box>

                        <Box
                            className="stat-block-right"
                            position="relative"
                            w="100%"
                            cursor="pointer"
                            order={{ base: 1, md: 2 }}
                        >
                            {/* Black offset backing card (bottom-left 6px) */}
                            <Box
                                position="absolute"
                                top="6px"
                                left="-6px"
                                w="100%"
                                h="100%"
                                bg="black"
                                zIndex={1}
                            />
                            {/* Main white card with 6px border */}
                            <Box
                                position="relative"
                                zIndex={2}
                                w="100%"
                                p={8}
                                bg="white"
                                border="6px solid"
                                borderColor="green.500"
                                borderRadius="none"
                                transition="all 0.25s ease-in-out"
                                _groupHover={{
                                    transform: "translate(-6px, 6px)",
                                    borderColor: "black",
                                }}
                            >
                                <Text
                                    ref={numRef2}
                                    fontSize={{ base: "4xl", md: "6xl" }}
                                    fontWeight="extrabold"
                                    color="green.500"
                                    lineHeight="1"
                                    mb={2}
                                >
                                    0%
                                </Text>
                                <Heading fontSize={{ base: "xl", md: "2xl" }} color="gray.700">
                                    Diện Tích Bao Phủ Bởi Nước
                                </Heading>
                            </Box>
                        </Box>
                    </Box>

                    {/* Block 3: Card Left, Info Right */}
                    <Box
                        display="grid"
                        gridTemplateColumns={{ base: "1fr", md: "440px 1fr" }}
                        gap={{ base: 6, md: 16 }}
                        alignItems="center"
                        w="100%"
                        role="group"
                    >
                        <Box
                            className="stat-block-left-2"
                            position="relative"
                            w="100%"
                            cursor="pointer"
                        >
                            {/* Black offset backing card (bottom-left 6px) */}
                            <Box
                                position="absolute"
                                top="6px"
                                left="-6px"
                                w="100%"
                                h="100%"
                                bg="black"
                                zIndex={1}
                            />
                            {/* Main white card with 6px border */}
                            <Box
                                position="relative"
                                zIndex={2}
                                w="100%"
                                p={8}
                                bg="white"
                                border="6px solid"
                                borderColor="green.500"
                                borderRadius="none"
                                transition="all 0.25s ease-in-out"
                                _groupHover={{
                                    transform: "translate(-6px, 6px)",
                                    borderColor: "black",
                                }}
                            >
                                <Text
                                    ref={numRef3}
                                    fontSize={{ base: "4xl", md: "6xl" }}
                                    fontWeight="extrabold"
                                    color="green.500"
                                    lineHeight="1"
                                    mb={2}
                                >
                                    0 Tỷ
                                </Text>
                                <Heading fontSize={{ base: "xl", md: "2xl" }} color="gray.700">
                                    Năm Tuổi Lịch Sử
                                </Heading>
                            </Box>
                        </Box>

                        {/* Clean Text in Empty Space on Right (no border, no box) */}
                        <Box
                            pointerEvents="none"
                            opacity={0}
                            transform="translateX(20px)"
                            transition="all 0.35s ease-in-out"
                            _groupHover={{
                                opacity: 1,
                                transform: "translateX(0)",
                            }}
                            pl={{ md: 4 }}
                        >
                            <Text fontSize={{ base: "lg", md: "xl" }} color="gray.800" fontWeight="medium" lineHeight="relaxed">
                                Hơn 4.5 tỷ năm tiến hóa kiên cường và kiến tạo bão táp, Trái Đất đã và đang xây dựng môi trường tuyệt vời nuôi dưỡng mọi mầm sống.
                            </Text>
                        </Box>
                    </Box>
                </Box>
            </Box>

            {/* phần dưới poster */}
            <Box
                ref={container_2}
                minH={"100vh"}
                bg={"whiteAlpha.700"}
                display={"flex"}
                flexDirection={"column"}
                justifyContent={"center"}
                position={"relative"}
            >
                <Box
                    w={"500px"}
                    h={"500px"}
                    rounded={"full"}
                    shadow={"lg"}
                    position={"absolute"}
                    top={10}
                    left={-40}
                    bg={"green.200"}
                    zIndex={-1}
                >

                </Box>
                <Box
                    w={"450px"}
                    h={"450px"}
                    rounded={"full"}
                    shadow={"lg"}
                    position={"absolute"}
                    bottom={5}
                    left={60}
                    bg={"blue.200"}
                    zIndex={-1}
                >

                </Box>
                <Grid templateColumns={"repeat(2, 1fr)"} gap={4} p={10}>
                    <GridItem colSpan={1}>
                        <Heading
                            className="dna-heading"
                            mb={6}
                            fontSize={"7xl"}
                            letterSpacing={4}
                            color={"green.500"}
                        >DNA</Heading>
                        <Box
                            w={"30%"}
                            h={"5px"}
                            bg={"green.300"}
                            my={"4"}
                            rounded={"lg"}
                        >

                        </Box>
                        <Text
                            className="dna-description"
                            fontSize={"xl"}
                            textAlign={"justify"}
                            color={"gray.700"}
                            fontWeight={"semibold"}
                        >Sự đa dạng di truyền học được góp phần từ một chuỗi xoắn nguyên bản mang tên DNA.
                            DNA quyết định mọi đặc điểm sinh học của sinh vật từ hình dáng bên ngoài đến các chức năng bên trong.
                            Sự đa dạng của DNA trong các loài sinh vật khác nhau là nền tảng cho sự đa dạng sinh học trên Trái Đất.
                            Ngày nay, việc bảo tồn và nghiên cứu DNA trở nên quan trọng hơn bao giờ hết để hiểu và bảo vệ sự sống trên hành tinh của chúng ta.
                        </Text>
                    </GridItem>
                    <GridItem colSpan={1}>
                        <Box
                            display={"flex"}
                            justifyContent={"center"}
                            alignItems={"center"}
                        >
                            <Box
                                w={"350px"}
                                h={"350px"}
                                shadow={"lg"}
                                rounded={"full"}
                                backdropBlur={10}
                                bg={"green.200"}
                            >
                                <img className="dna-img" src="/images/home/dna.svg" alt="" />
                            </Box>
                        </Box>
                    </GridItem>
                </Grid>
            </Box>
            {/* slide kingdoms */}
            <Box ref={container_3}
                position={"relative"}
                minH={"100vh"}
                display={"flex"}
                flexDirection={"column"}
                justifyContent={"center"}
                alignItems={"center"}
                bgGradient={"linear(to-r, blue.400, white)"}
            >
                <Heading
                    fontSize={"6xl"}
                    color={"white"}
                    textShadow="2px 2px 4px rgba(0,0,0,0.5)"
                    mb={10}
                >
                    Các giới sinh vật trên Trái Đất
                </Heading>

                {/* animal */}
                <Box
                    position={"absolute"}
                    className="blue"
                    w={"full"}
                    minH={"100vh"}
                    display={"flex"}
                    justifyContent={"center"}
                    alignItems={"center"}
                    overflow={"hidden"}
                >
                    {/* Video Background */}
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        style={{
                            position: "absolute",
                            top: "50%",
                            left: "50%",
                            minWidth: "100%",
                            minHeight: "100%",
                            width: "auto",
                            height: "auto",
                            transform: "translate(-50%, -50%)",
                            zIndex: 0,
                            objectFit: "cover",
                        }}
                    >
                        <source src="/videos/kingdoms/animal-video.mp4" type="video/mp4" />
                    </video>

                    <Box
                        position="absolute"
                        top={0}
                        left={0}
                        right={0}
                        bottom={0}
                        bgGradient={"linear(to-r, blackAlpha.700, blackAlpha.400)"}
                        zIndex={1}
                    />

                    <Grid
                        templateColumns={"repeat(2, 1fr)"}
                        position="relative"
                        zIndex={2}
                    >
                        <GridItem colSpan={1}
                            display={"flex"}
                            justifyContent={"center"}
                            alignItems={"center"}
                            px={10}

                        >
                            <Box
                                w={"300px"}
                                h={"600px"}
                                rounded={"full"}
                                left={300}
                                zIndex={-1}
                                bg={"whiteAlpha.500"}
                                position={"absolute"}
                                transform={"rotate(30deg)"}
                            ></Box>
                            <Box
                                w={"300px"}
                                h={"600px"}
                                left={150}
                                zIndex={-2}
                                rounded={"full"}
                                bg={"blackAlpha.400"}
                                position={"absolute"}
                                transform={"rotate(30deg)"}
                            ></Box>
                            <Box
                                w={"300px"}
                                h={"300px"}
                                display={"flex"}
                                justifyContent={"center"}
                                alignItems={"center"}
                                rounded={"full"}
                                shadow={"lg"}
                                overflow={"hidden"}
                                bg={"white"}
                                p={4}
                            >
                                <Image
                                    src="/images/home/kingdoms/animalia-logo.svg"
                                    alt="Animalia Logo"
                                    w={"full"}
                                    h={"full"}
                                    objectFit={"cover"}
                                >

                                </Image>
                            </Box>
                        </GridItem>
                        <GridItem colSpan={1} px={10} color={"white"}>
                            <Heading
                                fontSize={"7xl"}
                                textTransform={"uppercase"}
                                my={4}
                                textShadow="2px 2px 4px rgba(0,0,0,0.5)"
                            >Động vật</Heading>
                            <Text
                                fontSize={"xl"}
                                textAlign={"justify"}
                                textShadow="1px 1px 2px rgba(0,0,0,0.5)"
                            >
                                Vương quốc Động vật bao gồm một loạt các sinh vật đa dạng, từ những loài nhỏ bé như côn trùng đến những loài lớn như voi và cá voi.
                                Chúng có khả năng di chuyển, phản ứng với môi trường và thường có hệ thần kinh phát triển.
                                Động vật đóng vai trò quan trọng trong các hệ sinh thái, góp phần duy trì sự cân bằng sinh thái và đa dạng sinh học trên Trái Đất.
                            </Text>
                        </GridItem>
                    </Grid>
                </Box>

                {/* plant */}
                <Box
                    position={"absolute"}
                    className="orange"
                    w={"full"}
                    minH={"100vh"}
                    display={"flex"}
                    justifyContent={"center"}
                    alignItems={"center"}
                    overflow={"hidden"}
                >
                    {/* Video Background */}
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        style={{
                            position: "absolute",
                            top: "50%",
                            left: "50%",
                            minWidth: "100%",
                            minHeight: "100%",
                            width: "auto",
                            height: "auto",
                            transform: "translate(-50%, -50%)",
                            zIndex: 0,  // Đổi thành 0
                            objectFit: "cover",
                        }}
                    >
                        <source src="/videos/kingdoms/plant-video.mp4" type="video/mp4" />
                    </video>

                    {/* Overlay gradient (tùy chọn) */}
                    <Box
                        position="absolute"
                        top={0}
                        left={0}
                        right={0}
                        bottom={0}
                        bgGradient={"linear(to-r, blackAlpha.700, blackAlpha.400)"}
                        zIndex={1}
                    />
                    <Grid
                        templateColumns={"repeat(2, 1fr)"}
                        position="relative"
                        zIndex={2}
                    >
                        <GridItem colSpan={1}
                            display={"flex"}
                            justifyContent={"center"}
                            alignItems={"center"}
                            px={10}

                        >
                            <Box
                                w={"300px"}
                                h={"600px"}
                                rounded={"full"}
                                left={300}
                                zIndex={-1}
                                bg={"green.500"}
                                position={"absolute"}
                                transform={"rotate(30deg)"}
                            ></Box>
                            <Box
                                w={"300px"}
                                h={"600px"}
                                left={150}
                                zIndex={-2}
                                rounded={"full"}
                                bg={"greenyellow"}
                                position={"absolute"}
                                transform={"rotate(30deg)"}
                            ></Box>
                            <Box
                                w={"300px"}
                                h={"300px"}
                                display={"flex"}
                                justifyContent={"center"}
                                alignItems={"center"}
                                rounded={"full"}
                                shadow={"lg"}
                                overflow={"hidden"}
                                bg={"green.300"}
                                p={6}
                            >
                                <Image
                                    src="/images/home/kingdoms/plantia-logo.svg"
                                    alt="Plantia Logo"
                                    w={"full"}
                                    h={"full"}
                                    objectFit={"contain"}
                                >

                                </Image>
                            </Box>
                        </GridItem>
                        <GridItem colSpan={1} px={10} color={"white"}>
                            <Heading
                                fontSize={"7xl"}
                                textTransform={"uppercase"}
                                my={4}
                                textShadow="2px 2px 4px rgba(0,0,0,0.5)"
                            >Thực vật</Heading>
                            <Text
                                fontSize={"xl"}
                                textAlign={"justify"}
                                textShadow="1px 1px 2px rgba(0,0,0,0.5)"
                            >
                                Vương quốc Thực vật bao gồm các sinh vật quang hợp như cây cối, cỏ, và tảo.
                                Chúng có khả năng chuyển đổi ánh sáng mặt trời thành năng lượng thông qua quá trình quang hợp, đóng vai trò quan trọng trong việc cung cấp oxy và duy trì chu trình carbon trên Trái Đất.
                                Thực vật cũng là nguồn thức ăn chính cho nhiều loài động vật và con người, đồng thời góp phần tạo nên cảnh quan thiên nhiên đa dạng và phong phú.
                            </Text>
                        </GridItem>
                    </Grid>
                </Box>
                {/* fungi */}
                <Box
                    position={"absolute"}
                    className="green"
                    w={"full"}
                    minH={"100vh"}
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    overflow={"hidden"}
                >
                    {/* Video Background */}
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        style={{
                            position: "absolute",
                            top: "50%",
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                            minWidth: "100%",
                            minHeight: "100%",
                            with: "auto",
                            height: "auto",
                            zIndex: 0,
                            objectFit: "cover",
                        }}
                    >
                        <source src="/videos/kingdoms/mushroom-video.mp4" type="video/mp4" />
                    </video>

                    <Box
                        position="absolute"
                        top={0}
                        left={0}
                        right={0}
                        bottom={0}
                        bgGradient={"linear(to-r, blackAlpha.700, blackAlpha.400)"}
                        zIndex={1}
                    />
                    <Grid
                        templateColumns={"repeat(2, 1fr)"}
                        position="relative"
                        zIndex={2}
                    >
                        <GridItem
                            colSpan={1}
                            display={"flex"}
                            justifyContent={"center"}
                            alignItems={"center"}
                            px={10}
                        >
                            <Box
                                w="300px"
                                h="600px"
                                transform={"rotate(30deg)"}
                                rounded="full"
                                position="absolute"
                                zIndex={-1}
                                bg="orange.700"
                                left="300px"
                            ></Box>
                            <Box
                                w="300px"
                                h="600px"
                                transform={"rotate(30deg)"}
                                rounded="full"
                                position="absolute"
                                zIndex={-2}
                                bg="yellow.500"
                                left="150px"
                            ></Box>
                            <Box
                                w="300px"
                                h="300px"
                                display="flex"
                                justifyContent="center"
                                alignItems="center"
                                rounded="full"
                                shadow="lg"
                                overflow="hidden"
                                bg="orange.400"
                                p={6}
                            >
                                <Image
                                    src="/images/home/kingdoms/fungi-logo.svg"
                                    alt="Fungi Logo"
                                    w="full"
                                    h="full"
                                    objectFit={"contain"}
                                />
                            </Box>
                        </GridItem>
                        <GridItem
                            colSpan={1}
                            px={10}
                            color={"white"}
                        >
                            <Heading
                                fontSize="7xl"
                                textTransform="uppercase"
                                my="4"
                                textShadow="2px 2px 4px rgba(0,0,0,0.5)"
                            >
                                Nấm
                            </Heading>
                            <Text
                                fontSize="xl"
                                textAlign="justify"
                                textShadow="1px 1px 2px rgba(0,0,0,0.5)"
                            >
                                Vương quốc Nấm bao gồm các sinh vật như nấm men, nấm mốc và nấm sợi.
                                Chúng không thực hiện quá trình quang hợp mà hấp thụ chất dinh dưỡng từ môi trường xung quanh.
                                Nấm đóng vai trò quan trọng trong việc phân hủy vật chất hữu cơ, tái chế chất dinh dưỡng và duy trì sự cân bằng sinh thái.
                                Ngoài ra, nấm còn có giá trị kinh tế và y học, được sử dụng trong sản xuất thực phẩm,
                                dược phẩm và công nghiệp sinh học.
                            </Text>
                        </GridItem>
                    </Grid>
                </Box>
                {/* monera */}
                <Box
                    position={"absolute"}
                    className="red"
                    w={"full"}
                    minH={"100vh"}
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    overflow="hidden"
                >
                    {/* Video Background */}
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        style={{
                            position: "absolute",
                            top: "50%",
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                            minWidth: "100%",
                            minHeight: "100%",
                            width: "auto",
                            height: "auto",
                            zIndex: 0,
                            objectFit: "cover",
                        }}
                    >
                        <source src="/videos/kingdoms/monera-video.mp4" type="video/mp4" />
                    </video>

                    <Box
                        position="absolute"
                        top={0}
                        left={0}
                        right={0}
                        bottom={0}
                        bgGradient={"linear(to-r, blackAlpha.700, blackAlpha.400)"}
                        zIndex={1}
                    />

                    <Grid
                        templateColumns="repeat(2, 1fr)"
                        position="relative"
                        zIndex={2}
                    >
                        <GridItem
                            colSpan={1}
                            display="flex"
                            justifyContent="center"
                            alignItems="center"
                            px={10}
                        >
                            <Box
                                w="300px"
                                h="600px"
                                transform="rotate(30deg)"
                                rounded="full"
                                position="absolute"
                                zIndex={-1}
                                bg="blue.700"
                                left="300px"
                            ></Box>
                            <Box
                                w="300px"
                                h="600px"
                                transform="rotate(30deg)"
                                rounded="full"
                                position="absolute"
                                zIndex={-2}
                                bg="whiteAlpha.500"
                                left="150px"
                            ></Box>
                            <Box
                                w="300px"
                                h="300px"
                                rounded="full"
                                display="flex"
                                justifyContent="center"
                                alignItems="center"
                                shadow="lg"
                                overflow="hidden"
                                bg="blue.400"
                                p={6}
                            >
                                <Image
                                    src="/images/home/kingdoms/monera-logo.svg"
                                    alt="Monera Logo"
                                    w="full"
                                    h="full"
                                    objectFit="contain"
                                />
                            </Box>
                        </GridItem>
                        <GridItem
                            colSpan={1}
                            px={10}
                            color="white"
                        >
                            <Heading
                                fontSize="7xl"
                                textTransform="uppercase"
                                my={4}
                                textShadow="2px 2px 4px rgba(0,0,0,0.5)"
                            >
                                Nguyên sinh
                            </Heading>
                            <Text
                                fontSize="xl"
                                textAlign="justify"
                                textShadow="1px 1px 2px rgba(0,0,0,0.5)"
                            >
                                Vương quốc Nguyên sinh bao gồm các sinh vật đơn bào như vi khuẩn và tảo đơn bào.
                                Chúng là những sinh vật đơn giản nhất về cấu trúc và chức năng, nhưng đóng vai trò quan trọng trong các hệ sinh thái.
                                Nguyên sinh vật tham gia vào quá trình phân hủy chất hữu cơ, chu trình dinh dưỡng và cung cấp nguồn thức ăn cho nhiều loài sinh vật khác.
                                Ngoài ra, chúng còn có ứng dụng trong công nghiệp và y học, như sản xuất thuốc kháng sinh và xử lý nước thải.
                            </Text>
                        </GridItem>
                    </Grid>
                </Box>
                {/* protista */}
                <Box
                    position={"absolute"}
                    className="yellow"
                    w={"full"}
                    minH={"100vh"}
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    overflow="hidden"
                >
                    {/* Video Background */}
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        style={{
                            position: "absolute",
                            top: "50%",
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                            minWidth: "100%",
                            minHeight: "100%",
                            width: "auto",
                            height: "auto",
                            zIndex: 0,
                            objectFit: "cover",
                        }}
                    >
                        <source src="/videos/kingdoms/protista-video.mp4" type="video/mp4" />
                    </video>

                    <Box
                        position="absolute"
                        top={0}
                        left={0}
                        right={0}
                        bottom={0}
                        bgGradient={"linear(to-r, blackAlpha.700, blackAlpha.400)"}
                        zIndex={1}
                    />
                    <Grid
                        templateColumns="repeat(2, 1fr)"
                        position="relative"
                        zIndex={2}
                    >
                        <GridItem
                            colSpan={1}
                            display="flex"
                            justifyContent="center"
                            alignItems="center"
                            px={10}
                        >
                            <Box
                                w="300px"
                                h="600px"
                                transform="rotate(30deg)"
                                rounded="full"
                                position="absolute"
                                zIndex={-1}
                                bg="blackAlpha.700"
                                left="300px"
                            ></Box>
                            <Box
                                w="300px"
                                h="600px"
                                transform="rotate(30deg)"
                                rounded="full"
                                position="absolute"
                                zIndex={-2}
                                bg="whiteAlpha.500"
                                left="150px"
                            ></Box>
                            <Box
                                w="300px"
                                h="300px"
                                rounded="full"
                                display="flex"
                                justifyContent="center"
                                alignItems="center"
                                shadow="lg"
                                overflow="hidden"
                                bg="purple.400"
                                p={6}
                            >
                                <Image
                                    src="/images/home/kingdoms/protista-logo.svg"
                                    alt="Protista Logo"
                                    w="full"
                                    h="full"
                                    objectFit="contain"
                                />
                            </Box>
                        </GridItem>
                        <GridItem
                            colSpan={1}
                            px={10}
                            color="white"
                        >
                            <Heading
                                fontSize="7xl"
                                textTransform="uppercase"
                                my={4}
                                textShadow="2px 2px 4px rgba(0,0,0,0.5)"
                            >
                                Khởi sinh
                            </Heading>
                            <Text
                                fontSize="xl"
                                textAlign="justify"
                                textShadow="1px 1px 2px rgba(0,0,0,0.5)"
                            >
                                Vương quốc Khởi sinh bao gồm các sinh vật đơn bào và đa bào đơn giản như tảo và động vật nguyên sinh.
                                Chúng thường sống trong môi trường nước và có vai trò quan trọng trong chuỗi thức ăn và các hệ sinh thái nước.
                                Protista có khả năng di chuyển và phản ứng với môi trường xung quanh, đồng thời tham gia vào quá trình phân hủy chất hữu cơ và chu trình dinh dưỡng.
                            </Text>
                        </GridItem>
                    </Grid>
                </Box>
            </Box>

        </Box>
    )
}

export default Home;