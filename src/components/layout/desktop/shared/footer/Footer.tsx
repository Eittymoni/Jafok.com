// components/Footer.tsx
import React from 'react';
import Image from 'next/image';
import { FaFacebook, FaLinkedin, FaTwitter, FaYoutube } from 'react-icons/fa';
import { FaInstagram } from 'react-icons/fa6';

const Footer: React.FC = () => {
  return (
    <footer className="relative text-white py-10 overflow-hidden bg-secondary ">
      {/* SVG background - absolutely positioned behind content */}
      {/* <svg
        className="pointer-events-none absolute inset-0 -z-10 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1920 868"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M1928 868H-50.9999V0C-50.9999 0 444.532 152.414 939.021 152.414C1433.51 152.414 1928 0 1928 0V868Z"
          fill="#0A142F"
        />
      </svg> */}

      <div className="container mx-auto relative z-10  mt-31">
        <div className="flex gap-4  justify-around ">
          {/* Logo and IATA Section */}
          <div className="flex flex-col items-start  ">
                 <Image src="/logowhite.svg" alt="JAFOX" width={200} height={140} className='' />
                 <Image src="/IATA.svg" alt="IATA" width={85} height={70} />
          </div>
<div className="flex gap-4 justify-between">

          {/* Learn More Column */}
          <div className=" w-1/3 ">
            <h3 className="text-lg font-medium mb-4 text-white">Learn More</h3>
            <ul className="space-y-2 text-sm text-white font-light">
              <li><a href="#" className="hover:text-blue-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">How to Book</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Help Centre</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Products Column */}
          <div className="w-1/3 ">
            <h3 className="text-lg font-medium mb-4 text-white">Products</h3>
            <ul className="space-y-2 text-sm text-white font-light">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Flight</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Hotel</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Visa</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Insurange</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Activity</a></li>
            </ul>
          </div>

          {/* Contact Us Column */}
          <div className="w-1/3">
            <h3 className="text-lg font-medium mb-4 text-white">Contact Us</h3>
            <ul className="space-y-2 text-sm text-white font-light">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Hotel Reservation:</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Payment Methods:</a></li>
            </ul>
            <div className="mt-5 flex gap-2 flex-wrap">
                <Image src="/Mastercard.svg" alt='Mastercard' width={50} height={32}/>
                <Image src="/AmazonPay.svg" alt='Amazon' width={50} height={32}/>
                <Image src="/Stripe.svg" alt='Stripe' width={50} height={32}/>
                <Image src="/Maestro.svg" alt='Maestro' width={50} height={32}/>
                <Image src="/Amex.svg" alt='Amex' width={50} height={32}/>
                <Image src="/PayPal.svg" alt='Amex' width={50} height={32}/>

            </div>
          </div>

</div>

          {/* Social Media and QR Codes */}
          <div className="">
            <h3 className="text-lg font-medium mb-4 text-white">Social</h3>
            <div className="flex space-x-3 mb-6">
              {[FaFacebook, FaTwitter, FaYoutube, FaLinkedin, FaInstagram].map((Icon, i) => (
                <a key={i} href="#" className="text-white hover:text-blue-300 transition-colors">
                  <Icon size={24} />
                </a>
              ))}
            </div>

          
          </div>


        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <div className="mb-4 md:mb-0">
              <span>© 2024 JAFOX. All rights reserved.</span>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
