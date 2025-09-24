import Image from 'next/image'
import React from 'react'

const WhereWeAre: React.FC = () => {
    return (
        <div className='bg-[#F1F1F1] py-10'>
            <div className=" container mx-auto md:flex  space-y-3 justify-between px-4">
                <div className="md:w-1/2 w-full flex flex-col justify-center ">
                    <h1 className='text-secondary md:text-5xl text-2xl font-normal leading-[100%] pb-5'>Where We Are</h1>
                    <p className='text-[#6C6C6C]  text-base font-normal leading-[170.023%]'>We’re starting strong across multiple destinations <span className='font-semibold'>– Nepal, Bangladesh, India, Cambodia, Thailand, UAE, </span>  and <span className='font-semibold'>Singapore</span>. Our growing presence ensures that no matter where your journey begins, Jafok is right there with you.
                    </p>
                </div>

                <div className="md:w-1/2 w-full">
                    <Image src="/WhereWeAre.svg"
                        alt='Where We Are'
                        width={0}
                        height={0}
                        className='h-auto w-full'
                    />
                </div>

            </div>

        </div>
    )
}

export default WhereWeAre
