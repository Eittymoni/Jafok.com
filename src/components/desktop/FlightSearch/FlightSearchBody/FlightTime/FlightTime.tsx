import React from 'react'

const FlightTime: React.FC = () => {
    return (
        <div className="flex items-center justify-between gap-4 pt-5">
            <div className="">
                <h2 className='text-sm text-secondary pb-2'>09:30 AM</h2>
                <p className='text-base text-secondary font-semibold'>DAC</p>
            </div>
            <div className="flex-1 flex flex-col items-center px-4  ">

                <div className="text-xs text-primary mb-2">1 Stop</div>
                <div className="w-full border-t-2 border-dashed border-black ">

                </div>
                <div className="text-xs text-black mt-2">1h 20m</div>
            </div>
            <div className="">
                <h2 className='text-sm text-secondary pb-2'>11:45 AM</h2>
                <p className='text-base text-secondary font-semibold'>DXB</p>
            </div>
        </div>

    )
}

export default FlightTime
