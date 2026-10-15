import { Outlet, ScrollRestoration } from "react-router-dom";
import { Box, useColorMode } from "@chakra-ui/react";
import Header from "../component/Header.jsx";
import Footer from "../component/Footer.jsx";
import CustomCursor from "../component/CustomCursor.jsx";

const MainLayout = () => {
    const { colorMode } = useColorMode();
    const isDark = colorMode === "dark";

    return (
        <Box 
            minH="100vh" 
            bg={isDark ? "gray.900" : "white"} 
            color={isDark ? "whiteAlpha.900" : "gray.800"}
            transition="background-color 0.4s ease, color 0.2s ease"
        >
            <ScrollRestoration />
            <CustomCursor />
            <Header />
            <Outlet />
            <Footer />
        </Box>
    )
};

export default MainLayout;