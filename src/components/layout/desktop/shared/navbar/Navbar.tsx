"use client";

import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { HiMenuAlt3 } from 'react-icons/hi';
import MenuSidebar from './menuSidebar/MenuSidebar';

const Navbar :React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
     <header className="bg-white">
      <nav className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link href='/' className="flex items-center flex-shrink-0">
            <Image
              src={'/logo.svg'}
              alt="logo"
              width={120}
              height={48}
              className=" cursor-pointer"
            />
          </Link>

          {/* Menu Buttons  */}
          <div className="flex items-center gap-6">

            {/* Store Icons */}
            <div className=" flex items-center space-x-3">
              <Image
                src={"/appstore.svg"}
                alt="App Store"
                width={80}
                height={25}
                className="h-6 w-auto"
              />
              <Image
                src={"/playstore.svg"}
                alt="Play Store"
                width={80}
                height={25}
                className="h-6 w-auto"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-4">
              <button className="border border-black text-primary px-4 py-1 rounded-full text-xs font-semibold ">
                Find My Trip
              </button>

              <button className="border border-black px-2 py-1 rounded-full ">
                <Image
                  src={"/usFlag.svg"}
                  alt="US Flag"
                  width={30}
                  height={15}
                  className=" "
                />
              </button>

              <button className="border border-black px-4 py-1 rounded-full text-xs font-semibold text-secondary ">
                Help
              </button>

              {/* VIP Button */}
              <button className="border border-black px-3 py-1 rounded-full flex items-center gap-2 ">
                <div className="bg-black text-white px-2 py-1 rounded-full text-xs font-bold">
                  VIP
                </div>
                <div className="text-xs leading-tight text-left">
                  <div className="text-[#3ABFF0]">Sign In</div>
                  <div className="text-secondary font-semibold">Join VIP</div>
                </div>
              </button>
            </div>

            {/* MenuSidebar  */}
            <button
              className="p-2 rounded-md hover:bg-gray-100"
               onClick={() => setIsMenuOpen(true)}
              >
              <HiMenuAlt3 className="h-6 w-6 text-gray-700" />
            </button>
          </div>
        </div>
         {/* Sidebar */}
        <MenuSidebar isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      </nav>
    </header>
  );
}

export default Navbar;
