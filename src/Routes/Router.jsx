import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home/Home";
import Plants from "../Pages/Plants/Plants";
import MyProfile from "../Pages/MyProfile/MyProfile";
import NotFoundPages from "../Pages/NotFoundPages/NotFoundPages";
import HomeLayout from "../Layout/HomeLayout";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Register";
import PlantDetails from "../Components/PlantDetails/PlantDetails";
import PrivateRoute from "../Provider/PrivateRoute/PrivateRoute";
import UpdateProfile from "../Pages/UpdateProfile/UpdateProfile";
import ForgotPassword from "../Components/ForgotPassword/ForgotPassword";
import Support from "../Pages/Support/Support";
import AboutUs from "../Pages/AboutUs/AboutUs";
import ContactUs from "../Pages/ContactUs/ContactUs";
import { Component } from "lucide-react";

const router = createBrowserRouter([
    {
        path: "/",
        Component: HomeLayout,
        children: [
            {
                index: true,
                Component: Home,
                loader: ()=> fetch("/plants.json"),
            },
            {
                path: "/plants",
                Component: Plants,
                loader: ()=> fetch("/plants.json"),
            },
            {
                path: "/plantDetails/:id",
                element: 
                // <PrivateRoute>
                    <PlantDetails/>,
                // </PrivateRoute>,
                loader: ()=> fetch("/plants.json"),
                
            },
            {
                path: "/myProfile",
                element : <PrivateRoute>
                    <MyProfile></MyProfile>
                </PrivateRoute>
            },
            {
                path: "/support",
                
                Component: Support
            },
            {
                path: "/aboutUs",
                Component: AboutUs
            },
            {
                path: "/contact",
                Component: ContactUs
            },
            {
                path: "/updateProfile",
                Component: UpdateProfile,
                
               
            },
            {
                path: "/login",
                Component: Login
            },
            {
                path: "/register",
                Component: Register
            },
            {
                path: "/forgotPassword",
                Component: ForgotPassword
            },
            {
                path: "/*",
               Component: NotFoundPages
            },
        ]
    }
])

export default router;