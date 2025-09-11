"use client";
import React, { useState } from "react";
import { BsArrowLeftRight } from "react-icons/bs";
import { FaCalendarAlt, FaSearch, FaUser } from "react-icons/fa";

interface FlightSearchProps {
  className?: string;
}

const FlightSearch: React.FC<FlightSearchProps> = () => {
  const [tripType, setTripType] = useState<"oneway" | "roundway" | "multicity">(
    "oneway"
  );
  const [departureCity, setDepartureCity] = useState("Dhaka");
  const [arrivalCity, setArrivalCity] = useState("Cox's Bazar");
  const [departureDate, setDepartureDate] = useState("14");
  const [returnDate, setReturnDate] = useState("");
  const [travelers, setTravelers] = useState(1);
  const [travelClass, setTravelClass] = useState("Economy");

  const swapCities = () => {
    const temp = departureCity;
    setDepartureCity(arrivalCity);
    setArrivalCity(temp);
  };

  return (
    <div className="flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-5xl">
        {/* Trip Type Radio Buttons */}
        <div className="flex space-x-8 mb-8">
          {["oneway", "roundway", "multicity"].map((type) => (
            <label key={type} className="flex items-center space-x-2 cursor-pointer">
              <div className="relative">
                <input
                  type="radio"
                  name="tripType"
                  value={type}
                  checked={tripType === type}
                  onChange={(e) => setTripType(e.target.value as typeof tripType)}
                  className="sr-only"
                />
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    tripType === type ? "border-sky-600" : "border-gray-300"
                  }`}
                >
                  {tripType === type && (
                    <div className="w-2.5 h-2.5 rounded-full bg-sky-600"></div>
                  )}
                </div>
              </div>
              <span
                className={`font-medium ${
                  tripType === type ? "text-gray-900" : "text-gray-500"
                }`}
              >
                {type === "oneway"
                  ? "One Way"
                  : type === "roundway"
                  ? "Round Way"
                  : "Multi City"}
              </span>
            </label>
          ))}
        </div>

        {/* Search Form */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          {/* Departure City */}
          <div className="md:col-span-2">
            <label className="block text-xs text-gray-500 uppercase tracking-wide mb-2">
              Departure City
            </label>
            <div className="relative">
              <input
                type="text"
                value={departureCity}
                onChange={(e) => setDepartureCity(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-sky-400"
                placeholder="City"
              />
              <div className="absolute left-3 bottom-1 text-xs text-gray-400">
                DAC
              </div>
            </div>
          </div>

          {/* Swap Button */}
          <div className="md:col-span-1 flex justify-center">
            <button
              onClick={swapCities}
              className="p-2 rounded-full border-2 border-gray-200 hover:border-sky-400 transition-colors"
            >
              <BsArrowLeftRight className="w-4 h-4 text-gray-500" />
            </button>
          </div>

          {/* Arrival City */}
          <div className="md:col-span-2">
            <label className="block text-xs text-gray-500 uppercase tracking-wide mb-2">
              Arrival City
            </label>
            <div className="relative">
              <input
                type="text"
                value={arrivalCity}
                onChange={(e) => setArrivalCity(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-sky-400"
                placeholder="City"
              />
              <div className="absolute left-3 bottom-1 text-xs text-gray-400">
                CXB
              </div>
            </div>
          </div>

          {/* Departure Date */}
          <div className="md:col-span-2">
            <label className="block text-xs text-gray-500 uppercase tracking-wide mb-2">
              Departure Date
            </label>
            <div className="relative">
              <input
                type="text"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-sky-400"
                placeholder="Date"
              />
              <div className="absolute left-3 bottom-1 text-xs text-gray-400">
                Sat
              </div>
              <FaCalendarAlt className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
            </div>
          </div>

          {/* Return Date */}
          <div className="md:col-span-2">
            <label className="block text-xs text-gray-500 uppercase tracking-wide mb-2">
              Return Date
            </label>
            <div className="relative">
              <input
                type="text"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-sky-400"
                placeholder="Date"
              />
              <FaCalendarAlt className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
            </div>
          </div>

          {/* Travelers & Class */}
          <div className="md:col-span-2">
            <label className="block text-xs text-gray-500 uppercase tracking-wide mb-2">
              Traveler & Class
            </label>
            <div className="relative">
              <select
                value={`${travelers} ${travelClass}`}
                onChange={(e) => {
                  const [count, ...classparts] = e.target.value.split(" ");
                  setTravelers(parseInt(count));
                  setTravelClass(classparts.join(" "));
                }}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-sky-400 appearance-none cursor-pointer"
              >
                <option value="1 Economy">1 Economy</option>
                <option value="2 Economy">2 Economy</option>
                <option value="3 Economy">3 Economy</option>
                <option value="4 Economy">4 Economy</option>
                <option value="1 Business">1 Business</option>
                <option value="2 Business">2 Business</option>
                <option value="1 First">1 First</option>
              </select>
              <FaUser className="absolute right-3 top-3 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Search Button */}
          {/* <div className="md:col-span-1">
            <button className="w-full bg-sky-400 hover:bg-sky-500 text-white p-3 rounded-lg font-medium transition-colors flex items-center justify-center">
              <FaSearch className="w-4 h-4 mr-2" />
              Search Flights
            </button>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default FlightSearch;
