"use client";

import React from "react";
import clsx from "clsx";

type SelectOption = {
  label: string;
  value: string | number;
};

interface FormSelectProps {
  htmlFor: string;
  label: string;
  name: string;
  className?: string;
  placeholder?: string;
  items?: SelectOption[];
  defaultValue?: string | number;
  value?: string | number;
  onChange: (name: string, value: string | number) => void;
  required?: boolean;
}

const FormSelect: React.FC<FormSelectProps> = ({
  htmlFor,
  label,
  name,
  className,
  placeholder = "Select an option",
  items = [],
  defaultValue,
  value,
  onChange,
  required,
}) => {
  return (
    <div className={clsx("mb-4", className)}>
      <label
        htmlFor={htmlFor}
        className="block text-sm font-medium text-gray-700"
      >
        {label} {required && <span className="text-red-600">*</span>}
      </label>

      <select
        id={htmlFor}
        name={name}
        className={clsx(
          "mt-1 block w-full rounded border bg-white px-3 py-2 text-sm focus:outline-none",
          "border-gray-300 text-gray-700",
          "focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        )}
        value={value || ""}
        onChange={(e) => onChange(name, e.target.value)}
        required={required}
      >
        <option value="">{placeholder}</option>
        {items.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FormSelect;
