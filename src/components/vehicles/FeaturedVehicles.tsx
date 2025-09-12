"use client";
import React from 'react';
import Image from 'next/image';
import { ShoppingCart, Info } from 'lucide-react';

const featuredVehicles = [
  {
    id: 1,
    name: 'Tesla Model S',
    brand: 'Tesla',
    price: 89900,
    image: '/images/tesla-model-s.jpg',
    type: 'Électrique',
    year: 2023
  },
  {
    id: 2,
    name: 'BMW X5',
    brand: 'BMW',
    price: 75000,
    image: '/images/bmw-x5.jpg',
    type: 'SUV',
    year: 2022
  },
  {
    id: 3,
    name: 'Mercedes-Benz C-Class',
    brand: 'Mercedes-Benz',
    price: 55000,
    image: '/images/mercedes-c-class.jpg',
    type: 'Berline',
    year: 2023
  }
];

const VehicleCard: React.FC<{ vehicle: typeof featuredVehicles[0] }> = ({ vehicle }) => {
  return (
    <div className="bg-white shadow-lg rounded-xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
      <div className="relative h-56 w-full">
        <Image 
          src={vehicle.image} 
          alt={vehicle.name} 
          layout="fill" 
          objectFit="cover" 
          className="absolute inset-0"
        />
      </div>
      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-xl font-bold text-gray-900">{vehicle.name}</h3>
          <span className="text-primary-600 font-semibold">{vehicle.price.toLocaleString()} €</span>
        </div>
        <div className="flex justify-between items-center text-gray-600">
          <span>{vehicle.brand} • {vehicle.type} • {vehicle.year}</span>
        </div>
        <div className="mt-4 flex space-x-2">
          <button className="flex-1 flex items-center justify-center bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition-colors">
            <ShoppingCart className="mr-2 w-5 h-5" /> Ajouter
          </button>
          <button className="flex-1 flex items-center justify-center border border-primary-600 text-primary-600 py-2 rounded-lg hover:bg-primary-50 transition-colors">
            <Info className="mr-2 w-5 h-5" /> Détails
          </button>
        </div>
      </div>
    </div>
  );
};

const FeaturedVehicles: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {featuredVehicles.map((vehicle) => (
        <VehicleCard key={vehicle.id} vehicle={vehicle} />
      ))}
    </div>
  );
};

export default FeaturedVehicles;
