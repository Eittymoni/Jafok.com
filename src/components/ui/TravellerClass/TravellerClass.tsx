'use client'
import { useState } from "react";
import { FaUserFriends, FaChevronDown } from "react-icons/fa";
import { IoIosArrowDropdown } from "react-icons/io";

const travelClasses = ["Economy", "Business", "First Class"];

const TravellerClass = () => {
    const [travelers, setTravelers] = useState(2);
    const [selectedClass, setSelectedClass] = useState("Economy");
    const [open, setOpen] = useState(false);

    return (
        <div className="w-full p-4 border border-gray-300 rounded-lg bg-white relative">
            <span className="absolute -top-2 left-2 px-1 text-[10px] font-semibold uppercase text-primary bg-white z-30">
                Traveller & Class
            </span>
            <div className="flex items-center justify-between mt-1 cursor-pointer relative" onClick={() => setOpen(!open)}>
                <div className="flex items-center gap-2">
                    <FaUserFriends className="text-gray-500" />
                    <span className="font-medium">{travelers}</span>
                    <span className="text-gray-500">• {selectedClass}</span>
                </div>
                <IoIosArrowDropdown className={`text-gray-300 text-2xl transition-transform ${open ? "rotate-180" : ""}`} />
                {open && (
                    <div className="absolute top-full left-0 mt-2 w-full bg-white border rounded-md shadow-lg z-10">
                        {travelClasses.map((cls) => (
                            <div
                                key={cls}
                                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                onClick={() => {
                                    setSelectedClass(cls);
                                    setOpen(false);
                                }}
                            >
                                {cls}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default TravellerClass;
