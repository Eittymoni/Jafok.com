"use client";

import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { HiMenuAlt3 } from 'react-icons/hi';
import MenuSidebar from './menuSidebar/MenuSidebar';
import Button from '@/components/ui/button/Button';

const Navbar: React.FC = () => {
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
              <Button
                bgColor="bg-white"
                textColor="text-primary"
                rounded="rounded-full"
                border="border border-black"
                className="px-4 py-1 text-xs font-semibold"
              >
                Find My Trip
              </Button>

              <Button
                bgColor="bg-white"
                rounded="rounded-full"
                border="border border-black"
                className="px-2 py-1"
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
                bgColor="bg-white"
                textColor="text-secondary"
                rounded="rounded-full"
                border="border border-black"
                className="px-4 py-1 text-xs font-semibold">
                Help
              </Button>


              {/* VIP Button */}
              <Button
                rounded="rounded-full"
                border="border border-black"
                className="px-3 py-1 flex items-center gap-2"
              >
                {/* Left label */}
                <div className="bg-black text-white px-2 py-1 rounded-full text-xs font-bold">
                  VIP
                </div>

                {/* Right texts */}
                <div className="text-xs leading-tight text-left">
                  <div className="text-[#3ABFF0]">Sign In</div>
                  <div className="text-secondary font-semibold">Join VIP</div>
                </div>
              </Button>
            </div>

            {/* MenuSidebar  */}
            <Button
              className='p-2 rounded-md hover:bg-gray-100'>
              <HiMenuAlt3 className="h-6 w-6 text-gray-700"
                onClick={() => setIsMenuOpen(true)}
              />
            </Button>

          </div>
        </div>
        {/* Sidebar */}
        <MenuSidebar isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      </nav>
    </header>
  );
}

export default Navbar;
