// components/Footer.tsx
import React from 'react';
import Image from 'next/image';
import { FaFacebook, FaLinkedin, FaTwitter, FaYoutube } from 'react-icons/fa';
import { FaInstagram } from 'react-icons/fa6';
import SubscribeNewsletters from './subscribeNewsletters/SubscribeNewsletters';
import logoWhite from '../../../../public/Logowhite.svg'

interface FooterInterface {
  isHome?: boolean
}

const Footer: React.FC<FooterInterface> = ({ isHome }) => {
  return (
    <footer className={`relative ${!isHome ? 'hidden' : 'block'}`}>
      <div className="mobileFooter-bg bg-primary"></div>

      <div className="absolute top-72 left-1/2 -translate-x-1/2 z-10 w-full max-w-7xl px-4  ">
        <div className="absolute w-full z-20  transform -translate-y-1/2 -top-40">
          <SubscribeNewsletters />
        </div>
        <div className="pt-5 flex flex-col md:flex-row md:justify-between gap-10 text-white">
          {/* Logo and IATA Section */}
          <div className="flex flex-col items-start gap-4">
            <Image
              src={logoWhite}
              alt="JAFOK"
              draggable={false}
              width={140}
              height={140}
              className="h-10 mt-2.5"
            />
            <Image
              src="/IATA.svg"
              alt="IATA"
              draggable={false}
              width={60}
              height={50}
            />
          </div>

          {/* Links Section */}
          <div className="flex flex-col sm:flex-row gap-10 flex-1 justify-between">
            {/* Learn More Column */}
            <div className="w-full md:w-1/3">
              <h3 className="text-lg font-medium mb-4">Learn More</h3>
              <ul className="space-y-2 text-sm font-light">
                <li><a href="#" className="hover:text-blue-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">How to Book</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Help Centre</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            {/* Service Column */}
            <div className="w-full md:w-1/3">
              <h3 className="text-lg font-medium mb-4">Services</h3>
              <ul className="space-y-2 text-sm font-light">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Flight</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Hotel</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Visa</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Insurance</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Activity</a></li>
              </ul>
            </div>

            {/* Contact Us Column */}
            <div className="w-full md:w-1/3">
              <h3 className="text-lg font-medium mb-4">Contact Us</h3>
              <ul className="space-y-2 text-sm font-light">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Hotel Reservation:</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Payment Methods:</a></li>
              </ul>
              <div className="mt-5 flex flex-wrap gap-3">
                <Image src="/Mastercard.svg" alt="Mastercard" width={50} height={32} />
                <Image src="/AmazonPay.svg" alt="Amazon" width={50} height={32} />
                <Image src="/Stripe.svg" alt="Stripe" width={50} height={32} />
                <Image src="/Maestro.svg" alt="Maestro" width={50} height={32} />
                <Image src="/Amex.svg" alt="Amex" width={50} height={32} />
                <Image src="/PayPal.svg" alt="PayPal" width={50} height={32} />
              </div>
            </div>
          </div>

          {/* Social Media and QR Codes */}
          <div className="flex flex-col items-start gap-6">
            <h3 className="text-lg font-medium">Social</h3>
            <div className="flex space-x-4">
              {[FaFacebook, FaTwitter, FaYoutube, FaLinkedin, FaInstagram].map((Icon, i) => (
                <a key={i} href="#" className="hover:text-blue-300 transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex gap-4">
                <Image src="/QRcode.svg" alt="QR code" width={70} height={65} />
                <Image src="/GooglePlay.svg" alt="Google Play" width={150} height={50} />
              </div>
              <div className="flex gap-4">
                <Image src="/QRcode.svg" alt="QR code" width={70} height={65} />
                <Image src="/AppleStore.svg" alt="App Store" width={150} height={50} />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-4">
            <span>© {new Date().getFullYear()} <span className='text-primary'>JAFOK</span>. All rights reserved.</span>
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
