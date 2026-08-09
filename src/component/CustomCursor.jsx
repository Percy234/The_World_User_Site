import { Box } from "@chakra-ui/react";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const particlesRef = useRef([]);

    useEffect(() => {
        const cursor = cursorRef.current;
        if (!cursor) return;

        // GSAP quickTo for buttery smooth 60fps cursor movement
        const xTo = gsap.quickTo(cursor, "x", { duration: 0.15, ease: "power3.out" });
        const yTo = gsap.quickTo(cursor, "y", { duration: 0.15, ease: "power3.out" });

        let isHovered = false;

        const triggerDisintegrate = () => {
            if (isHovered) return;
            isHovered = true;

            // 1. Expand and completely dissolve main ring
            gsap.to(cursor, {
                scale: 2.2,
                opacity: 0,
                borderStyle: "dashed",
                rotate: 180,
                duration: 0.25,
                ease: "power2.out",
            });

            // 2. Burst 8 particles outward in 360 degrees and fade out completely
            particlesRef.current.forEach((particle, i) => {
                if (!particle) return;
                const angle = (i / 8) * Math.PI * 2;
                const distance = 32 + Math.random() * 12;
                const pX = Math.cos(angle) * distance;
                const pY = Math.sin(angle) * distance;

                gsap.to(particle, {
                    x: pX,
                    y: pY,
                    scale: 1.5,
                    opacity: 1,
                    duration: 0.2,
                    ease: "power2.out",
                });
                gsap.to(particle, {
                    scale: 0,
                    opacity: 0,
                    delay: 0.15,
                    duration: 0.25,
                    ease: "power2.in",
                });
            });
        };

        const triggerReform = () => {
            if (!isHovered) return;
            isHovered = false;

            // Reform main ring back to crisp solid circle
            gsap.to(cursor, {
                scale: 1,
                opacity: 0.85,
                borderStyle: "solid",
                rotate: 0,
                duration: 0.25,
                ease: "power2.out",
            });

            // Collapse particles back to center
            particlesRef.current.forEach((particle) => {
                if (!particle) return;
                gsap.to(particle, {
                    x: 0,
                    y: 0,
                    scale: 0,
                    opacity: 0,
                    duration: 0.2,
                    ease: "power2.in",
                });
            });
        };

        const handleMouseMove = (e) => {
            // Offset by half of cursor width (36px / 2 = 18px)
            xTo(e.clientX - 18);
            yTo(e.clientY - 18);

            // Check if hovering over any truly clickable element
            const target = e.target;
            if (!target) return;

            const isClickable = Boolean(
                target.closest("button, a, input, select, textarea, [role='button']") ||
                window.getComputedStyle(target).cursor === "pointer"
            );

            if (isClickable) {
                triggerDisintegrate();
            } else {
                triggerReform();
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    const particleAngles = Array.from({ length: 8 });

    return (
        <Box
            ref={cursorRef}
            position="fixed"
            top={0}
            left={0}
            w="36px"
            h="36px"
            borderRadius="full"
            border="2.5px solid #27cf64"
            boxShadow="0 0 14px rgba(39, 207, 100, 0.6)"
            pointerEvents="none"
            zIndex={99999}
            opacity={0.85}
            display={{ base: "none", md: "block" }}
            style={{ willChange: "transform" }}
        >
            {/* 8 Radial Disintegration Particles */}
            {particleAngles.map((_, index) => (
                <Box
                    key={index}
                    ref={(el) => (particlesRef.current[index] = el)}
                    position="absolute"
                    top="50%"
                    left="50%"
                    w="5px"
                    h="5px"
                    bg="#27cf64"
                    borderRadius="full"
                    boxShadow="0 0 8px #27cf64"
                    transform="translate(-50%, -50%) scale(0)"
                    opacity={0}
                />
            ))}
        </Box>
    );
};

export default CustomCursor;
