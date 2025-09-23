"use client";

import Image from "next/image";
import React, { useState } from "react";
import Button from "@/components/ui/button/Button";
import ExcluesiveOfferCard from "@/components/Card/ExcluesiveOfferCard";
import { IExclusiveOfferCards } from "./ExclusivOffer.interface";

const tabs = ["Flight", "Hotel", "Visa", "Insurance", "Activity"];


const flightCards: IExclusiveOfferCards[] = [
  { title: "Qatar Air", subtitle: "SUPER DEALS", img: "/flight1.svg" },
  { title: "Qatar Air", subtitle: "SUPER DEALS", img: "/flight2.svg" },
  { title: "Qatar Air", subtitle: "SUPER DEALS", img: "/flight3.svg" },
  { title: "Qatar Air", subtitle: "SUPER DEALS", img: "/flight4.svg" },
  { title: "Qatar Air", subtitle: "SUPER DEALS", img: "/flight1.svg" },
];

const hotelCards: IExclusiveOfferCards[] = [
  { title: "Luxury Resort", subtitle: "TOP DEALS", img: "/Paris.svg" },
  { title: "Comfort Inn", subtitle: "TOP DEALS", img: "/offer.svg" },
  { title: "Budget Hotel", subtitle: "TOP DEALS", img: "/flight4.svg" },
  { title: "Boutique Hotel", subtitle: "TOP DEALS", img: "/flight2.svg" },
];

const visaCards: IExclusiveOfferCards[] = [
  { title: "Tourist Visa", subtitle: "QUICK PROCESS", img: "/flight4.svg" },
  { title: "Business Visa", subtitle: "QUICK PROCESS", img: "/flight3.svg" },
  { title: "Student Visa", subtitle: "QUICK PROCESS", img: "/flight2.svg" },
];

const insuranceCards: IExclusiveOfferCards[] = [
  { title: "Travel Insurance", subtitle: "BEST RATES", img: "/flight1.svg" },
  { title: "Health Coverage", subtitle: "BEST RATES", img: "/flight4.svg" },
  { title: "Trip Protection", subtitle: "BEST RATES", img: "/flight2.svg" },
];

const activityCards: IExclusiveOfferCards[] = [
  { title: "City Tours", subtitle: "ADVENTURE", img: "/offer.svg" },
  { title: "Beach Activities", subtitle: "ADVENTURE", img: "/flight4.svg" },
  { title: "Mountain Hiking", subtitle: "ADVENTURE", img: "/flight3.svg" },
  { title: "Cultural Experiences", subtitle: "ADVENTURE", img: "/flight2.svg" },
];

const cardDataMap: { [key: string]: IExclusiveOfferCards[] } = {
  Flight: flightCards,
  Hotel: hotelCards,
  Visa: visaCards,
  Insurance: insuranceCards,
  Activity: activityCards,
};

const ExclusiveOffers: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Flight");
  const cards = cardDataMap[activeTab] || [];

  return (
    <div className="w-full  py-10 ">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex justify-center mb-10">
          <Image
            src="/ExclusiveOffer.svg"
            alt="Exclusive Offers"
            draggable={false}
            width={450}
            height={96}
          />
        </div>

        {/* Tabs with Arrows */}
        <div className="relative flex items-center justify-center max-w-3xl mx-auto mb-10">
          <div
            className="flex whitespace-nowrap rounded-full bg-[rgba(0,0,0,0.09)] shadow-inner scroll-smooth
              px-5 py-2
              overflow-x-auto sm:overflow-x-auto
              md:overflow-x-visible
              no-scrollbar
            "

          >
            {tabs.map((tab, idx) => (
              <Button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative inline-block px-6 min-w-32 py-3 text-sm font-semibold whitespace-nowrap overflow-hidden transition-colors duration-200 border-l-gray-500 border-l-2 first:border-l-0`}
              >
                {/* Background layer - only visible when active */}
                {activeTab === tab && (
                  <span className="absolute inset-[4px] bg-white rounded-full "></span>
                )}

                {/* Actual text */}
                <span
                  className={`relative z-10 ${activeTab === tab ? "text-secondary" : "text-gray-600 hover:text-gray-900"
                    }`}
                >
                  {tab}
                </span>
              </Button>
            ))}

          </div>

        </div>

        {/* Cards Grid */}
        <div className="w-full  mx-auto">
          <div className="grid grid-cols-1  md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 overflow-hidden">
            {cards.length > 0 ? (
              cards.map((card, idx) => (
                <ExcluesiveOfferCard
                  key={idx}
                  card={card}
                />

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
