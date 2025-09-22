import { IPromotionalCard } from '@/components/desktop/homePage/PromotionalCardsCarousel/PromotionalCardsCarousel.inteface';
import Image from 'next/image';
import React from 'react';

interface IPromotional {
    card: IPromotionalCard
}

const PromotionalCard: React.FC<IPromotional> = ({ card }) => {
    return (
        <div className="px-2" key={card.title}>
            <div className="group relative rounded-md overflow-hidden text-white h-32 transform transition-transform duration-300">
                <Image
                    src={card.image}
                    alt={card.title}
                    width={200}
                    height={195}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-2"
                    loading="lazy"
                />
                <div className="absolute bottom-0 bg-black/75 left-0 right-0 text-white text-center px-2 py-3 rounded-b-md z-10">
                    {card.title}
                </div>
            </div>
        </div>
    );
};

export default PromotionalCard;