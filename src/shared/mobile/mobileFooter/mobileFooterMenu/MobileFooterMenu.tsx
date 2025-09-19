"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MdFavoriteBorder,
  MdNotificationsNone,
  MdHome,
  MdOutlineBookOnline,
} from "react-icons/md";
import React from "react";

const MobileFooterMenu: React.FC = () => {
  const pathname = usePathname();

  const navItems = [
    { href: "/", icon: <MdHome size={24} />, label: "Home" },
    {
      href: "/booking",
      icon: <MdOutlineBookOnline size={24} />,
      label: "My Booking",
    },
    { href: "/saved", icon: <MdFavoriteBorder size={24} />, label: "Saved" },
    {
      href: "/notifications",
      icon: (
        <div className="relative">
          <MdNotificationsNone size={24} />
          <span className="absolute -top-1 px-1 py-0.5 -right-1 bg-white border border-red-600 text-black text-[10px] font-semibold rounded-full leading-none">
            1
          </span>
        </div>
      ),
      label: "Notification",
    },
  ];

  return (
    <div className="flex justify-around items-center bg-secondary text-white py-4 relative mt-[600px] px-5">
      {navItems.map((item) => (
        <NavItem
          key={item.href}
          href={item.href}
          icon={item.icon}
          label={item.label}
          active={pathname === item.href}
        />
      ))}
    </div>
  );
};

type NavItemProps = {
  href: string;
  icon: React.ReactNode;
  label: string;
  active: boolean;
};

function NavItem({ href, icon, label, active }: NavItemProps) {
  return (
    <Link
      href={href}
      className={`flex flex-col items-center text-xs space-y-1 relative ${
        active ? "text-white" : "text-gray-300"
      }`}
    >
      {/* Active Background */}
      {active && (
        <>
          {/* Curved Slice */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-14 bg-[#35C8FF] rounded-b-full z-0 transition-all duration-300"></div>

          {/* Circle */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-14 h-14 bg-secondary rounded-full border-2 z-10 transition-all duration-300"></div>
        </>
      )}

      {/* Icon */}
      <div
        className={`relative z-20 transition-all duration-300 ${
          active ? "translate-y-[-8px]" : ""
        }`}
      >
        {icon}
      </div>

      {/* Label */}
      <span className="relative z-20 pt-2">{label}</span>
    </Link>
  );
}

export default MobileFooterMenu;
