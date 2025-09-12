import React from 'react';
import HomeCarousel from '@/components/home/HomeCarousel';
import FeaturedVehicles from '@/components/vehicles/FeaturedVehicles';
import ServiceHighlights from '@/components/home/ServiceHighlights';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';

export default function Home() {
  return (
    <div className="bg-white min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <HomeCarousel />
        <div className="container mx-auto px-4 py-12">
          <h2 className="text-4xl font-bold text-center mb-8 text-gray-900">
            Découvrez Notre Flotte Exceptionnelle
          </h2>
          <FeaturedVehicles />
          <ServiceHighlights />
        </div>
      </main>
      <Footer />
    </div>
  );
}
