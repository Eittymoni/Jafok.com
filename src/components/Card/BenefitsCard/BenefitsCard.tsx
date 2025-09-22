import { IBenefits } from '@/components/mobile/homePage/jafokBenefits/benefits.interface';
import Button from '@/components/ui/button/Button';
import Image from 'next/image';
import React from 'react';

interface BenefitsCard {
    data: IBenefits
}

const BenefitsCard: React.FC<BenefitsCard> = ({ data }) => {
    return (
        <div>
            <div className="flex px-4 justify-between items-center gap-4">
                <div className="w-[40%]">
                    <Image
                        src={data.image}
                        alt={data.title}
                        height={150}
                        width={150}
                    />
                </div>
                <div className="w-[5%] flex justify-center items-center">
                    <div className="w-[1px] h-20 bg-secondary" />
                </div>
                <div className="w-[55%] p-4">
                    <h2 className="text-xs text-secondary tracking-[0.66px]" >
                        <span className="text-primary uppercase">JAFOK</span> {data.title}
                    </h2>
                    <p className="text-[10px] tracking-[0.3px] capitalize pt-2">{data.subtitle}</p>
                    <p className="text-[8px] tracking-[0.3px] capitalize pt-2 pb-5">
                        {data.footer.includes('JAFOK') ? (
                            <>
                                Discover more <span className="text-primary">{data.footer}</span>
                            </>
                        ) : (
                            data.footer
                        )}
                    </p>
                    <div className="flex justify-center">
                        <Button
                            className='bg-secondary text-white px-3 py-1 text-xs font-semibold flex items-center gap-1 hover:bg-secondary/90 transition'
                        >
                            Join Us
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BenefitsCard;