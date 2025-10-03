"use client";

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import Button from '@/components/ui/button/Button';
import logo from '../../../../public/Logo.svg'
import { HiMiniBars3 } from 'react-icons/hi2';

interface NavbarInterface {
  toggleCollapsed?: () => void;
  isHome?: boolean
}

const Navbar: React.FC<NavbarInterface> = ({ isHome, toggleCollapsed }) => {

  return (
    <header className={`bg-white border-b border-b-gray-200 ${!isHome ? 'hidden' : 'block'}`}>
      <nav className="ml-10 mr-4">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link href='/' className="w-32">
            <Image
              src={logo}
              draggable={false}
              alt="logo"
              width={0}
              height={0}
              className="h-8 cursor-pointer"
            />
          </Link>

          {/* Menu Buttons  */}
          <div className="flex items-center gap-4">

            {/* Action Buttons */}
            <div className="flex items-center gap-4">
              <Button

                className="px-4 py-1.5 text-xs font-light bg-white text-primary rounded-full border border-gray-400"
              >
                Find My Trip
              </Button>

              <Button
                className="px-2 py-1.5 bg-white  rounded-full border border-gray-400 "
                icon={
                  <Image
                    src="/usFlag.svg"
                    alt="US Flag"
                    width={30}
                    height={15}
                  />
                }
              />
              <Button
                className="px-4 py-1.5 text-xs font-light bg-white rounded-full border border-gray-400">
                Help
              </Button>


              {/* VIP Button */}
              <Button className="p-0.5 pr-2 flex items-center gap-2 rounded-full border border-gray-400">
                {/* Left label */}
                <div className="bg-black text-white px-3 py-1 rounded-full text-xs font-bold">
                  VIP
                </div>

                {/* Right texts */}
                <div className="text-xs leading-tight text-left">
                  <div className="text-primary">Join VIP</div>
                </div>
              </Button>
            </div>

            {/* MenuSidebar  */}
            <Button
              className='p-2 rounded-md hover:bg-gray-100'>
              <HiMiniBars3 className="h-6 w-6 text-gray-700"
                onClick={toggleCollapsed}
              />
            </Button>

          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
