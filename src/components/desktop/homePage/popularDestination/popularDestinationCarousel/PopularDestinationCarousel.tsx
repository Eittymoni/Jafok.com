

"use client";

import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import './PopularDestinationCarousel.css';
import Image from 'next/image';


export default function PopularDestinationCarousel() {
    return (
        <>
            <Swiper
                effect={'coverflow'}
                grabCursor={true}
                centeredSlides={true}
                slidesPerView={'auto'}
                initialSlide={4}
                coverflowEffect={{
                    rotate: 50,
                    stretch: 2,
                    depth: 100,
                    modifier: 1,
                    slideShadows: true,
                }}
                pagination={false}
                modules={[EffectCoverflow, Pagination]}
                className="mySwiper"
            >
                <SwiperSlide>
                    <Image src="/nature.jpg" alt='Destination' height={400} width={1000}/>
                </SwiperSlide>
                <SwiperSlide>
      <Image src="/nature-3.jpg" alt='Destination' height={400} width={1000}/>
                </SwiperSlide>
                <SwiperSlide>
                     <Image src="/nature-2.jpg" alt='Destination' height={400} width={1000}/>
                </SwiperSlide>
                <SwiperSlide>
                       <Image src="/nature-4.jpg" alt='Destination' height={400} width={1000}/>
                </SwiperSlide>
                <SwiperSlide>
                   <Image src="/nature-5.jpg" alt='Destination' height={400} width={1000}/>
                </SwiperSlide>
                <SwiperSlide>
                      <Image src="/nature.jpg" alt='Destination' height={400} width={1000}/>
                </SwiperSlide>
                <SwiperSlide>
                            <Image src="/nature-2.jpg" alt='Destination' height={400} width={1000}/>
                </SwiperSlide>
                <SwiperSlide>
                     <Image src="/nature-4.jpg" alt='Destination' height={400} width={1000}/>
                </SwiperSlide>
                <SwiperSlide>
                   <Image src="/nature-3.jpg" alt='Destination' height={400} width={1000}/>
                </SwiperSlide>
            </Swiper>
        </>
    );
}
