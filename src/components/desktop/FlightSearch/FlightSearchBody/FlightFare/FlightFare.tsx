import Button from '@/components/ui/button/Button'
import React from 'react'

const FlightFare: React.FC = () => {
    return (
        <div className="flex flex-col items-end gap-4  ">
            <div className=" text-right ">

                <h3 className="text-sm text-[#0F862D] font-semibold pb-3 ">Lowest Fare</h3>

                <div className="relative inline-block text-primary font-semibold text-base md:text-2xl  ">
                    $600
                    <span className="absolute top-6 -left-1 h-[2px] bg-red-500 w-[130%] -rotate-[15deg] origin-left" ></span>
                </div>
                <h2 className="text-primary md:text-3xl text-lg font-semibold text-right ">$500/Pax</h2>
                <p className="text-secondary text-sm">One Way</p>
            </div>
            <div className="">
            <Button className="bg-secondary text-white md:px-6  px-2  py-1  rounded-lg md:text-sm text-xs font-semibold">
              Choose
            </Button>
            </div>
          
        </div>
    )
}

export default FlightFare
