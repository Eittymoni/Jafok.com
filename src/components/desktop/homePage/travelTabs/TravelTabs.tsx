"use client";
import React, { useState } from 'react';
import { FaPassport, FaPlane } from 'react-icons/fa';
import { MdHealthAndSafety, MdOutlineNordicWalking } from 'react-icons/md';
import { RiHotelBedFill } from 'react-icons/ri';

const tabs = [
    { label: "Flight", icon: <FaPlane className="h-5 w-5 text-primary" /> },
    { label: "Hotel", icon: <RiHotelBedFill className="h-5 w-5 text-primary" /> },
    { label: "Visa", icon: <FaPassport className="h-5 w-5 text-primary" /> },
    { label: "Insurance", icon: <MdHealthAndSafety className="h-5 w-5 text-primary" /> },
    { label: "Tour & Activity", icon: <MdOutlineNordicWalking className="h-5 w-5 text-primary" /> },
];

const TravelTabs: React.FC = () => {
    const [activeTab, setActiveTab] = useState<string | null>(null);
    return (
        <div className='-mt-12 container mx-auto'>
            <div className="bg-secondary py-5 md:w-3xl w-2xl  mx-auto rounded-tr-[45px] rounded-tl-[45px] p-2 flex  justify-around items-center gap-2 md:gap-5 shadow-lg">
                {tabs.map((tab) => {
                    const isActive = activeTab === tab.label;
                    return (
                        <button
                            key={tab.label}
                            onClick={() => setActiveTab(tab.label)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-md text-base transition-all cursor-pointer duration-300
                            ${isActive ? "bg-primary text-white shadow-md z-10" : "text-white hover:text-white/90"}`}
                        >
                            {React.cloneElement(tab.icon, {
                                className: `${tab.icon.props.className} ${isActive ? "text-white" : "text-primary"}`
                            })}
                            <span>{tab.label}</span>
                        </button>
                    );
                })}

            </div>
        </div>
    );
}

export default TravelTabs;
