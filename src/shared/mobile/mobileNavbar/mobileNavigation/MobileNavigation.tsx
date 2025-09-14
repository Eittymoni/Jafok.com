'use client';

import React, { ReactNode } from 'react';

export const TAB_IDS = ['FLIGHT', 'HOTEL', 'VISA', 'HOLIDAY', 'INSURANCE'] as const;
export type TabId = (typeof TAB_IDS)[number];

export interface NavItem {
  id: TabId;
  label: string;
  icon: ReactNode;
}

interface MobileNavigationProps {
  items: NavItem[];
  active: TabId | null;
  onChange: (id: TabId) => void;
}

const MobileNavigation: React.FC<MobileNavigationProps> = ({ items, active, onChange }) => {
  return (
    <div className="bg-white px-3 py-2 w-[400px] mx-auto rounded-lg shadow-md border border-primary z-10 overflow-hidden">
      <div className="flex justify-between items-center">
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => onChange(item.id)}
            className={`flex flex-col items-center justify-center h-20 w-16 rounded-lg cursor-pointer transition-colors ${
              active === item.id
                ? 'text-primary'
                : 'text-gray-600 hover:text-sky-500 hover:bg-sky-50'
            }`}
          >
            <div
              className={`flex items-center justify-center h-10 w-10 text-xs rounded-full border border-primary mb-1 ${
                active === item.id ? 'bg-sky-100 text-sky-500' : 'text-gray-400'
              }`}
            >
              {item.icon}
            </div>
            <div className="text-sm font-manrope">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MobileNavigation;
