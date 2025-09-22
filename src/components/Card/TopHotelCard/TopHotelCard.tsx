'use client'

import { ITopHotel } from '@/components/mobile/homePage/topHotel/tophotel.interface';
import Button from '@/components/ui/button/Button';
import Image from 'next/image';
import React, { useState } from 'react';
import { FaArrowUp, FaHeart, FaRegHeart } from 'react-icons/fa';
import { IoIosStar } from 'react-icons/io';

interface TopHotelInterface {
    data: ITopHotel
}

const TopHotelCard: React.FC<TopHotelInterface> = ({ data }) => {
    const [isFavorite, setIsFavorite] = useState(data.isFavorite || false);
    return (
        <div className="bg-white rounded-xl shadow-md border border-gray-200 relative">
            <div className="relative h-40 w-full">
                <Image
                    src={data.image}
                    alt={data.name}
                    fill
                    className="object-cover rounded-xl"
                />
                <div
                    className="absolute bottom-1 right-2 cursor-pointer text-xl text-white drop-shadow"
                    onClick={() => setIsFavorite(!isFavorite)}
                >
                    {isFavorite ? <FaHeart className="text-red-600" /> : <FaRegHeart />}
                </div>
                <div className="absolute top-0 left-0 bg-blue-900 text-white text-xs font-semibold px-2 py-1 rounded-tl-xl rounded-br-xl">
                    {data.name}
                </div>
            </div>

            <div className="p-4">
                <p className="text-sm text-gray-700 mb-1">{data.address}</p>

                <div className="flex items-center space-x-1 mb-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <span
                            key={i}
                            className={`text-yellow-400 ${i < data.rating ? 'opacity-100' : 'opacity-30'
                                }`}
                        >
                            <IoIosStar />
                        </span>
                    ))}
                    <span className="text-sm text-gray-500">({data.reviews})</span>
                </div>

                <div className="mb-2">
                    <h3 className="line-through text-gray-400 text-sm mr-2">
                        {data.originalPrice} BDT
                    </h3>
                    <span className="text-red-600 font-bold text-lg">
                        {data.discountedPrice} BDT
                    </span>
                    <span className="text-sm text-gray-600"> /Night</span>
                </div>
            </div>

            {/*  Button*/}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-50">
                <Button className='bg-[#FFBA00] text-black px-2 py-1 rounded-md text-[10px] font-semibold flex items-center gap-1 hover:bg-yellow-500 transition'>
                    <FaArrowUp className="rotate-45" />
                    Book Now
                </Button>
            </div>
        </div>
    );
};

export default TopHotelCard;