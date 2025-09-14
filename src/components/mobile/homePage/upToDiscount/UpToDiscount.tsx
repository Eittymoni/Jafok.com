import Button from '@/components/ui/button/Button';
import Image from 'next/image';
import React from 'react';

const UpToDiscount:React.FC = () => {
  return (
     <div className='px-4 py-10 flex gap-6'>
      
<div className="border border-primary rounded-lg p-4 bg-white relative">
  {/* Desktop version (above 450px) */}
  <div className="hidden min-[450px]:block bg-secondary rounded-lg p-4 shadow-lg absolute -top-2 -left-3">
    <h3 className="text-primary text-sm font-semibold leading-tight">Up to</h3>
    <h2 className="text-white font-bold text-2xl">15%</h2>
    <p className='text-primary text-xl font-semibold pb-3 leading-tight'>is Yours</p>
    <div className="">
      <Image
        src="/PaypalWhite.svg"
        alt="PayPal"
        height={20}
        width={20}
      />
    </div>
  </div>
  
  {/*  (below 450px) */}
  <div className="min-[450px]:hidden bg-secondary rounded-lg p-4 mb-2   mx-auto text-left">
    <h3 className="text-primary text-xs font-semibold leading-tight">Up to</h3>
    <p className="text-primary text-base font-semibold pb-1 leading-tight">
      <span className='text-2xl text-white'>15%</span> is Yours
    </p>
    <div className="flex justify-start">
      <Image
        src="/PaypalWhite.svg"
        alt="PayPal"
        height={20}
        width={20}
      />
    </div>
  </div>

  {/*  450px */}
  <div className="pl-23 min-[450px]:pl-23  min-[450px]:pt-3 max-[450px]:pl-0">
    <h2 className='text-secondary font-black leading-4 text-base pb-1 min-[450px]:text-base'>
      Up to 20% is yours!
    </h2>
    <p className='text-[#747474] text-sm min-[450px]:text-sm'>
      just book a trip and explore the world
    </p>
  </div>

  <div className="pt-10 relative min-[450px]:pt-10">
    <Image
      src="/paypal3.svg"
      alt="PayPal"
      height={14}
      width={60}
      className=""
    />
    <div className="absolute -bottom-8 right-2 min-[450px]:absolute min-[450px]:-bottom-8 min-[450px]:right-2">
      <Button className='px-2 py-1 flex bg-[#FFBA00] gap-1 rounded-md text-[10px]'>
        View Offers
      </Button>
    </div>
  </div>
</div>

<div className="border border-primary rounded-lg p-4 bg-white relative">
  {/* Desktop version (above 450px) */}
  <div className="hidden min-[450px]:block bg-secondary rounded-lg p-4 shadow-lg absolute -top-2 -left-3">
    <h3 className="text-primary text-sm font-semibold leading-tight">Up to</h3>
    <h2 className="text-white font-bold text-2xl">15%</h2>
    <p className='text-primary text-xl font-semibold pb-3 leading-tight'>is Yours</p>
    <div className="">
      <Image
        src="/AmericanEx.svg"
        alt="American Express"
            height={20}
        width={20}
      />
    </div>
  </div>
  
  {/* Mobile version (below 450px) */}
  <div className="min-[450px]:hidden bg-secondary rounded-lg p-4  mb-3  mx-auto text-left">
    <h3 className="text-primary text-xs font-semibold leading-tight">Up to</h3>
    <p className="text-primary text-base font-semibold pb-1 leading-tight">
      <span className='text-2xl text-white'>15%</span> is Yours
    </p>
    <div className="flex justify-start">
      <Image 
          src="/AmericanEx.svg"
      alt="American Express" 
      height={20}
        width={20}
      />
          
    </div>
  </div>

  {/*  450px */}
  <div className="pl-23 min-[450px]:pl-23  min-[450px]:pt-3 max-[450px]:pl-0">
    <h2 className='text-secondary font-black leading-4 text-base pb-1 min-[450px]:text-base'>
      Up to 20% is yours!
    </h2>
    <p className='text-[#747474] text-sm min-[450px]:text-sm'>
      just book a trip and explore the world
    </p>
  </div>

  <div className="pt-10 relative min-[450px]:pt-10">
    <Image
      src="/amex123.svg"
      alt="American Express"
       height={14}
      width={60}
      className=""
    />
    <div className="absolute -bottom-8 right-2 min-[450px]:absolute min-[450px]:-bottom-8 min-[450px]:right-2">
      <Button className='px-2 py-1 flex bg-[#FFBA00] gap-1 rounded-md text-[10px]'>
        View Offers
      </Button>
    </div>
  </div>
</div>

</div>
  );
}

export default UpToDiscount;
