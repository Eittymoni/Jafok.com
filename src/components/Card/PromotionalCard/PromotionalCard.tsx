import { IPromotionalCard } from '@/components/desktop/homePage/PromotionalCardsCarousel/PromotionalCardsCarousel.inteface';
import Image from 'next/image';
import React from 'react';

interface IPromotional {
    card: IPromotionalCard
}

const PromotionalCard: React.FC<IPromotional> = ({ card }) => {
    return (
        <div className="px-2" key={card.title}>
            <div className="group relative rounded-xl overflow-hidden text-white h-32 transform transition-transform duration-300">
                <Image
                    src={card.image}
                    alt={card.title}
                    width={200}
                    height={195}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-2"
                    loading="lazy"
                />
                <div className="absolute bottom-1 bg-black opacity-50 left-0 right-0 text-white text-center text-2xl font-bold px-2 py-1 rounded-b-xl z-10 bg-opacity-50">
                    {card.title}
                </div>
            </div>
        </div>
    );
};

export default PromotionalCard;