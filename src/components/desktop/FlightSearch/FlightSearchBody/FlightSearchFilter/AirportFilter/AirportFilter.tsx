import React from "react";
import { FilterOption } from "../FlightSearchFilter.Interface";

interface AirportFilterProps {
  title: string;
  selected: string[];
  setSelected: (state: string[]) => void;
  options: FilterOption[];
  handleToggle: (value: string, current: string[], set: (s: string[]) => void) => void;
}

const AirportFilter: React.FC<AirportFilterProps> = ({ title, selected, setSelected, options, handleToggle }) => (
  <div className="py-2 border-b-2 border-b-gray-light">
    <div className="flex justify-between items-center mb-2">
      <p className="text-black font-semibold text-sm">{title}</p>
      <p className="text-black  font-semibold text-sm">From</p>
    </div>
    {options.map((opt) => (
      <div key={opt.id} className="flex justify-between items-center mb-2 text-sm">
        <label className="flex items-center gap-2 text-secondary">
          <input
            type="checkbox"
            checked={selected.includes(opt.id)}
            onChange={() => handleToggle(opt.id, selected, setSelected)}
            className="w-4 h-4 accent-primary"
          />
          {opt.label} {opt.count && <span className="text-secondary text-xs">({opt.count})</span>}
        </label>
        <span className=" text-secondary">${opt.price}</span>
      </div>
    ))}
  </div>
);

export default AirportFilter;
