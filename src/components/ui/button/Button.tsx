" use client"
import React from "react";
import clsx from "clsx";


 interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  bgColor?: string;
  textColor?: string;
  rounded?: string;
  border?: string;
  icon?: React.ReactNode; 
  children?: React.ReactNode;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  children,
  icon,
  className,
  ...rest
}) => {
  return (
    <button
      className={clsx(
        "font-medium flex items-center gap-2 transition-all cursor-pointer",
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
