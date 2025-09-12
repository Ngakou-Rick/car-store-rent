"use client";
import React, { useState } from 'react';
import { ShoppingCart, Filter, Search } from 'lucide-react';
import Image from 'next/image';

const accessoriesData = [
  {
    id: '1',
    name: 'Chargeur Portable Tesla',
    category: 'Électrique',
    price: 450,
    description: 'Chargeur portable haute performance pour véhicules électriques',
    image: '/images/tesla-charger.jpg'
  },
  {
    id: '2',
    name: 'Kit de Maintenance BMW',
    category: 'Entretien',
    price: 120,
    description: 'Kit complet pour l\'entretien de votre véhicule BMW',
    image: '/images/bmw-maintenance-kit.jpg'
  },
  {
    id: '3',
    name: 'Housse de Protection',
    category: 'Protection',
    price: 80,
    description: 'Housse de protection imperméable et respirante',
    image: '/images/car-cover.jpg'
  },
  {
    id: '4',
    name: 'GPS Intégré',
    category: 'Navigation',
    price: 250,
    description: 'Système GPS haut de gamme avec écran tactile',
    image: '/images/gps-system.jpg'
  }
];

const AccessoriesCatalogPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const accessoryCategories = [...new Set(accessoriesData.map(a => a.category))];

  const filteredAccessories = accessoriesData.filter(accessory => 
    accessory.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedCategory === '' || accessory.category === selectedCategory)
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold flex items-center">
          <ShoppingCart className="mr-4 text-primary-600" /> Nos Accessoires
        </h1>
      </div>

      {/* Filters and Search */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Rechercher un accessoire..." 
            className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary-600"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </div>

        <div className="relative">
          <select 
            className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary-600"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">Toutes les catégories</option>
            {accessoryCategories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* Accessories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredAccessories.map((accessory) => (
          <div 
            key={accessory.id} 
            className="bg-white shadow-lg rounded-xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <div className="relative h-56 w-full">
              <Image 
                src={accessory.image} 
                alt={accessory.name} 
                layout="fill" 
                objectFit="cover" 
                className="absolute inset-0"
              />
            </div>
            <div className="p-4">
              <h3 className="text-xl font-bold mb-2">{accessory.name}</h3>
              <p className="text-gray-600 mb-4">{accessory.description}</p>
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-600">{accessory.category}</span>
                <span className="text-primary-600 font-semibold">{accessory.price.toLocaleString()} €</span>
              </div>
              <div className="flex space-x-2">
                <button className="flex-1 btn-primary py-2 rounded-lg flex items-center justify-center">
                  <ShoppingCart className="mr-2 w-5 h-5" /> Ajouter
                </button>
                <button className="flex-1 border border-primary-600 text-primary-600 py-2 rounded-lg hover:bg-primary-50">
                  Détails
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredAccessories.length === 0 && (
        <div className="text-center py-12">
          <p className="text-2xl text-gray-500">Aucun accessoire trouvé</p>
        </div>
      )}
    </div>
  );
};

export default AccessoriesCatalogPage;
