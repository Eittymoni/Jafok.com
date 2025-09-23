'use client'
import React from 'react';
import Slider, { Settings } from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface SlickInterface {
    children: React.ReactNode;
    settings: Settings;
}

const SlickSlider: React.FC<SlickInterface> = ({ children, settings }) => {
    return (
        <Slider arrows={false} {...settings}>
            {children}
        </Slider>
    );
};

export default SlickSlider;
