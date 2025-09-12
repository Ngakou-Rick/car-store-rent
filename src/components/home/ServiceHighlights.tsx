import React from 'react';
import { Car, ShieldCheck, Globe, Clock } from 'lucide-react';

const serviceHighlights = [
  {
    icon: Car,
    title: 'Large Flotte',
    description: 'Un choix incomparable de véhicules de luxe et de tous types',
    color: 'text-blue-600'
  },
  {
    icon: ShieldCheck,
    title: 'Sécurité Garantie',
    description: 'Tous nos véhicules sont rigoureusement inspectés et entretenus',
    color: 'text-green-600'
  },
  {
    icon: Globe,
    title: 'Import-Export',
    description: 'Service international de véhicules de prestige',
    color: 'text-purple-600'
  },
  {
    icon: Clock,
    title: 'Réservation Rapide',
    description: 'Louez ou achetez en quelques clics, simplement et rapidement',
    color: 'text-orange-600'
  }
];

const ServiceHighlights: React.FC = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
          Nos Services Exceptionnels
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {serviceHighlights.map((service, index) => (
            <div 
              key={index} 
              className="bg-white shadow-lg rounded-xl p-6 text-center transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <div className={`mb-4 flex items-center justify-center ${service.color}`}>
                <service.icon className="w-16 h-16" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                {service.title}
              </h3>
              <p className="text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceHighlights;
