import Image from 'next/image';
import React from 'react';
import { IExclusiveOffer } from './exclusiveOffer.interface';

const ExcluesiveOfferCard: React.FC<IExclusiveOffer> = ({ card }) => {
    return (
        <div
            className="relative group h-60 md:h-64 bg-gray-900 rounded-lg overflow-hidden shadow-lg"
        >
            <div className="w-full h-full transform transition-transform duration-300 group-hover:scale-105">
                <Image
                    src={card.img}
                    alt={card.title}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover opacity-75 group-hover:opacity-50 transition-opacity duration-300"
                    loading="lazy"
                />
            </div>
            <div className="absolute inset-0 flex flex-col justify-center items-center p-4">
                <p className="text-primary text-xs font-semibold uppercase tracking-wide">
                    {card.subtitle}
                </p>
                <h3 className="text-white text-lg font-bold mt-1 leading-tight">
                    {card.title}
                </h3>
            </div>
        </div>
    );
};

export default ExcluesiveOfferCard;