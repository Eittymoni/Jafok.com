import CustomDatePicker from '@/components/ui/CustomDatepicker/CustomDatepicker';
import FlightInputLand from '@/components/ui/FlightInputLand/FlightInputLand';
import FlightInputTakeoff from '@/components/ui/FlightInputTakeoff/FlightInputTakeoff';
import TravellerClass from '@/components/ui/TravellerClass/TravellerClass';
import React from 'react';
import { IoIosSearch } from 'react-icons/io';

const OneWay: React.FC = () => {
    return (
        <div className='bg-white pb-10 border relative border-primary rounded-3xl p-4 grid grid-cols-5 gap-x-2'>
            <FlightInputTakeoff />
            <FlightInputLand />
            <CustomDatePicker
                label='DEPARTURE DATE'
                format="DD | MMM ddd YYYY"
            />
            <CustomDatePicker
                label='RETURN DATE'
                format="DD | MMM ddd YYYY"
            />
            <TravellerClass />
            <div className='absolute flex items-center justify-center -bottom-6 w-full'>
                <button
                    type='submit'
                    className='bg-primary pl-5 pr-2 py-2 rounded-lg text-white flex items-center cursor-pointer'
                >
                    Search Flights
                    <IoIosSearch className='bg-sky-300 ml-2 p-1.5 text-3xl rounded' />
                </button>
            </div>
        </div>
    );
};

export default OneWay;