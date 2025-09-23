'use client';

import React from 'react';
import Button from '@/components/ui/button/Button';
import Input from '@/components/ui/input/Input';




const SubscribeNewsletters: React.FC = () => {


  return (
    <div className="md:py-10 py-5 md:max-w-4xl max-w-[350px] z-20 mx-auto md:p-6 rounded-md sm:px-6 shadow-[0_4px_20px_rgba(0,0,0,0.25)] md:px-8 bg-white flex md:flex-row flex-col items-center justify-between md:gap-6 gap-2  px-10">

      {/* Left side: Text */}
      <div className="text-left w-full md:w-1/2 md:pb-0 pb-2">
        <h2
          className="text-lg md:text-2xl uppercase mb-1 md:text-secondary text-primary"
        >
          Subscribe Newsletter
        </h2>
        <p
          className="text-xs md:text-lg text-secondary"
        >
          Get the latest travel
        </p>
      </div>

      {/* Right side: Input + Button */}
      <div className="md:w-1/2 gap-4 w-full  relative">
        <Input
          name="newsletter-email"
          type="email"
          placeholder='Enter Your Email'
          className="md:py-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:border-primary text-sm w-full"
        />

        <Button
          className="px-6 md:py-2 py-1.5 absolute right-2 md:top-3 top-2 text-white bg-primary rounded-md"
        >
          Subscribe
        </Button>
      </div>
    </div>
  );
};

export default SubscribeNewsletters;
