import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';

const MainLayout = () => {

    //! State to manage sidebar visibility on smaller screens | | bg-[#cdcae9]
    const [showSidebar, setShowSidebar] = useState(false);

    return (
        <div className='w-full min-h-screen'>
            <Header showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
            <Sidebar showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
            <div className='ml-0 lg:ml-[260px] pt-[95px] transition-all duration-300'>
                <Outlet />
            </div>
        </div>
    );
};

export default MainLayout;