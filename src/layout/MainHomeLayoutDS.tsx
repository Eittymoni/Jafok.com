'use client'
import DesktopHome from '@/components/desktop/homePage/DesktopHome';
import MenuSidebar from '@/shared/desktop/navbar/menuSidebar/MenuSidebar';
import Navbar from '@/shared/desktop/navbar/Navbar';
import React, { useState } from 'react';

const MainHomeLayoutDS = () => {
    const [collapsed, setCollapsed] = useState(true);
    const toggleCollapsed = () => {
        setCollapsed(!collapsed);
    };

    return (
        // <div className="min-h-screen flex flex-col">
        //     <Navbar
        //         collapsed={collapsed}
        //         toggleCollapsed={toggleCollapsed}
        //     />

        //     <div className="flex flex-1">
        //         <div className="flex-1 bg-slate-100">
        //             <DesktopHome />
        //         </div>

        //         <div className="shrink-0 sticky top-[72px] h-[calc(100vh-72px)]">
        //             <MenuSidebar collapsed={collapsed} />
        //         </div>
        //     </div>
        // </div>
        <div className="h-screen flex flex-col">
            <Navbar
                isHome={true}
                toggleCollapsed={toggleCollapsed}
            />
            <div className="flex flex-1 overflow-hidden">
                <div className="flex-1 bg-white overflow-y-auto main-home-scrollbar">
                    <div className="h-full">
                        <DesktopHome />
                    </div>
                </div>

                <div className="shrink-0">
                    <MenuSidebar collapsed={collapsed} />
                </div>
            </div>
        </div>
    );
};

export default MainHomeLayoutDS;