import Button from '@/components/ui/button/Button'
import Image from 'next/image'
import React from 'react'
import "./howWeDo.css"

const HowWeDo: React.FC = () => {
    return (
        <div className='pt-15 md:pt-10  container mx-auto'>
            <div className="lg:max-w-5xl w-full mx-auto px-4  ">

                <div className="lg:ml-50 md:ml-0 howWeDo-bg relative flex flex-col justify-center items-center  px-4 md:flex md:flex-col md:justify-between md:items-center max-[730px]:bg-none">

                    <div className="howWeDoCurve relative lg:absolute lg:-left-40 lg:top-1/2 lg:-translate-y-1/2 flex justify-center items-center">
                        <Image
                            src="/flight2.svg"
                            alt="How We Do"
                            width={0}
                            height={0}
                            className="howWeDoCurve-img"
                        />
                    </div>
                    <div className="lg:absolute top-1/2  -translate-y-1/2 right-1 mt-40 md:mt-0 ">
                        <div className="max-w-md mx-auto px-2 md:-mt-32">
                            <h2 className="font-normal leading-normal text-3xl text-secondary pb-5">
                                How We Do It
                            </h2>
                            <p className="text-base text-[#737373] font-normal leading-[140%] pb-5">
                                We combine <span className="font-semibold">technology, expertise, and personalization</span> to create travel solutions that truly fit your needs. Our user-friendly platform allows easy booking, while our dedicated support team ensures that every detail of your trip is perfectly taken care of. At Jafok, travel isn’t just about reaching a destination – it’s about experiencing the journey.
                            </p>
                            <Button className="px-4 py-2 text-white bg-secondary text-sm rounded-md">
                                Read More
                            </Button>
                        </div>
                    </div>

                </div>

            </div>

        </div>
    )
}

export default HowWeDo
