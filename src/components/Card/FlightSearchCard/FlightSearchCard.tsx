import FlightFare from '@/components/desktop/FlightSearch/FlightSearchBody/FlightFare/FlightFare';
import FlightLogo from '@/components/desktop/FlightSearch/FlightSearchBody/FlightLogo/FlightLogo';
import FlightTime from '@/components/desktop/FlightSearch/FlightSearchBody/FlightTime/FlightTime';
import Location from '@/components/desktop/FlightSearch/FlightSearchBody/Location/Location';
import React from 'react';

const FlightSearchCard :React.FC = () => {
  return (

    <div className="w-full max-w-4xl mx-auto pt-10 ">
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 ">
        {/* flight logo */}

       <FlightLogo/>

        <div className="flex justify-between gap-4 ">
            <div className="w-2/3">

           {/* location */}

          <Location/>

            {/* flight time */}
            <FlightTime/>

        
            </div>
          
<div className="w-1/3">
 {/* Flight Fare */}
 <FlightFare/>
</div>

         
        </div>

        {/* <div className="mt-6 flex justify-center">
          <button className="bg-gray-900 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
            Flight Details
          </button>
        </div> */}
      </div>
    </div>
  );
}

export default FlightSearchCard;
