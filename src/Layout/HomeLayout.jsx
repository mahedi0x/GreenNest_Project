import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Components/Navbar/Navbar';
import Footer from '../Pages/Footer/Footer';


const HomeLayout = () => {
    return (
        <div className='flex flex-col min-h-screen '>
        <Navbar></Navbar>
        <div className="flex-1">
        <Outlet></Outlet>
        </div>
        <Footer></Footer>
        </div>
    );
};

export default HomeLayout;