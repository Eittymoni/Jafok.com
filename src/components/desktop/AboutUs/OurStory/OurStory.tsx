import Button from '@/components/ui/button/Button'
import Image from 'next/image'
import React from 'react'

const OurStory: React.FC = () => {
    return (
        <div className='py-10 container mx-auto'>
            <div className="lg:max-w-5xl w-full mx-auto  gap-4 md:py-10 py-0 ">

                <div className="lg:ml-50 md:ml-0 ourStory-bg  relative px-4 md:flex md:flex-col md:justify-between md:items-center max-[730px]:bg-none">
                    <Image src="/ourStory.svg"
                        alt='Our Story'
                        width={550}
                        height={530}
                        className=' relative w-[350px] h-[300px] md:[450px] md:[480px] lg:w-[550px] lg:h-[530px] lg:absolute lg:-left-52 lg:top-1/2 lg:-translate-y-1/2'
             />
                    <div className=" lg:absolute top-1/2  -translate-y-1/2 right-1 mt-40 md:mt-0">
                        <div className="max-w-md mx-auto px-2 ">
                            <h2 className='font-normal leading-normal text-3xl text-secondary pb-5'>Our Story</h2>
                            <p className='text-base text-[#737373] font-normal leading-[140%] pb-5'>The idea of <span className='font-semibold'>Jafok </span> was born from a passion for travel and the belief that every journey should be simple, stress-free, and inspiring. Starting our operations on <span className='font-semibold'>19th December 2025,</span> we are set to expand our footprint with innovative services, exceptional customer care, and a commitment to delivering <span className='font-semibold'>“Travel Made Easy.”</span>
                            </p>
                            <Button className=' px-4 py-2 text-white bg-secondary text-sm rounded-md'>
                                Read More
                            </Button>
                        </div>

                    </div>

                </div>

            </div>


        </div>
    )
}

export default OurStory