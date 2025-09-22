import React from 'react';
import Image from 'next/image';
import ourSvg from '../../../../../public/Our.svg'
import { ITourPackage } from './tourepackage.interface';
import TourPackageCard from '@/components/Card/TourPackageCard/TourPackageCard';


const TourPackages: React.FC = () => {
  const tourPackages: ITourPackage[] = [
    {
      id: 1,
      name: 'Paris',
      image: '/nature.jpg',
      rating: 5,
      reviewCount: 2540
    },
    {
      id: 2,
      name: 'London',
      image: '/nature-2.jpg',
      rating: 5,
      reviewCount: 2540
    },
    {
      id: 3,
      name: 'Singapore',
      image: '/nature-3.jpg',
      rating: 4,
      reviewCount: 2540
    },
    {
      id: 4,
      name: 'Dubai',
      image: '/nature-4.jpg',
      rating: 5,
      reviewCount: 2540
    }
  ];


  return (
    <div className="bg-[#EDEDED] py-10 px-4">
      <div className="container mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex flex-col justify-center items-center mb-4">
            <Image
              src={ourSvg}
              alt='our'
              height={60}
              width={110}
            />
            <h1 className="text-5xl font-extrabold">
              <span className="text-primary">TOUR</span>
              <span className="text-secondary"> PACKAGES</span>
            </h1>
          </div>
          <p className="text-secondary text-base max-w-2xl mx-auto leading-relaxed">
            Turn your travel dreams into reality with <span className='text-primary'>Jafok</span> ! Explore endless tour packages and enjoy unbeatable deals on international holidays. Your perfect getaway starts here.
          </p>
        </div>

        {/* Tour Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-5">
          {
            tourPackages.map((pkg) => (
              <TourPackageCard
                key={pkg.id}
                data={pkg}
              />
            ))
          }
        </div>
      </div>
    </div>
  );
};

export default TourPackages;
