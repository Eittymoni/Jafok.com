'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  MdHome,
  MdPersonAdd,
  MdBookmark,
  MdLanguage,
  MdDescription,
  MdSecurity,
  MdSmartphone,
  MdSettings,
  MdOutlineFlightTakeoff,
  MdDirectionsRun,
} from 'react-icons/md';
import { FaBook, FaHotel } from 'react-icons/fa';
import { GiTakeMyMoney } from 'react-icons/gi';
import { FaFaceSmileWink } from 'react-icons/fa6';
import { MenuItem, MenuSidebarProps } from './MenuSidebar.interface';



const MenuSidebar: React.FC<MenuSidebarProps> = ({ collapsed }) => {

  const pathname = usePathname();

  const menuItems: MenuItem[] = [
    { icon: <MdHome size={20} />, label: 'Home', path: '/' },
    { icon: <MdPersonAdd size={20} />, label: 'Register', path: '/register' },
    { icon: <MdBookmark size={20} />, label: 'My Booking', path: '/booking' },
    { icon: <MdLanguage size={20} />, label: 'Language' },
    { icon: <GiTakeMyMoney size={20} />, label: 'Currency' },
    { icon: <MdOutlineFlightTakeoff size={20} />, label: 'Flight' },
    { icon: <FaHotel size={20} />, label: 'Hotel' },
    { icon: <MdDescription size={20} />, label: 'Visa' },
    { icon: <MdSecurity size={20} />, label: 'Insurance' },
    { icon: <MdDirectionsRun size={20} />, label: 'Activity' },
    { icon: <FaBook size={20} />, label: 'How to Book' },
    { icon: <MdSmartphone size={20} />, label: 'Mobile App' },
    { icon: <FaFaceSmileWink size={20} />, label: 'About Jafok' },
    { icon: <MdSettings size={20} />, label: 'Setting' },
  ];

  return (
    <div
      className={`h-screen md:block hidden bg-white border-l border-l-gray-200 transition-all duration-300
        ${collapsed ? 'w-16' : 'w-48'}
      `}
    >
      <ul className="flex flex-col gap-2 p-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <li key={item.label}>
              {item.path ? (
                <Link
                  href={item.path}
                  className={`flex items-center gap-3 p-2 rounded-md 
                    ${isActive ? 'text-sky-500' : 'text-gray-500'}
                    hover:bg-gray-100 transition-colors
                  `}
                >
                  {item.icon}
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              ) : (
                <div
                  className="flex items-center gap-3 p-2 rounded-md text-gray-400 cursor-not-allowed"
                >
                  {item.icon}
                  {!collapsed && <span>{item.label}</span>}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default MenuSidebar;
