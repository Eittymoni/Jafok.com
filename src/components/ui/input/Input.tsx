"use client";
import React from "react";
import clsx from "clsx";

 interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  htmlFor?: string;
  label?: string;
  name: string;
  type?: string;
  className?: string;
  placeholder?: string;
  required?: boolean;
}


const Input: React.FC<InputProps> = ({
  htmlFor,
  label,
  name,
  type = "text",
  className,
  placeholder,
  required = false,
  ...props
}) => {
  return (
    <div className="mb-4">
      {label && (
        <label className="text-sm font-medium" htmlFor={htmlFor || name}>
          {label} {required && <span className="text-red-600">*</span>}
        </label>
      )}
      <input
        id={htmlFor || name}
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className={clsx(
          "border border-gray-light mt-1 outline-none block p-2 rounded w-full placeholder:text-xs",
          className
        )}
        {...props}
      />
    </div>
  );
};

export default Input;
