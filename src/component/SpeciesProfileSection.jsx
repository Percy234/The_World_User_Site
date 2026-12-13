import { Box, Flex, Grid, GridItem, HStack, Text } from "@chakra-ui/react";

const CONSERVATION_STATUS_MAP = {
    LC: { label: "Ít quan tâm", color: "#16A34A" },
    NT: { label: "Sắp bị đe dọa", color: "#84CC16" },
    VU: { label: "Sắp nguy cấp", color: "#EAB308" },
    EN: { label: "Nguy cấp", color: "#F97316" },
    CR: { label: "Cực kỳ nguy cấp", color: "#DC2626" },
    EW: { label: "Tuyệt chủng ngoài tự nhiên", color: "#7C3AED" },
    EX: { label: "Tuyệt chủng", color: "#111827" },
    DD: { label: "Thiếu dữ liệu", color: "#64748B" }
};

export default function SpeciesProfileSection({ item }) {
    if (!item) return null;

    const statusInfo = CONSERVATION_STATUS_MAP[item.conservation_status];
    const otherNames = Array.isArray(item.other_names) ? item.other_names.filter(Boolean) : [];
    const habitat = Array.isArray(item.habitat) ? item.habitat.filter(Boolean) : [];
    const distribution = Array.isArray(item.distribution) ? item.distribution.filter(Boolean) : [];
    const traits = Array.isArray(item.traits)
        ? item.traits.filter((t) => t?.label?.trim() && t?.value?.trim())
        : [];

    const metrics = [
        item.average_size?.value
            ? {
                  label: "Kích thước",
                  value: `${item.average_size.value} ${item.average_size.unit || ""}`.trim()
              }
            : null,
        item.average_weight?.value
            ? {
                  label: "Cân nặng",
                  value: `${item.average_weight.value} ${item.average_weight.unit || ""}`.trim()
              }
            : null,
        item.lifespan?.value
            ? {
                  label: "Tuổi thọ",
                  value: `${item.lifespan.value} ${item.lifespan.unit || ""}`.trim()
              }
            : null,
        ...traits.map((t) => ({
            label: t.label.trim(),
            value: `${t.value.trim()} ${t.unit ? t.unit.trim() : ""}`.trim()
        }))
    ].filter(Boolean);

    const hasAnyProfileData =
        Boolean(statusInfo) ||
        otherNames.length > 0 ||
        metrics.length > 0 ||
        habitat.length > 0 ||
        distribution.length > 0;

    if (!hasAnyProfileData) return null;

    return (
        <Box
            w="100%"
            bg="#0b1120"
            color="white"
            px={{ base: 4, sm: 8, md: 12 }}
            py={{ base: 5, md: 7 }}
            borderTop="1px solid rgba(255, 255, 255, 0.08)"
            borderBottom="1px solid rgba(255, 255, 255, 0.08)"
        >
            <Box w="100%" maxW="1280px" mx="auto">
                {(statusInfo || otherNames.length > 0) && (
                    <Flex
                        align={{ base: "flex-start", md: "center" }}
                        justify="space-between"
                        direction={{ base: "column", md: "row" }}
                        gap={3}
                        mb={metrics.length > 0 || habitat.length > 0 || distribution.length > 0 ? 5 : 0}
                    >
                        {statusInfo && (
                            <HStack spacing={2.5} flexWrap="wrap">
                                <Text
                                    fontSize="xs"
                                    fontWeight="bold"
                                    textTransform="uppercase"
                                    letterSpacing="wider"
                                    color="#94a3b8"
                                >
                                    Bảo tồn IUCN
                                </Text>
                                <Flex
                                    align="center"
                                    gap={1.5}
                                    px={3}
                                    py={1}
                                    borderRadius="md"
                                    bg={statusInfo.color}
                                    color="white"
                                    fontSize={{ base: "xs", md: "sm" }}
                                    fontWeight="800"
                                >
                                    <Text>{item.conservation_status}</Text>
                                    <Text opacity={0.9}>• {statusInfo.label}</Text>
                                </Flex>
                            </HStack>
                        )}

                        {otherNames.length > 0 && (
                            <Flex align="center" flexWrap="wrap" gap={2}>
                                <Text fontSize="xs" color="#94a3b8" fontWeight="semibold">
                                    Tên gọi khác:
                                </Text>
                                {otherNames.map((name, idx) => (
                                    <Box
                                        key={`${name}-${idx}`}
                                        px={2.5}
                                        py={0.5}
                                        borderRadius="md"
                                        bg="rgba(255, 255, 255, 0.08)"
                                        border="1px solid rgba(255, 255, 255, 0.14)"
                                        fontSize="xs"
                                        fontWeight="600"
                                    >
                                        {name}
                                    </Box>
                                ))}
                            </Flex>
                        )}
                    </Flex>
                )}

                {metrics.length > 0 && (
                    <Grid
                        templateColumns={{ base: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(4, 1fr)" }}
                        gap={{ base: 3, md: 4 }}
                        mb={habitat.length > 0 || distribution.length > 0 ? 5 : 0}
                    >
                        {metrics.map((metric, idx) => (
                            <GridItem
                                key={`${metric.label}-${idx}`}
                                bg="rgba(255, 255, 255, 0.04)"
                                border="1px solid rgba(255, 255, 255, 0.1)"
                                borderRadius="lg"
                                px={4}
                                py={3}
                            >
                                <Text
                                    fontSize="11px"
                                    fontWeight="bold"
                                    textTransform="uppercase"
                                    letterSpacing="wider"
                                    color="#94a3b8"
                                >
                                    {metric.label}
                                </Text>
                                <Text fontSize={{ base: "sm", md: "md" }} fontWeight="700" color="white" mt={1}>
                                    {metric.value}
                                </Text>
                            </GridItem>
                        ))}
                    </Grid>
                )}

                {(habitat.length > 0 || distribution.length > 0) && (
                    <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={5}>
                        {habitat.length > 0 && (
                            <Box>
                                <Text
                                    fontSize="11px"
                                    fontWeight="bold"
                                    textTransform="uppercase"
                                    letterSpacing="wider"
                                    color="#94a3b8"
                                    mb={2}
                                >
                                    Môi trường sống
                                </Text>
                                <Flex flexWrap="wrap" gap={2}>
                                    {habitat.map((h, idx) => (
                                        <Box
                                            key={`${h}-${idx}`}
                                            px={3}
                                            py={1}
                                            borderRadius="md"
                                            bg="rgba(56, 161, 105, 0.2)"
                                            border="1px solid rgba(56, 161, 105, 0.5)"
                                            color="#86efac"
                                            fontSize="xs"
                                            fontWeight="600"
                                        >
                                            {h}
                                        </Box>
                                    ))}
                                </Flex>
                            </Box>
                        )}

                        {distribution.length > 0 && (
                            <Box>
                                <Text
                                    fontSize="11px"
                                    fontWeight="bold"
                                    textTransform="uppercase"
                                    letterSpacing="wider"
                                    color="#94a3b8"
                                    mb={2}
                                >
                                    Phân bố địa lý
                                </Text>
                                <Flex flexWrap="wrap" gap={2}>
                                    {distribution.map((d, idx) => (
                                        <Box
                                            key={`${d}-${idx}`}
                                            px={3}
                                            py={1}
                                            borderRadius="md"
                                            bg="rgba(200, 170, 110, 0.16)"
                                            border="1px solid rgba(200, 170, 110, 0.45)"
                                            color="#fde68a"
                                            fontSize="xs"
                                            fontWeight="600"
                                        >
                                            {d}
                                        </Box>
                                    ))}
                                </Flex>
                            </Box>
                        )}
                    </Grid>
                )}
            </Box>
        </Box>
    );
}
