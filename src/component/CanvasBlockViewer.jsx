import { Box, Flex, Image, Text } from "@chakra-ui/react";

const getTextProps = (el, isMobile) => {
    const isHeading = el.type === "heading";
    const baseSize = el.fontSize || (isHeading ? 36 : 16);
    const fontSize = isMobile ? Math.min(baseSize, isHeading ? 28 : 18) : baseSize;

    return {
        p: 1,
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
        fontSize: `${fontSize}px`,
        color: el.color || "#0f172a",
        fontWeight: el.fontWeight || (isHeading ? "800" : "400"),
        fontStyle: el.fontStyle || "normal",
        textAlign: el.textAlign || "left",
        lineHeight: isHeading ? "1.2" : "1.6"
    };
};

export default function CanvasBlockViewer({ block, getImageUrl }) {
    const blockBg = block.bg_color || "#FFFFFF";
    const elements = Array.isArray(block.elements) ? block.elements : [];
    const sortedElements = [...elements].sort(
        (a, b) => (a.y ?? 0) - (b.y ?? 0) || (a.x ?? 0) - (b.x ?? 0)
    );

    const resolveSrc = (url) => {
        if (!url) return null;
        return getImageUrl ? getImageUrl(url) : url;
    };

    return (
        <Box bg={blockBg} w="100%">
            <Box
                display={{ base: "none", md: "block" }}
                h={block.height ? `${block.height}px` : undefined}
                minH={block.height ? undefined : "calc(100vh - 76px)"}
                w="100%"
                position="relative"
                overflow="hidden"
            >
                {elements.map((el, idx) => {
                    const isTextType = el.type === "heading" || el.type === "text";
                    const imgSrc = !isTextType ? resolveSrc(el.url) : null;

                    if (!isTextType && !imgSrc) return null;

                    return (
                        <Box
                            key={el.id || idx}
                            position="absolute"
                            left={`${el.x ?? 0}%`}
                            top={`${el.y ?? 0}%`}
                            width={`${el.width ?? 30}%`}
                            height={el.type === "image" ? `${el.height ?? 30}%` : "auto"}
                        >
                            {isTextType ? (
                                <Text {...getTextProps(el, false)}>
                                    {el.content}
                                </Text>
                            ) : (
                                <Image
                                    src={imgSrc}
                                    alt={el.fileName || ""}
                                    w="100%"
                                    h="100%"
                                    objectFit={el.objectFit || "cover"}
                                    borderRadius={`${el.borderRadius || 0}px`}
                                />
                            )}
                        </Box>
                    );
                })}
            </Box>

            <Flex
                display={{ base: "flex", md: "none" }}
                minH="calc(100vh - 76px)"
                w="100%"
                direction="column"
                justify="center"
                gap={5}
                px={5}
                py={8}
            >
                {sortedElements.map((el, idx) => {
                    const isTextType = el.type === "heading" || el.type === "text";
                    const imgSrc = !isTextType ? resolveSrc(el.url) : null;

                    if (!isTextType && !imgSrc) return null;

                    return (
                        <Box key={el.id || idx} w="100%">
                            {isTextType ? (
                                <Text {...getTextProps(el, true)}>
                                    {el.content}
                                </Text>
                            ) : (
                                <Image
                                    src={imgSrc}
                                    alt={el.fileName || ""}
                                    w="100%"
                                    maxH="340px"
                                    objectFit={el.objectFit || "cover"}
                                    borderRadius={`${el.borderRadius || 0}px`}
                                />
                            )}
                        </Box>
                    );
                })}
            </Flex>
        </Box>
    );
}
