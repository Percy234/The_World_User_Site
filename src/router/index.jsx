import {
    createBrowserRouter,
} from "react-router-dom";

//layouts
import MainLayout from "../layouts/MainLayout.jsx";

//pages
import Home from "../pages/Home.jsx";
import Explore from "../pages/Explore.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                path: "",
                element: <Home />
            },
            {
                path: "explore",
                element: <Explore />
            }
        ]
    }
]);

export default router;