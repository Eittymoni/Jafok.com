'use client';

import Button from '@/components/ui/button/Button';
import React, { useState, useEffect, useRef } from 'react';
import { FaChevronRight } from 'react-icons/fa';
import { FaChevronLeft } from 'react-icons/fa6';

export interface PopularDestinationCarouselItem {
  id: number;
  name: string;
  image: string;
  description?: string;
}

interface PopularDestinationCarouselProps {
  items: PopularDestinationCarouselItem[];
}

const PopularDestinationCarousel: React.FC<PopularDestinationCarouselProps> = ({ items }) => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);
  const [gap, setGap] = useState(215); // ✅ Make gap dynamic

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goToSlide = (index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsTransitioning(false), 300);
    return () => clearTimeout(timer);
  }, [currentIndex]);

  // ✅ Update visibleCount and gap on resize
  useEffect(() => {
    const updateLayout = () => {
      if (window.innerWidth >= 1280) {
        setVisibleCount(5);
        setGap(215);
      } else if (window.innerWidth >= 1024) {
        setVisibleCount(4);
        setGap(190);
      } else if (window.innerWidth >= 768) {
        setVisibleCount(3);
        setGap(160);
      } else {
        setVisibleCount(3);
        setGap(130);
      }
    };

    updateLayout();
    window.addEventListener('resize', updateLayout);

    return () => window.removeEventListener('resize', updateLayout);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) nextSlide();
    else if (touchEndX.current - touchStartX.current > 50) prevSlide();
  };

  const getVisibleCards = () => {
    const cards = [];
    const half = Math.floor(visibleCount / 2);
    for (let i = -half; i <= half; i++) {
      const index = (currentIndex + i + items.length) % items.length;
      cards.push({
        ...items[index],
        position: i,
        isCenter: i === 0
      });
    }
    return cards;
  };

  return (
    <div className="relative w-full flex items-center justify-center pt-10">
      {/* Left Arrow */}
      <Button
        onClick={prevSlide}
        disabled={isTransitioning}
        className="absolute left-4 md:left-8 z-30 w-10 h-10 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:bg-white hover:shadow-xl disabled:opacity-50"
      >
        <FaChevronLeft className="w-5 h-5 text-secondary" />
      </Button>

      {/* Cards */}
      <div
        className="relative flex items-center justify-center w-full h-80 md:h-96"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {getVisibleCards().map((card) => {
          let cardStyle: React.CSSProperties = {};
          const scale = 1 - Math.abs(card.position) * 0.15;

          cardStyle = {
            width: '220px',
            height: '340px',
            transform: `translateX(${card.position * gap}px) scale(${scale}) rotateY(${card.position * -10}deg)`,
            zIndex: 20 - Math.abs(card.position),
            position: 'absolute',
            transition: 'all 0.5s ease-out',
          };

          return (
            <div
              key={`${card.id}-${currentIndex}`}
              className="absolute cursor-pointer"
              style={cardStyle}
              onClick={() =>
                !card.isCenter &&
                goToSlide((currentIndex + card.position + items.length) % items.length)
              }
            >
              <div className="w-full h-full bg-white shadow-2xl relative overflow-hidden rounded-2xl">
                <img src={card.image} alt={card.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white bg-black/30">
                  <h3 className="text-xl font-bold tracking-wider mb-2 z-50 text-white text-center">
                    {card.name}
                  </h3>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Right Arrow */}
      <Button
        onClick={nextSlide}
        disabled={isTransitioning}
        className="absolute right-8 z-30 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:bg-white hover:shadow-xl disabled:opacity-50"
      >
        <FaChevronRight className="w-5 h-5 text-secondary" />
      </Button>
    </div>
  );
};

export default PopularDestinationCarousel;
