import React from "react";

interface FilterButtonsProps {
  onReset: () => void;
}

const FilterButtons: React.FC<FilterButtonsProps> = ({ onReset }) => (
  <div className="flex gap-2 pt-2">
    <button
      onClick={onReset}
      className="flex-1 text-primary text-xs font-medium py-1.5 rounded cursor-pointer"
    >
      Reset
    </button>
    <button className="flex-1 bg-primary text-white text-xs font-medium py-1.5 rounded cursor-pointer">
      Apply Filters
    </button>
  </div>
);

export default FilterButtons;
