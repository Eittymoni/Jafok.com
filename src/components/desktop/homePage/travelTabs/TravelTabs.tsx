"use client";
import React, { useState } from 'react';
import { FaPassport, FaPlane } from 'react-icons/fa';
import { MdHealthAndSafety, MdOutlineNordicWalking } from 'react-icons/md';
import { RiHotelBedFill } from 'react-icons/ri';
import FlightTab from '../FlightTab/FlightTab';
import HotelTab from '../hotelTab/HotelTab';

const tabs = [
    {
        label: "Flight",
        icon: <FaPlane className="h-5 w-5 text-primary" />,
        children: <FlightTab />
    },
    {
        label: "Hotel",
        icon: <RiHotelBedFill className="h-5 w-5 text-primary" />,
        children: <HotelTab />
    },
    {
        label: "Visa",
        icon: <FaPassport className="h-5 w-5 text-primary" />,
        children: <p className="p-4">Hello from Visa tab</p>
    },
    {
        label: "Insurance",
        icon: <MdHealthAndSafety className="h-5 w-5 text-primary" />,
        children: <p className="p-4">Hello from Insurance tab</p>
    },
    {
        label: "Tour & Activity",
        icon: <MdOutlineNordicWalking className="h-5 w-5 text-primary" />,
        children: <p className="p-4">Hello from Tour & Activity tab</p>
    },
];

const TravelTabs: React.FC = () => {
    const [activeTab, setActiveTab] = useState<string>('Flight');

    const activeTabContent = tabs.find(tab => tab.label === activeTab)?.children;

    return (
        <div className='-mt-12 container mx-auto z-10 relative'>
            {/* Tabs */}
            <div className="bg-secondary p-6 md:w-5xl w-2xl mx-auto rounded-t-3xl flex justify-around items-center gap-2 md:gap-5">
                {tabs.map((tab) => {
                    const isActive = activeTab === tab.label;
                    return (
                        <button
                            key={tab.label}
                            onClick={() => setActiveTab(tab.label)}
                            className={`flex items-center gap-2 w-full justify-center py-2 rounded-md text-base transition-all cursor-pointer duration-300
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

            {/* Active Tab Content */}
            <div className="bg-primary pt-6 rounded-b-3xl md:w-5xl w-2xl mx-auto">
                {activeTabContent}
            </div>
        </div>
    );
}

export default TravelTabs;
