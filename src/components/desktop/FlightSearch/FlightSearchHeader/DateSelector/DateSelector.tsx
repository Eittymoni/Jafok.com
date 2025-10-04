import React from "react";
import { FaChevronRight } from "react-icons/fa";
import { DateOption, DateSelectorProps } from "./dateSelector.interface";


// Default data
const defaultDates: DateOption[] = [
  { date: "Wed, 19 Mar", price: "USD 192.50" },
  { date: "Thu, 20 Mar", price: "USD 164.70" },
  { date: "Fri, 21 Mar", price: "USD 164.70" },
  { date: "Sat, 22 Mar", price: "USD 164.70" },
  { date: "Thu, 20 Mar", price: "USD 192.50" },
  { date: "Fri, 21 Mar", price: "USD 164.70" },
  { date: "Sat, 22 Mar", price: "USD 192.50" },
];

const DateSelector: React.FC<DateSelectorProps> = ({ dates = defaultDates }) => {
  return (
    <div className="relative">
      {/* Dates List */}
      <div className="flex justify-start space-x-2 overflow-x-auto pr-10 sm:pr-12 rounded-md bg-white p-3 sm:p-4 scrollbar-hide">
        {dates.map((day, index) => (
          <div
            key={index}
            className={`flex-shrink-0 px-3 py-2 sm:p-3 rounded-lg text-center text-secondary cursor-pointer transition-colors ${
              index === 0
                ? "bg-[#3ABFF03B] rounded-md "
                : "hover:bg-primary text-secondary hover:text-white"
            }`}
          >
            <div className="text-xs sm:text-base font-medium">{day.date}</div>
            <div className="text-[11px] sm:text-sm">{day.price}</div>
          </div>
        ))}
      </div>

      {/* Right Arrow */}
      <div
        className="absolute top-0 right-0 h-full w-8  bg-primary rounded-tr-md rounded-br-md flex items-center justify-center cursor-pointer
        shadow-[-8px_0_15px_-3px_rgba(0,0,0,0.6)]"
      >
        <FaChevronRight className="text-white h-6 w-6" />
      </div>
    </div>
  );
};

export default DateSelector;
