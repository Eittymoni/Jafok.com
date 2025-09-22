import { ITourPackage } from '@/components/desktop/homePage/tourPackages/tourepackage.interface';
import { Rating } from '@mui/material';
import Image from 'next/image';
import React from 'react';

interface TourPackageCardInterface {
    data: ITourPackage
}

const TourPackageCard: React.FC<TourPackageCardInterface> = ({ data }) => {
    return (
        <div className="bg-white rounded-md shadow overflow-hidden transform hover:scale-105 transition-transform duration-300 cursor-pointer">

            <div className="relative h-64 w-full">
                <Image
                    src={data.image}
                    alt={data.name}
                    fill
                    className="object-cover"
                />
            </div>

            {/* Content */}
            <div className="p-3">
                <h3 className="text-xl font-medium text-black mb-2 text-center">
                    {data.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center justify-center space-x-2">
                    <div className="flex">
                        <Rating
                            name="half-rating"
                            value={3.5}
                            precision={0.5}
                            readOnly
                            size='small'
                        />

                    </div>
                    <span className="text-gray-500 text-sm">
                        ({data.reviewCount})
                    </span>
                </div>
            </div>
        </div>
    );
};

export default TourPackageCard;