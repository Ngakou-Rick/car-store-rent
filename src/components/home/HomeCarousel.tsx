"use client";
import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Image from 'next/image';
import { motion } from 'framer-motion';

const carouselData = [
  {
    image: '/images/luxury-car-1.jpg',
    title: 'Élégance et Performance',
    description: 'Découvrez notre collection de véhicules de luxe',
    buttonText: 'Explorez Maintenant'
  },
  {
    image: '/images/electric-car.jpg',
    title: 'Futur Électrique',
    description: 'Des véhicules écologiques pour demain',
    buttonText: 'Voir les Électriques'
  },
  {
    image: '/images/car-rental.jpg',
    title: 'Location Facile',
    description: 'Trouvez le véhicule parfait en quelques clics',
    buttonText: 'Réserver Maintenant'
  }
];

const HomeCarousel: React.FC = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    cssEase: 'linear'
  };

  return (
    <div className="relative w-full h-[80vh] overflow-hidden">
      <Slider {...settings}>
        {carouselData.map((slide, index) => (
          <div key={index} className="relative h-[80vh] w-full">
            <Image 
              src={slide.image} 
              alt={slide.title} 
              layout="fill" 
              objectFit="cover" 
              className="absolute inset-0 z-0"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 z-10" />
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative z-20 flex flex-col justify-center items-center h-full text-center text-white px-4"
            >
              <h1 className="text-5xl font-bold mb-4">{slide.title}</h1>
              <p className="text-xl mb-6">{slide.description}</p>
              <button className="px-8 py-3 bg-primary-600 hover:bg-primary-700 rounded-full transition-colors duration-300">
                {slide.buttonText}
              </button>
            </motion.div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default HomeCarousel;
