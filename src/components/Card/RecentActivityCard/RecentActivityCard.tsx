import { IRecentActivityCarousel } from '@/components/mobile/homePage/recentActivities/activitiesCarousel/activityCarousel.interface';
import Button from '@/components/ui/button/Button';
import Image from 'next/image';
import React from 'react';
import { FaArrowUp } from 'react-icons/fa';

interface RecentActivityInterface {
    data: IRecentActivityCarousel
}

const RecentActivityCard: React.FC<RecentActivityInterface> = ({ data }) => {
    return (
        <div className="px-2 relative pb-2">
            <div className="bg-white rounded-lg border border-primary h-full">

                {/* Image section */}
                <div className="relative h-32 w-full rounded-t-lg overflow-hidden">
                    <Image
                        src={data.image}
                        alt={data.title}
                        fill
                        className="object-cover brightness-75"
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 flex items-center justify-center px-2 bg-black/50 ">
                        <h2 className="text-base text-white leading-[123%] tracking-[-0.04em] bg-black/50 p-1 rounded-md text-center">
                            Get <span className="font-bold">Complimentary Hotel Stay</span> with Flight Booking.
                        </h2>
                    </div>
                </div>

                <div className="pt-4 px-4 pb-6">
                    <p className="text-sm text-secondary tracking-[-0.04em]">
                        Stopover opportunity in <span className="font-bold">Paris</span> with{' '}
                        <span className="font-bold">Turkish Airlines</span>
                    </p>
                </div>
            </div>

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-50">
                <Button className='px-2 py-1 flex bg-[#FFBA00] gap-1 rounded-md text-[10px]'>
                    <FaArrowUp className="rotate-45" />
                    Learn More
                </Button>
            </div>
        </div>
    );
};

export default RecentActivityCard;