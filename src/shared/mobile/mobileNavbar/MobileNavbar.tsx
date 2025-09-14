"use client"
import Button from '@/components/ui/button/Button';
import Input from '@/components/ui/input/Input';
import MenuSidebar from '@/shared/desktop/navbar/menuSidebar/MenuSidebar';
import React, { useState } from 'react';
import { BiMenu, BiSearch, BiUser } from 'react-icons/bi';

import Image from 'next/image';
import MobileNavigation, { NavItem, TabId } from './mobileNavigation/MobileNavigation';

const items: NavItem[] = [
  { id: 'FLIGHT', label: 'FLIGHT', icon: <Image src="/mobFlight.svg" alt="Flight" width={24} height={24} /> },
  { id: 'HOTEL', label: 'HOTEL', icon: <Image src="/mobHotel.svg" alt="Hotel" width={24} height={24} /> },
  { id: 'VISA', label: 'VISA', icon: <Image src="/mobPassport.svg" alt="Visa" width={24} height={24} /> },
  { id: 'HOLIDAY', label: 'HOLIDAY', icon: <Image src="/mobHoliday.svg" alt="Holiday" width={24} height={24} /> },
  { id: 'INSURANCE', label: 'INSURANCE', icon: <Image src="/mobInsurance.svg" alt="Insurance" width={24} height={24} /> },
];

const MobileNavbar: React.FC = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<TabId>('FLIGHT');

  const handleChange = (id: TabId) => {
    setActiveTab(id);
    console.log('Selected:', id);
  };
    return (
        <div className='w-full shadow-lg relative'>
            <MenuSidebar isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
            <div className="px-4 py-3 flex items-center gap-3 bg-primary pb-20">
                <Button className="text-white" onClick={() => setMenuOpen(true)}>
                    <BiMenu size={24} />
                </Button>

                <div className="flex-1 relative">
                    <Input
                        name="search"
                        type="text"
                        placeholder="Search"
                        className="w-full bg-white rounded-md px-3 py-2 pr-10 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-300 placeholder:text-right"
                    />
                    <BiSearch size={20} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>

                <Button className="text-white bg-primary border border-white rounded-full p-2 hover:bg-sky-600 transition-colors">
                    <BiUser size={20} />
                </Button>
            </div>
            <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-10">
                  <MobileNavigation 
        items={items} 
        active={activeTab} 
        onChange={handleChange} 
      />
            </div>
        </div>
    );
}

export default MobileNavbar;
