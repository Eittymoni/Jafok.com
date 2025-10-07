import Button from '@/components/ui/button/Button'
import Image from 'next/image'
import React from 'react'
import "./ourVision.css"

const OurVision: React.FC = () => {
    return (
        <div className=' container mx-auto'>
            <div className="lg:max-w-5xl w-full mx-auto  gap-4  ">

                <div className="lg:mr-50 md:mr-0 ourVision-bg  relative flex flex-col justify-center items-center  px-4 md:flex md:flex-col md:justify-between md:items-center max-[730px]:bg-none">
                    <div className="ourVisionCurve  relative lg:absolute lg:-right-40 lg:top-1/2 lg:-translate-y-1/2 flex justify-center items-center">
                        <Image
                            src="/flight3.svg"
                            alt='Our Story'
                            width={0}
                            height={0}
                            className="ourVisionCurve-img" />
                    </div>

                    <div className=" lg:absolute top-1/2  -translate-y-1/2 left-2 mt-25 md:mt-0">
                        <div className="max-w-md mx-auto px-2 ">
                            <div className="max-w-md mx-auto px-2 md:-mt-32">
                                <h2 className='font-normal leading-normal text-3xl text-secondary pb-5'>Our Vision</h2>
                            </div>

                            <p className='text-base text-[#737373] font-normal leading-[140%] pb-5'>To become the <span className='font-semibold'>most trusted and preferred B2C travel brand</span> in Asia, offering travelers not just services but complete experiences – affordable, reliable, and memorable.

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

export default OurVision