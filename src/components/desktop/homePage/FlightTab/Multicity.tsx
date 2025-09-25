import FlightInputLand from '@/components/ui/FlightInputLand/FlightInputLand';
import FlightInputTakeoff from '@/components/ui/FlightInputTakeoff/FlightInputTakeoff';
import React from 'react';

const Multicity: React.FC = () => {
    return (
        <div className='bg-white pb-10 border border-primary rounded-3xl p-4 grid grid-cols-5 gap-x-2'>
            <FlightInputTakeoff />
            <FlightInputLand />
        </div>
    );
};

export default Multicity;