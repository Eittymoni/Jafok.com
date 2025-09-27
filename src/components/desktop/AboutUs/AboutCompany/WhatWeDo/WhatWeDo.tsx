import React from 'react'
import Image from 'next/image'

const WhatWeDo: React.FC = () => {
    return (
        <div>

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

    )
}

export default WhatWeDo
