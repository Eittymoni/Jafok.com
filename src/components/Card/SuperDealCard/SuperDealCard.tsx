import { ISuperDeal } from '@/components/mobile/homePage/suparDeal/superdeal.interface';
import Button from '@/components/ui/button/Button';
import Image from 'next/image';
import React from 'react';
import { FaAnglesDown } from 'react-icons/fa6';

interface SuperDealInterface {
    data: ISuperDeal
}

const SuperDealCard: React.FC<SuperDealInterface> = ({ data }) => {
    return (
        <div>
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-2xl">
                <Image
                    src={data.image}
                    alt={`${data.title} - ${data.subtitle}`}
                    fill
                    className="object-cover"
                />

                {/* Gradient overlay */}
                {/* <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" /> */}

                {/* Text overlay */}
                <div className="absolute inset-0 text-center pt-10 text-white px-4">
                    <h1 className="text-xl font-extrabold ">
                        {data.title}
                    </h1>
                    <h2 className="text-xl font-extrabold  text-secondary">
                        {data.subtitle}
                    </h2>
                    <div className=" flex flex-col justify-center items-center mt-50 ">
                        <Button
                            className='bg-primary text-white px-2 py-1 rounded-md text-base flex items-center gap-1 hover:bg-primary/10 transition' >
                            See More
                            <FaAnglesDown />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SuperDealCard;