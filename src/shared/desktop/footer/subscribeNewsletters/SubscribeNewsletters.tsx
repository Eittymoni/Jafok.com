'use client';

import React from 'react';

import Button from '@/components/ui/button/Button';
import Input from '@/components/ui/input/Input';


interface SubscribeNewslettersProps {
  placeholder?: string;
  buttonText?: string;
  onSubmit?: (email: string) => void;
}

const SubscribeNewsletters: React.FC<SubscribeNewslettersProps> = ({
  placeholder = 'Enter your email',
  buttonText = 'Subscribe',
  onSubmit,
}) => {
  const [email, setEmail] = React.useState('');

  const handleClick = () => {
    if (onSubmit) {
      onSubmit(email);
    } else {
      console.log('Submitted email:', email);
    }
  };

  return (
    <section className=" ">
      <div className="md:py-10 py-5 md:max-w-4xl max-w-[350px] z-20 mx-auto md:p-6 rounded-md sm:px-6 shadow-[0_4px_20px_rgba(0,0,0,0.25)] md:px-8 bg-white flex md:flex-row flex-col items-center justify-between md:gap-6 gap-2  px-10">
        
        {/* Left side: Text */}
        <div className="text-left w-full md:w-1/2 md:pb-0 pb-2 font-montserrat">
          <h2
            className= "text-lg md:text-3xl md:text-secondary text-primary"
          >
            Subscribe Newsletter
          </h2>
          <p
            className="text-xs md:text-lg text-secondary font-montserrat"
          >
            Get the latest travel
          </p>
        </div>

        {/* Right side: Input + Button */}
        <div className="  md:w-1/2 gap-4 w-full  relative">
          <Input
            name="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={placeholder}
            className="  px-6 md:py-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 text-sm  w-full"
          />

          <Button
            onClick={handleClick}
            className=" px-6 md:py-2 py-1.5 absolute right-3 md:top-3 top-2 bg-primary text-white rounded-md"
          >
            {buttonText}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SubscribeNewsletters;
