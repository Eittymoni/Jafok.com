"use client";

import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";
import { FaLocationArrow } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const tabs = ["Flight", "Hotel", "Visa", "Insurance", "Activity"];

type Card = {
  title: string;
  subtitle: string;
  img: string;
};

const flightCards: Card[] = [
  { title: "Qatar Air", subtitle: "SUPER DEALS", img: "/flight1.svg" },
  { title: "Qatar Air", subtitle: "SUPER DEALS", img: "/flight2.svg" },
  { title: "Qatar Air", subtitle: "SUPER DEALS", img: "/flight3.svg" },
  { title: "Qatar Air", subtitle: "SUPER DEALS", img: "/flight4.svg" },
  { title: "Qatar Air", subtitle: "SUPER DEALS", img: "/flight1.svg" },
];

const hotelCards: Card[] = [
  { title: "Luxury Resort", subtitle: "TOP DEALS", img: "/Paris.svg" },
  { title: "Comfort Inn", subtitle: "TOP DEALS", img: "/offer.svg" },
  { title: "Budget Hotel", subtitle: "TOP DEALS", img: "/flight4.svg" },
  { title: "Boutique Hotel", subtitle: "TOP DEALS", img: "/flight2.svg" },
];

const visaCards: Card[] = [
  { title: "Tourist Visa", subtitle: "QUICK PROCESS", img: "/flight4.svg" },
  { title: "Business Visa", subtitle: "QUICK PROCESS", img: "/flight3.svg" },
  { title: "Student Visa", subtitle: "QUICK PROCESS", img: "/flight2.svg" },
];

const insuranceCards: Card[] = [
  { title: "Travel Insurance", subtitle: "BEST RATES", img: "/flight1.svg" },
  { title: "Health Coverage", subtitle: "BEST RATES", img: "/flight4.svg" },
  { title: "Trip Protection", subtitle: "BEST RATES", img: "/flight2.svg" },
];

const activityCards: Card[] = [
  { title: "City Tours", subtitle: "ADVENTURE", img: "/offer.svg" },
  { title: "Beach Activities", subtitle: "ADVENTURE", img: "/flight4.svg" },
  { title: "Mountain Hiking", subtitle: "ADVENTURE", img: "/flight3.svg" },
  { title: "Cultural Experiences", subtitle: "ADVENTURE", img: "/flight2.svg" },
];

const cardDataMap: { [key: string]: Card[] } = {
  Flight: flightCards,
  Hotel: hotelCards,
  Visa: visaCards,
  Insurance: insuranceCards,
  Activity: activityCards,
};

const ExclusiveOffers: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Flight");
  const cards = cardDataMap[activeTab] || [];

  const tabsContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = () => {
    if (!tabsContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = tabsContainerRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 1);
  };

  const scrollTabs = (direction: "left" | "right") => {
    if (!tabsContainerRef.current) return;
    const scrollAmount = direction === "left" ? -160 : 160;
    tabsContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  useEffect(() => {
    checkScroll();
    if (!tabsContainerRef.current) return;
    tabsContainerRef.current.addEventListener("scroll", checkScroll);
    window.addEventListener("resize", checkScroll);
    return () => {
      if (!tabsContainerRef.current) return;
      tabsContainerRef.current.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  return (
    <div className="w-full  py-10 ">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex justify-center mb-10">
         <Image src="/ExclusiveOffer.svg" alt="Exclusive Offers" width={450} height={96} />
        </div>

        {/* Tabs with Arrows */}
        <div className="relative flex items-center justify-center max-w-3xl mx-auto mb-10">
          {/* Left arrow - show only on mobile */}
          <button
            onClick={() => scrollTabs("left")}
            disabled={!canScrollLeft}
            aria-label="Scroll tabs left"
            className={`absolute left-0 z-20 p-3 rounded-full bg-white shadow-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#3ABFF0] 
              flex md:hidden
              ${canScrollLeft ? "text-gray-700 hover:bg-gray-100" : "text-gray-300 cursor-not-allowed"}`}
          >
            <FiChevronLeft size={22} />
          </button>

          {/* Tabs container */}
          <div
            ref={tabsContainerRef}
            className="flex space-x-5 whitespace-nowrap rounded-full bg-[#00000017] shadow-inner scroll-smooth
              px-16 py-2
              overflow-x-auto sm:overflow-x-auto
              md:overflow-x-visible
              no-scrollbar
            "
            style={{ scrollbarWidth: "none" }}
          >
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`inline-block px-6 py-3 text-sm font-semibold rounded-full whitespace-nowrap transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#3ABFF0] ${
                  activeTab === tab
                    ? "bg-white text-gray-900 shadow-lg"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Right arrow - show only on mobile */}
          <button
            onClick={() => scrollTabs("right")}
            disabled={!canScrollRight}
            aria-label="Scroll tabs right"
            className={`absolute right-0 z-20 p-3 rounded-full bg-white shadow-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#3ABFF0] 
              flex md:hidden
              ${canScrollRight ? "text-gray-700 hover:bg-gray-100" : "text-gray-300 cursor-not-allowed"}`}
          >
            <FiChevronRight size={22} />
          </button>
        </div>

        {/* Cards Grid */}
        <div className="w-full max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 rounded-lg overflow-hidden">
            {cards.length > 0 ? (
              cards.map((card, idx) => (
                <div
                  key={idx}
                  className="relative group h-52 sm:h-60 md:h-64 bg-gray-900 overflow-hidden rounded-lg shadow-lg hover:scale-105 transform transition-transform duration-300"
                >
                  <Image
                    src={card.img}
                    alt={card.title}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover grayscale-50 opacity-75 group-hover:opacity-50 transition-opacity duration-300 rounded-lg"
                    loading="lazy"
                  />

                  <div className="absolute inset-0 flex flex-col justify-between p-4">
                    <div>
                      <p className="text-[#3ABFF0] text-xs font-semibold uppercase tracking-wide">
                        {card.subtitle}
                      </p>
                      <h3 className="text-white text-lg font-bold mt-1 leading-tight">
                        {card.title}
                      </h3>
                    </div>

                    <div className="flex justify-end">
                      <button className="bg-white bg-opacity-25 hover:bg-opacity-40 text-gray-900 px-3 py-1 rounded text-xs font-semibold transition duration-200">
                        View Deal
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-500 text-base sm:text-lg">
                  No data available for {activeTab}.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExclusiveOffers;
