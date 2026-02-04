import { Outlet } from "react-router-dom";
import { Box } from "@chakra-ui/react";
import Header from "../component/Header.jsx";
import Footer from "../component/Footer.jsx";

const MainLayout = () => {
    return (
        <Box>
            <Header />
            <Outlet />
            <Footer />
        </Box>
    )
};

export default MainLayout;