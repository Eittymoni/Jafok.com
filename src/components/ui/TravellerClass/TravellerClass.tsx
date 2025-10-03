'use client'

import { useState, useEffect, useRef } from "react";
import { FaUserFriends } from "react-icons/fa";
import { FaChildDress } from "react-icons/fa6";
import { IoIosArrowDropdown, IoIosMan } from "react-icons/io";
import { MdChildCare } from "react-icons/md";

const travelClasses = ["Economy", "Premium Economy", "Business", "First Class"];

const TravellerClass = () => {
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [selectedClass, setSelectedClass] = useState("Economy");
  const [open, setOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
            useEffect(() => {
            const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
            setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
        }, []);

  const travelers = adults + children + infants;
  return (
            <div className="relative w-full" ref={dropdownRef}>
           
            <div
                onClick={() => setOpen(!open)}
                className="w-full p-4 border cursor-pointer border-gray-300 rounded-lg bg-white relative"
            >
                <span className="absolute -top-2 left-2 px-1 text-[10px] font-semibold uppercase text-primary bg-white z-30">
                Traveller & Class
                </span>
                <div className="flex items-center justify-between mt-1">
                <div className="flex items-center gap-2">
                    <FaUserFriends className="text-gray-500" />
                    <span className="font-medium">{travelers}</span>
                    <span className="text-gray-500 line-clamp-1">• {selectedClass}</span>
                </div>
                <IoIosArrowDropdown
                    className={`text-gray-300 text-2xl transition-transform ${open ? "rotate-180" : ""}`}
                />
                </div>
            </div>

            
            {open && (
                <div
                className="absolute top-full right-0 min-w-80 p-2 bg-white border border-gray-300 rounded-md shadow-lg z-10"
                onClick={(e) => e.stopPropagation()} 
                >
                <div className="grid grid-cols-2">
                    <div className="col-span-1 space-y-3 pr-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-x-1.5">
                        <IoIosMan className="text-primary" />
                        <span className="text-xs">Adults</span>
                        </div>
                        <div className="flex items-center gap-2">
                        <button onClick={() => setAdults((prev) => Math.max(prev - 1, 0))}>-</button>
                        <span className="text-xs">{adults}</span>
                        <button onClick={() => setAdults((prev) => prev + 1)}>+</button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-x-1.5">
                        <FaChildDress className="text-primary" />
                        <span className="text-xs">Children</span>
                        </div>
                        <div className="flex items-center gap-2">
                        <button onClick={() => setChildren((prev) => Math.max(prev - 1, 0))}>-</button>
                        <span className="text-xs">{children}</span>
                        <button onClick={() => setChildren((prev) => prev + 1)}>+</button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-x-1.5">
                        <MdChildCare className="text-primary" />
                        <span className="text-xs">Infants</span>
                        </div>
                        <div className="flex items-center gap-2">
                        <button onClick={() => setInfants((prev) => Math.max(prev - 1, 0))}>-</button>
                        <span className="text-xs">{infants}</span>
                        <button onClick={() => setInfants((prev) => prev + 1)}>+</button>
                        </div>
                    </div>
                    </div>

            <div className="col-span-1 border-l border-dashed border-l-primary">
              {travelClasses.map((cls) => (
                <div
                  key={cls}
                  className={`px-2 py-1 text-xs cursor-pointer flex items-center justify-between gap-x-2 ${
                    selectedClass === cls ? "" : "bg-white"
                  }`}
                  onClick={() => setSelectedClass(cls)}
                >
                  <span>{cls}</span>
                  <span
                    className={`w-3 h-3 border rounded-full flex items-center justify-center ${
                      selectedClass === cls ? "border-primary" : "border-gray-400"
                    }`}
                  >
                    {selectedClass === cls && <span className="w-2 h-2 bg-primary rounded-full"></span>}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TravellerClass;
