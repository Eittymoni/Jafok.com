import React from 'react'
import Image from 'next/image'

const WhoWeAre: React.FC = () => {
    return (
        <div>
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
    )
}

export default WhoWeAre
