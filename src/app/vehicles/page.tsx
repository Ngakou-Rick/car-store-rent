"use client";
import React, { useState } from 'react';
import { Car, Filter, Search } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const vehiclesData = [
  {
    id: '1',
    name: 'Tesla Model S',
    brand: 'Tesla',
    type: 'Électrique',
    price: 89900,
    year: 2023,
    image: '/images/tesla-model-s.jpg'
  },
  {
    id: '2',
    name: 'BMW X5',
    brand: 'BMW',
    type: 'SUV',
    price: 75000,
    year: 2022,
    image: '/images/bmw-x5.jpg'
  },
  {
    id: '3',
    name: 'Mercedes-Benz C-Class',
    brand: 'Mercedes-Benz',
    type: 'Berline',
    price: 55000,
    year: 2023,
    image: '/images/mercedes-c-class.jpg'
  },
  {
    id: '4',
    name: 'Porsche 911',
    brand: 'Porsche',
    type: 'Sport',
    price: 120000,
    year: 2023,
    image: '/images/porsche-911.jpg'
  }
];

const VehicleCatalogPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');

  const vehicleTypes = [...new Set(vehiclesData.map(v => v.type))];

  const filteredVehicles = vehiclesData.filter(vehicle => 
    vehicle.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedType === '' || vehicle.type === selectedType)
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold flex items-center">
          <Car className="mr-4 text-primary-600" /> Notre Catalogue
        </h1>
      </div>

      {/* Filters and Search */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Rechercher un véhicule..." 
            className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary-600"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </div>

        <div className="relative">
          <select 
            className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary-600"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="">Tous les types</option>
            {vehicleTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* Vehicle Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredVehicles.map((vehicle) => (
          <div 
            key={vehicle.id} 
            className="bg-white shadow-lg rounded-xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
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
              <h3 className="text-xl font-bold mb-2">{vehicle.name}</h3>
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-600">{vehicle.brand} • {vehicle.type}</span>
                <span className="text-primary-600 font-semibold">{vehicle.price.toLocaleString()} €</span>
              </div>
              <div className="flex space-x-2">
                <Link 
                  href={`/vehicles/${vehicle.id}`} 
                  className="flex-1 text-center btn-primary py-2 rounded-lg"
                >
                  Détails
                </Link>
                <button className="flex-1 border border-primary-600 text-primary-600 py-2 rounded-lg hover:bg-primary-50">
                  Réserver
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredVehicles.length === 0 && (
        <div className="text-center py-12">
          <p className="text-2xl text-gray-500">Aucun véhicule trouvé</p>
        </div>
      )}
    </div>
  );
};

export default VehicleCatalogPage;
