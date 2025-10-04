import React from 'react';

const Location: React.FC = () => {
    return (
        <div>
            {/* location, Departure and Arrival airport */}
            <div className="flex  justify-between gap-4">
{/* Departure Airport */}
                <div className="">
                    <h2 className="text-primary text-sm mb-1">Dhaka</h2>
                    <p className="text-secondary font-semibold text-sm  ">Hazrat Shahzalal Airport</p>
                </div>

                {/* Arrival Airport */}

                <div className="">
                    <h2 className="text-primary text-sm mb-1">Dubai</h2>
                    <p className="text-secondary font-semibold text-sm ">CSM Airport</p>
                </div>
            </div>
        </div>
    );
}

export default Location;
