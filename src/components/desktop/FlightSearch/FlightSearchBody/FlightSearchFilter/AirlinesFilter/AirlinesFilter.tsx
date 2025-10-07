import React from "react";
import { FilterOption } from "../FlightSearchFilter.Interface";

interface AirlinesFilterProps {
  airlines: string[];
  setAirlines: (state: string[]) => void;
  options: FilterOption[];
  handleToggle: (value: string, current: string[], set: (s: string[]) => void) => void;
}

const AirlinesFilter: React.FC<AirlinesFilterProps> = ({ airlines, setAirlines, options, handleToggle }) => (
  <div className="py-2 border-b-2 border-b-gray-light">
    <div className="flex justify-between items-center mb-2">
      <p className="text-black font-semibold text-sm">Airlines</p>
      <p className="text-black font-semibold text-sm">From</p>
    </div>
    {options.map((opt) => (
      <div key={opt.id} className="flex justify-between items-center mb-2 text-sm">
        <label className="flex items-center gap-2 text-secondary">
          <input
            type="checkbox"
            checked={airlines.includes(opt.id)}
            onChange={() => handleToggle(opt.id, airlines, setAirlines)}
            className="w-4 h-4 accent-primary"
          />
          {opt.label}
        </label>
        <span className=" text-secondary">${opt.price}</span>
      </div>
    ))}
  </div>
);

export default AirlinesFilter;
