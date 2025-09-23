import Image from 'next/image';
import React from 'react';
import { IExclusiveOffer } from './exclusiveOffer.interface';

const ExcluesiveOfferCard: React.FC<IExclusiveOffer> = ({ card }) => {
    return (
        <div className="relative group h-60 md:h-64 overflow-hidden">
            <Image
                src={card.img}
                alt={card.title}
                width={400}
                height={300}
                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition duration-500"
                loading="lazy"
            />

            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition duration-500"></div>

            <div className="absolute inset-0 flex flex-col justify-center items-center p-4 text-center transform transition duration-500 group-hover:-translate-y-4">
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