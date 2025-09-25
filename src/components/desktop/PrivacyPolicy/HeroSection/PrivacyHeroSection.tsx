import React from 'react';

const PrivacyHeroSection: React.FC = () => {
  return (
    <div className="container mx-auto rounded-md privacyHero-bg flex justify-center items-center relative">
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#3ABFF029] rounded-md"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto ">
        <h2 className="text-white text-center md:text-6xl text-4xl font-normal leading-normal tracking-[1.28px]">
          Privacy Policy
        </h2>
      </div>
    </div>
  );
};

export default PrivacyHeroSection;
