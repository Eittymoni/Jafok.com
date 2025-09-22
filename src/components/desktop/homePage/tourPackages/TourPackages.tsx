import React from 'react';
import Image from 'next/image';
import ourSvg from '../../../../../public/Our.svg'

interface TourPackage {
  id: number;
  name: string;
  image: string;
  rating: number;
  reviewCount: number;
}

const TourPackages: React.FC = () => {
  const tourPackages: TourPackage[] = [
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

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`text-lg ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`}
      >
        ★
      </span>
    ));
  };

  return (
    <div className="bg-[#EDEDED] py-10 px-4">
      <div className="container mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex flex-col justify-center items-center mb-4">
            <Image
              placeholder='blur'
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
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 py-5">
          {tourPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative h-64 w-full">
                <Image
                  src={pkg.image}
                  alt={pkg.name}
                  fill
                  className="object-cover"
                />
                {/* Overlay text */}
                {/* <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">{pkg.name}</span>
                </div> */}
              </div>

              {/* Content */}
              <div className="p-3">
                <h3 className="text-3xl font-semibold text-black mb-2 text-center">
                  {pkg.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center justify-center space-x-2">
                  <div className="flex">
                    {renderStars(pkg.rating)}
                  </div>
                  <span className="text-gray-500 text-sm">
                    ({pkg.reviewCount})
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TourPackages;
