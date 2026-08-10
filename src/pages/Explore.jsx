import { useState } from 'react';
import {
    Box,
    Flex
} from "@chakra-ui/react";
import ExploreSidebar from '../component/ExploreSidebar';

function Explore() {
    const [selectedItem, setSelectedItem] = useState(null);

    const handleSelectItem = (item, level) => {
        setSelectedItem(item);
    };

    return (
        <Box bg="gray.50" minH="calc(100vh - 85px)" pt="85px" position="relative">
            <Flex align="stretch">
                {/* Left Sidebar Column - Sticky & stops cleanly above Footer */}
                <Box
                    w={{ base: "100%", md: "260px", lg: "280px" }}
                    flexShrink={0}
                    position="sticky"
                    top="85px"
                    maxH="calc(100vh - 85px)"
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
            </Flex>
        </Box>
    );
}

export default Explore;
