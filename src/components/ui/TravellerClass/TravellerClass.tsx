'use client'
import { useState } from "react";
import { FaUserFriends } from "react-icons/fa";
import { FaChildDress } from "react-icons/fa6";
import { IoIosArrowDropdown, IoIosMan } from "react-icons/io";
import { MdChildCare } from "react-icons/md";

const travelClasses = ["Economy", "Premium Economy", "Business", "First Class"];

const TravellerClass = () => {
    const [travelers, setTravelers] = useState(2);
    const [selectedClass, setSelectedClass] = useState("Economy");
    const [open, setOpen] = useState(false);

    return (
        <div
            onClick={() => setOpen(!open)}
            className="w-full p-4 border cursor-pointer border-gray-300 rounded-lg bg-white relative"
        >
            <span className="absolute -top-2 left-2 px-1 text-[10px] font-semibold uppercase text-primary bg-white z-30">
                Traveller & Class
            </span>
            <div className="flex items-center justify-between mt-1 cursor-pointer">
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2">
                        <FaUserFriends className="text-gray-500" />
                        <span className="font-medium">{travelers}</span>
                    </div>
                    <span className="text-gray-500 line-clamp-1">• {selectedClass}</span>
                </div>
                <div>
                    <IoIosArrowDropdown className={`text-gray-300 text-2xl transition-transform ${open ? "rotate-180" : ""}`} />
                </div>
                {open && (
                    <div className="absolute top-full right-0 min-w-80 p-2 bg-white border border-gray-300 rounded-md shadow-lg z-10">
                        <div className="grid grid-cols-2">
                            <div className="col-span-1 space-y-2">
                                <div className="flex items-center justify-between pr-4">
                                    <div className="flex items-center gap-x-1.5">
                                        <IoIosMan className="text-primary" />
                                        <span className="text-xs">Adults</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs">{travelers}</span>
                                        <button
                                            onClick={() => setTravelers(prev => Math.max(prev - 1, 0))}
                                            className="cursor-pointer"
                                        >
                                            -
                                        </button>
                                        <button
                                            onClick={() => setTravelers(prev => prev + 1)}
                                            className="cursor-pointer border-l pl-1.5 border-l-primary"
                                        >
                                            +
                                        </button>
                                    </div>

                                </div>
                                <div className="flex items-center gap-x-1.5">
                                    <FaChildDress className="text-primary" />
                                    <span className="text-xs">Children</span>
                                </div>
                                <div className="flex items-center gap-x-1.5">
                                    <MdChildCare className="text-primary" />
                                    <span className="text-xs">Infant</span>
                                </div>
                            </div>
                            <div className="col-span-1 border-l border-dashed border-l-primary">
                                {
                                    travelClasses.map((cls) => (
                                        <div
                                            key={cls}
                                            className="px-2 py-1 text-xs hover:bg-gray-100 cursor-pointer flex items-center justify-between gap-x-2"
                                            onClick={() => {
                                                setSelectedClass(cls);
                                            }}
                                        >
                                            <label>
                                                {cls}
                                            </label>
                                            <input type="radio" name="" id="" />
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TravellerClass;
