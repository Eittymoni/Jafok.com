import React from 'react';
import Image from 'next/image';
import { FaFacebook, FaLinkedin, FaTwitter, FaYoutube } from 'react-icons/fa';
import { FaInstagram } from 'react-icons/fa6';
import SubscribeNewsletters from '@/shared/desktop/footer/subscribeNewsletters/SubscribeNewsletters';

const MobileFooter:React.FC = () => {
    return (
        <footer className=" relative mt-20">
            <div
                className="relative py-10 mobileFooter-bg "
        
            >
            </div>

            <div className=" absolute z-10 mx-auto px-10 bg-[#0A142F] top-10 py-5 w-full text-white ">
                <div className=" -mt-30">
                 <SubscribeNewsletters/>
                </div>


                <div className="pt-10">
                    {/* Logo and IATA Section */}

                    <div className=" flex items-center justify-center">
                        <Image
                           src="/logowhite.svg"
                            alt="JAFOX Logo"
                            width={80}
                            height={45}
                            className="h-16 w-auto"
                        />
                        <Image
                            src="/IATA.svg"
                            alt="iata Logo"
                            width={45}
                            height={35}
                            className="h-12 w-auto"
                        />
                    </div>
               {/* Products Column */}
                    <div className="">
                        <h3 className="text-lg font-semibold mb-4 text-white">Products</h3>
                        <div className=" flex justify-between items-center">
                            <div className="">
                                <p> <a href="#" className="hover:text-blue-400 transition-colors text-base font-light text-[#CED0D5] ">Flight</a></p>

                                <p><a href="#" className="hover:text-blue-400 transition-colors text-base font-light text-[#CED0D5] ">Insurance</a></p>
                            </div>

                            <div className="">
                                <p><a href="#" className="hover:text-blue-400 transition-colors text-base font-light text-[#CED0D5] ">Hotel</a></p>

                                <p><a href="#" className="hover:text-blue-400 transition-colors text-base font-light text-[#CED0D5] ">Activity</a></p>

                            </div>

                            <div className="">
                                <p><a href="#" className="hover:text-blue-400 transition-colors text-base font-light text-[#CED0D5] ">Visa</a></p>
                            </div>
                        </div>
                    </div>

                    {/* Social Media and QR Codes */}
                    <div className=" pt-6">
                        <h3 className="text-xl font-semibold mb-4 text-white">Social</h3>
                        <div className="flex space-x-4 mb-6">
                            {[FaFacebook, FaTwitter, FaYoutube, FaLinkedin, FaInstagram].map((Icon, i) => (
                                <a key={i} href="#" className="text-white hover:text-blue-300 transition-colors">
                                    <Icon size={24} />
                                </a>
                            ))}
                        </div>
                        {/* Contact Us Column */}
                        <div className=" pt-3">
                            <h3 className="text-xl font-semibold mb-4 text-white">Contact Us</h3>
                            <div className="flex gap-4">
                                <h3 className='text-[#D1CFCF] text-base'>+880 1xxx-xxxxxx</h3>
                                <h3 className='text-[#D1CFCF] text-base'>user@gmail.com</h3>
                            </div>
                            <h2 className='pt-3 text-xl font-semibold mb-4 text-white'>Payment Methods:</h2>
                            <div className="mt-3 flex gap-4 ">
                                <Image src="/Mastercard.svg" alt="Mastercard" width={50} height={32} />
                                               <Image src="/AmazonPay.svg" alt="Amazon" width={50} height={32} />
                                               <Image src="/Stripe.svg" alt="Stripe" width={50} height={32} />
                                               <Image src="/Maestro.svg" alt="Maestro" width={50} height={32} />
                                               <Image src="/Amex.svg" alt="Amex" width={50} height={32} />
                                               <Image src="/PayPal.svg" alt="PayPal" width={50} height={32} />
                            </div>
                        </div>
                        {/* QR Codes */}
                        <div className="pt-3">
                            <h2 className='pt-3 text-xl font-semibold mb-4 text-white'>Get Mobile App:</h2>

                            <div className="flex flex-row gap-4">
                            <div className="flex ">
                                           <Image src="/QRcode.svg" alt="QR code" width={35} height={35} />
                                           <Image src="/GooglePlay.svg" alt="Google Play" width={85} height={30} />
                                         </div>
                                         <div className="flex ">
                                           <Image src="/QRcode.svg" alt="QR code" width={35} height={35} />
                                           <Image src="/AppleStore.svg" alt="App Store" width={85} height={30} />
                                         </div>
                            </div>
                        </div>

                    </div>
                </div>

                
                {/* Learn More Column */}
                <div className=" pt-3 pb-5">
                    <h3 className="text-lg font-semibold mb-4 text-white">Learn More</h3>
                    <ul className=" flex gap-4 text-sm text-[#D1CFCF]">
                        <li><a href="#" className="hover:text-blue-400 transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-blue-400 transition-colors">How to Book</a></li>
                        <li><a href="#" className="hover:text-blue-400 transition-colors">Help Centre</a></li>
                        <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    );
};

export default MobileFooter;
