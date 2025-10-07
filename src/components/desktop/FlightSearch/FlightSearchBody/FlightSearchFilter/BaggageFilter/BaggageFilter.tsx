import React from "react";
import { FilterOption } from "../FlightSearchFilter.Interface";

interface BaggageFilterProps {
  baggage: string[];
  setBaggage: (state: string[]) => void;
  options: FilterOption[];
  handleToggle: (value: string, current: string[], set: (s: string[]) => void) => void;
}

const BaggageFilter: React.FC<BaggageFilterProps> = ({ baggage, setBaggage, options, handleToggle }) => (
  <div className="py-2 border-b-2 border-b-gray-light">
    <div className="flex justify-between items-center mb-2">
      <p className="text-black font-semibold text-sm">Travel & Baggage</p>
      <p className="text-black text-sm font-semibold">From</p>
    </div>
    {options.map((opt) => (
      <div key={opt.id} className="flex justify-between items-center mb-2 text-sm">
        <label className="flex items-center gap-2 text-secondary">
          <input
            type="checkbox"
            checked={baggage.includes(opt.id)}
            onChange={() => handleToggle(opt.id, baggage, setBaggage)}
            className="w-4 h-4 accent-primary"
          />
          {opt.label}
        </label>
        <span className=" text-secondary">${opt.price}</span>
      </div>
    ))}
  </div>
);

export default BaggageFilter;
