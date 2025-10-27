import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home/Home";
import Plants from "../Pages/Plants/Plants";
import MyProfile from "../Pages/MyProfile/MyProfile";
import NotFoundPages from "../Pages/NotFoundPages/NotFoundPages";
import HomeLayout from "../Layout/HomeLayout";

const router = createBrowserRouter([
    {
        path: "/",
        Component: HomeLayout,
        children: [
            {
                index: true,
                Component: Home,
            },
            {
                path: "plants",
                Component: Plants,
            },
            {
                path: "myProfile",
                Component: MyProfile
            },
            {
                path: "/*",
               Component: NotFoundPages
            },
        ]
    }
])

export default router;