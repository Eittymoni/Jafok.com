import React from 'react';
import { FaYoutubeSquare } from 'react-icons/fa';
import { MdOutlineLuggage } from 'react-icons/md';
import { PiForkKnifeBold } from 'react-icons/pi';


const FlightLogo:React.FC = () => {
  return (
     <div className=" mb-3 flex gap-4">
          <div className="flex items-center gap-2">      
            <div>
              <h2 className="text-red-600 font-bold text-lg">Emirates</h2>
              <p className="text-sm text-blue-500">Emirates</p>
            </div>
          </div>
            {/* Baggage & Meal Info */}
            <div className="flex items-center gap-3 px-3 py-1 border border-gray-300 rounded-full  ">
              <div className="flex items-center gap-1">
                <MdOutlineLuggage  /> 
                <p className='text-xs font-semibold'>30kg</p>
              </div>
              
              <div className="flex items-center gap-2">
                <PiForkKnifeBold  />
                <FaYoutubeSquare />
                <p className="text-xs font-semibold ">+2</p>
              </div>
            </div>
        
        </div>
  );
}

export default FlightLogo;
