import { Outlet, ScrollRestoration } from "react-router-dom";
import { Box } from "@chakra-ui/react";
import Header from "../component/Header.jsx";
import Footer from "../component/Footer.jsx";
import CustomCursor from "../component/CustomCursor.jsx";

const MainLayout = () => {
    return (
        <Box>
            <ScrollRestoration />
            <CustomCursor />
            <Header />
            <Outlet />
            <Footer />
        </Box>
    )
};

export default MainLayout;