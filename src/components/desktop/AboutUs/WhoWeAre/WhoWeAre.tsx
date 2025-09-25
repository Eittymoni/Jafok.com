import Image from 'next/image'
import React from 'react'

const WhoWeAre: React.FC = () => {
    return (
        <div className='py-15'>
            <div className="container mx-auto ">
                <div className="md:max-w-5xl mx-auto md:flex gap-4 px-2 w-full ">
                    {/* who We are card */}
                    <div className="md:w-1/2 px-2 w-full">
                        <h3 className=' text-primary text-lg font-medium leading-[146.523%] tracking-[18.78px] pb-4'>Who We Are</h3>
                        <h1 className='text-secondary md:text-5xl text-2xl font-normal leading-[100%] pb-5'>Who We Are</h1>
                        <p className='text-[#6C6C6C]  text-base font-normal leading-[170.023%]'>Welcome to <span className='font-semibold'>JAFOK</span> - your trusted partner for seamless and unforgettable journeys.</p>

                        <p className='text-[#6C6C6C]  text-base font-normal leading-[170.023%] pt-3'> We are a <span className='font-semibold'>complete tour & travel company,</span> built with the vision of making global travel easier, more affordable, and more enjoyable for everyone. From visas to flights, tours to activities, and even travel insurance, we bring everything you need under one platform.</p>

                        <p className='text-[#6C6C6C]  text-base font-normal leading-[170.023%] pt-3'> Launching on <span className='font-semibold'>19th December 2025,</span> Jafok is here to redefine the travel experience for modern travelers who seek convenience, reliability, and memorable adventures. </p>
                        <div className="pt-3">
                            <Image src="/flight2.svg"
                                alt='Who we Are'
                                height={0}
                                width={0}
                                className='h-auto w-full '
                            />
                        </div>


                    </div>
                    {/* waht we do card */}
                    <div className="md:w-1/2 md:mt-25 mt-5 px-2  w-full ">
                        <h3 className=' text-primary text-lg font-medium leading-[146.523%] tracking-[18.78px] pb-4'>What We Do</h3>
                        <h1 className='text-secondary md:text-5xl text-2xl font-normal leading-[100%] pb-5'>What We Do</h1>
                        <p className='text-[#6C6C6C]  text-base font-normal leading-[170.023%]'>At <span className='font-semibold'>Jafok</span>, we simplify the travel process by offering a <span className='font-semibold'>
                            one-stop solution </span> for all your needs:</p>

                        <ul className="list-disc pl-5 list-inside text-[#6C6C6C] text-base font-normal leading-[170.023%] pt-5 space-y-3">
                            <li> <span className='font-semibold'>Visa Processing</span> – Fast, reliable, and hassle-free visa services.</li>
                            <li > <span className='font-semibold'>Air Tickets</span> – Affordable and flexible flight booking options worldwide.</li>
                            <li className=''><span className='font-semibold'>Tours & Activities</span>  – Handpicked experiences, adventure tours, and cultural activities.</li>
                            <li><span className='font-semibold'>Travel Insurance</span> – Secure and worry-free journeys with comprehensive coverage.</li>

                        </ul>
                        <p className='text-[#6C6C6C]  text-base font-normal leading-[170.023%] pt-5'>Whether it’s a family vacation, business trip, or solo adventure – Jafok ensures your journey is smooth from start to finish.</p>
                        <div className="pt-3">
                            <Image src="/flight3.svg"
                                alt='What we do'
                                height={0}
                                width={0}
                                className='h-auto w-full '

                            />

                        </div>
                    </div>
                </div>


            </div>


        </div>
    )
}

export default WhoWeAre