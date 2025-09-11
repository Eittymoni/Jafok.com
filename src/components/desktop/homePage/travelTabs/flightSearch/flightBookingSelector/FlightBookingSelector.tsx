"use client";

import React, { useState } from "react";
import { FaUser, FaChild, FaBaby } from "react-icons/fa";

export interface PassengerCounts {
  adults: number;
  children: number;
  infants: number;
}

export type CabinClass = "Economy" | "Business";

interface FlightBookingSelectorProps {
  onClose: () => void;
  onApply: (passengers: PassengerCounts, cabinClass: CabinClass) => void;
}

const FlightBookingSelector: React.FC<FlightBookingSelectorProps> = ({
  onClose,
  onApply,
}) => {
  const [passengers, setPassengers] = useState<PassengerCounts>({
    adults: 1,
    children: 0,
    infants: 0,
  });

  const [cabinClass, setCabinClass] = useState<CabinClass>("Economy");

  const updatePassengerCount = (
    type: keyof PassengerCounts,
    increment: boolean
  ) => {
    setPassengers((prev) => ({
      ...prev,
      [type]: increment ? prev[type] + 1 : Math.max(0, prev[type] - 1),
    }));
  };

  const PassengerRow = ({
    icon,
    label,
    subLabel,
    count,
    type,
  }: {
    icon: React.ReactNode;
    label: string;
    subLabel: string;
    count: number;
    type: keyof PassengerCounts;
  }) => (
    <div className="flex items-center justify-between py-3">
      <div className="flex items-center space-x-3">
        <span className="text-primary text-xl">{icon}</span>
        <div className="flex flex-col leading-tight">
          <span className="text-gray-700 font-medium">{label}</span>
          <span className="text-xs text-gray-400">{subLabel}</span>
        </div>
      </div>

      <div className="flex items-center">
        <button
          onClick={() => updatePassengerCount(type, false)}
          disabled={count === 0}
          className="px-3 text-lg font-normal text-gray-700 disabled:text-gray-300"
        >
          -
        </button>
        <span className="text-lg font-semibold w-6 text-center">{count}</span>
        <button
          onClick={() => updatePassengerCount(type, true)}
          className="px-3 text-lg font-normal text-gray-700"
        >
          +
        </button>
      </div>
    </div>
  );

  const RadioOption = ({
    value,
    label,
    checked,
    onChange,
  }: {
    value: CabinClass;
    label: string;
    checked: boolean;
    onChange: (value: CabinClass) => void;
  }) => (
    <label className="flex items-center space-x-2 cursor-pointer">
      <div className="relative">
        <input
          type="radio"
          className="sr-only"
          checked={checked}
          onChange={() => onChange(value)}
        />
        <div
          className={`w-4 h-4 rounded-full border-2 ${
            checked ? "border-primary bg-primary" : "border-gray-300"
          }`}
        >
          {checked && (
            <div className="w-2 h-2 bg-white rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          )}
        </div>
      </div>
      <span className="text-gray-700 font-medium">{label}</span>
    </label>
  );

  const handleApply = () => {
    onApply(passengers, cabinClass);
    onClose();
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-4">
      <PassengerRow
        icon={<FaUser />}
        label="Adults"
        subLabel="(12+ yrs)"
        count={passengers.adults}
        type="adults"
      />
      <PassengerRow
        icon={<FaChild />}
        label="Children"
        subLabel="(2-12 yrs)"
        count={passengers.children}
        type="children"
      />
      <PassengerRow
        icon={<FaBaby />}
        label="Infants"
        subLabel="(0-2 yrs)"
        count={passengers.infants}
        type="infants"
      />

      <div className="flex space-x-4 mt-4">
        <RadioOption
          value="Economy"
          label="Economy"
          checked={cabinClass === "Economy"}
          onChange={setCabinClass}
        />
        <RadioOption
          value="Business"
          label="Business"
          checked={cabinClass === "Business"}
          onChange={setCabinClass}
        />
      </div>

      <div className="flex justify-center mt-4">
        <button
          onClick={handleApply}
          className="bg-primary text-white px-6 py-2 rounded-lg"
        >
          Apply
        </button>
      </div>
    </div>
  );
};

export default FlightBookingSelector;
