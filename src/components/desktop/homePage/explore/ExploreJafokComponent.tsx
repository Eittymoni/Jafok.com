import Image from 'next/image'
import React from 'react'
import ExploreCarousel from './exploreCarosal/ExploreCarosal'

import { SlPlane } from 'react-icons/sl'
import Button from '@/components/ui/button/Button'
import FlightInputTakeoff from '@/components/ui/FlightInputTakeoff/FlightInputTakeoff'



const ExploreJafokComponent: React.FC = () => {
    return (
        <div className='py-10 bg-gradient-to-b from-[rgba(255,255,255,0.14)] to-primary'>
            <div className="container mx-auto">
                <div className=" flex flex-col justify-center items-center">
                    <FlightInputTakeoff/>
                    <Image
                        src="/ExploreWithJafok.svg"
                        alt="explore_jafok"
                        width={400}
                        height={35}
                        draggable={false}
                    />
                </div>
                <div className="pt-5 flex md:flex-row flex-col items-center justify-around gap-4 ">
                    <div className="md:w-96 w-full">
                        <div className='mb-6'>
                            <p className="text-primary text-3xl font-black mb-0">
                                up to
                            </p>
                            <p className=" text-secondary text-5xl font-black leading-none pl-2 ">
                                15% is yours!
                            </p>

                            <p className=" text-base text-secondary leading-relaxed pl-2 ">
                                just book a trip and explore the world
                            </p>
                        </div>
                        <div className="bg-secondary flex items-center justify-between p-2 ">
                            <h2 className="text-white uppercase text-lg font-semibold tracking-wider">
                                Paris
                            </h2>
                            <div className="flex gap-2">
                                <SlPlane className="h-6 w-6 text-primary" />
                                <SlPlane className="h-6 w-6 text-white" />
                            </div>
                        </div>
                        <p className="text-base text-secondary pt-3 pb-3">
                            Discover and book unique experiences  <strong>Paris</strong> hosted by local
                            experts. Find one-of-a-kind activities hosted by local experts
                            in <strong>Praris</strong>.
                        </p>
                        <Button
                            className='px-6 py-2 border border-secondary bg-white'
                        >
                            Book Now
                        </Button>
                    </div>

                    <div className="md:w-96 w-full">
                        <ExploreCarousel />
                    </div>
                </div>

            </div>

        </div>
    )
}

export default ExploreJafokComponent
