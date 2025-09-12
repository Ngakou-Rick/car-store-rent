import React from 'react';
import Image from 'next/image';
import { ShoppingCart, Star, Check, X } from 'lucide-react';

// Placeholder vehicle data (would typically come from a database)
const vehicleDetails = {
  id: '1',
  name: 'Tesla Model S',
  brand: 'Tesla',
  model: 'Model S',
  year: 2023,
  price: 89900,
  images: [
    '/images/tesla-model-s-1.jpg',
    '/images/tesla-model-s-2.jpg',
    '/images/tesla-model-s-3.jpg'
  ],
  description: 'La Tesla Model S représente l\'apogée de la technologie électrique, combinant performances exceptionnelles et design futuriste.',
  specifications: {
    type: 'Électrique',
    transmission: 'Automatique',
    autonomie: '630 km',
    acceleration: '0-100 km/h en 2.1s',
    puissance: '1020 ch',
    batterie: '100 kWh'
  },
  features: [
    'Autopilot avancé',
    'Écran tactile central de 17 pouces',
    'Chargement rapide',
    'Mode de conduite personnalisable'
  ],
  availability: true,
  reviews: [
    {
      name: 'Jean Dupont',
      rating: 5,
      comment: 'Une expérience de conduite absolument incroyable!'
    },
    {
      name: 'Marie Leclerc',
      rating: 4,
      comment: 'Technologie impressionnante, design magnifique.'
    }
  ]
};

export default function VehicleDetailPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="grid grid-cols-3 gap-4">
          {vehicleDetails.images.map((image, index) => (
            <div key={index} className="relative h-48 md:h-64">
              <Image 
                src={image} 
                alt={`${vehicleDetails.name} - Image ${index + 1}`} 
                layout="fill" 
                objectFit="cover" 
                className="rounded-lg"
              />
            </div>
          ))}
        </div>

        {/* Vehicle Details */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{vehicleDetails.name}</h1>
          <div className="flex items-center mb-4">
            <span className="text-2xl font-semibold text-primary-600 mr-4">
              {vehicleDetails.price.toLocaleString()} €
            </span>
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-5 h-5 ${i < 4 ? 'text-yellow-400' : 'text-gray-300'}`} 
                />
              ))}
              <span className="ml-2 text-gray-600">(4/5)</span>
            </div>
          </div>

          <p className="text-gray-600 mb-6">{vehicleDetails.description}</p>

          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-3">Spécifications</h3>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(vehicleDetails.specifications).map(([key, value]) => (
                <div key={key} className="bg-gray-100 p-3 rounded-lg">
                  <span className="text-gray-600 capitalize">{key}</span>
                  <p className="font-semibold">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-3">Caractéristiques</h3>
            <ul className="space-y-2">
              {vehicleDetails.features.map((feature, index) => (
                <li key={index} className="flex items-center">
                  <Check className="w-5 h-5 text-green-500 mr-2" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex space-x-4">
            <button className="flex-1 btn-primary flex items-center justify-center py-3 rounded-lg">
              <ShoppingCart className="mr-2 w-5 h-5" /> Réserver
            </button>
            <button className={`flex-1 py-3 rounded-lg ${vehicleDetails.availability ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {vehicleDetails.availability ? (
                <>
                  <Check className="mr-2 w-5 h-5" /> Disponible
                </>
              ) : (
                <>
                  <X className="mr-2 w-5 h-5" /> Indisponible
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-12">
        <h2 className="text-3xl font-bold mb-6">Avis Clients</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {vehicleDetails.reviews.map((review, index) => (
            <div key={index} className="bg-gray-100 p-6 rounded-lg">
              <div className="flex items-center mb-3">
                <h4 className="font-semibold mr-4">{review.name}</h4>
                <div className="flex">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400" />
                  ))}
                </div>
              </div>
              <p className="text-gray-600">"{review.comment}"</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
