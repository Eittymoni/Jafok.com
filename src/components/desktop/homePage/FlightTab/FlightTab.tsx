'use client'
import FlightInputLand from '@/components/ui/FlightInputLand/FlightInputLand';
import FlightInputTakeoff from '@/components/ui/FlightInputTakeoff/FlightInputTakeoff';
import React, { useState } from 'react';

const FlightTab: React.FC = () => {
    const [activeTab, setActiveTab] = useState('oneway');

    return (
        <div>
            <div
                className={`${activeTab !== 'multicity' ? 'bg-white' : 'bg-secondary'} rounded-t-3xl w-fit flex items-center`}
                style={{
                    clipPath: 'polygon(0 0, 90% 0, 100% 100%, 0% 100%)',
                }}
            >
                <button
                    onClick={() => setActiveTab('oneway')}
                    className={`${activeTab === 'oneway' ? 'text-white bg-secondary' : 'text-primary bg-white'} cursor-pointer rounded-t-3xl p-3 px-10 text-sm`}
                    style={{
                        clipPath: 'polygon(0 0, 85% 0, 100% 100%, 0% 100%)',
                    }}
                >
                    Oneway / Round Trip
                </button>
                <button
                    onClick={() => setActiveTab('multicity')}
                    className={`p-3 px-10 text-sm cursor-pointer ${activeTab !== 'multicity' ? 'text-primary bg-white' : 'bg-secondary text-white'}`}
                    style={{
                        clipPath: 'polygon(0 0, 90% 0, 100% 100%, 0% 100%)',
                    }}
                >
                    Multicity
                </button>
            </div>
            <div className={`${activeTab === 'oneway' ? 'bg-secondary' : 'bg-white'} rounded-b-4xl rounded-tr-3xl`}>
                {
                    activeTab === 'oneway' ?
                        <div className='bg-white pb-10 border border-primary rounded-3xl p-4 grid grid-cols-5 gap-x-2'>
                            <FlightInputTakeoff />
                            <FlightInputLand />
                        </div> :
                        <div className='bg-white pb-10 border border-primary rounded-3xl p-4 grid grid-cols-5 gap-x-2'>
                            <FlightInputTakeoff />
                        </div>
                }
            </div>
        </div>
    );
};

export default FlightTab;