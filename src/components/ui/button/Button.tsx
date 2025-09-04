"use client";
import React from "react";
import clsx from "clsx";
import { ButtonProps } from "./Button.interface";

const Button: React.FC<ButtonProps> = ({
  children,
  bgColor = "",
  textColor = "",
  rounded = "rounded",
  border = "",
  icon,
  className,
  ...rest
}) => {
  return (
    <button
      className={clsx(
        " font-medium flex items-center gap-2 transition-all cursor-pointer",
        bgColor,
        textColor,
        rounded,
        border,
        className
      )}
      {...rest}
    >
      {icon && <span className="flex items-center">{icon}</span>}
      {children}
    </button>
  );
};

export default Button;
