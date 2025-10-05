import FlightFare from '@/components/desktop/FlightSearch/FlightSearchBody/FlightFare/FlightFare';
import FlightDetails from '@/components/desktop/FlightSearch/FlightSearchBody/FlightLogo/FlightDetails/FlightDetails';
import FlightLogo from '@/components/desktop/FlightSearch/FlightSearchBody/FlightLogo/FlightLogo';
import FlightTime from '@/components/desktop/FlightSearch/FlightSearchBody/FlightTime/FlightTime';
import Location from '@/components/desktop/FlightSearch/FlightSearchBody/Location/Location';
import React from 'react';

const FlightSearchCard: React.FC = () => {
  return (

    <div className="w-full max-w-4xl mx-auto pt-10 ">
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 relative">
        {/* flight logo */}

        <div className="flex justify-between gap-4 pb-10 ">
          <div className="w-4/5">
            <FlightLogo />

            {/* location */}
            <Location />

            {/* flight time */}
            <FlightTime />

          </div>

          <div className="w-1/5">

            {/* Flight Fare */}
            <FlightFare />
          </div>

        </div>
        {/* flight details button  */}
        <div className=" absolute bottom-0 left-1/2 transform -translate-x-1/2">

          <FlightDetails />
        </div>
      </div>
    </div>
  );
}

export default FlightSearchCard;
