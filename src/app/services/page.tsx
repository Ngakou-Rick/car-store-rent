"use client";
import React from 'react';
import { 
  Car, 
  Truck, 
  ShieldCheck, 
  Globe, 
  Wrench, 
  CreditCard 
} from 'lucide-react';

const servicesData = [
  {
    icon: Car,
    title: 'Location de Véhicules',
    description: 'Une flotte diversifiée de véhicules pour tous vos besoins, du citadin au SUV de luxe.',
    details: [
      'Locations courte et longue durée',
      'Véhicules récents et bien entretenus',
      'Flexibilité et tarifs compétitifs'
    ]
  },
  {
    icon: Truck,
    title: 'Vente de Véhicules',
    description: 'Découvrez notre sélection de véhicules d\'occasion et neufs, soigneusement sélectionnés.',
    details: [
      'Garantie constructeur',
      'Historique détaillé des véhicules',
      'Financement personnalisé'
    ]
  },
  {
    icon: Globe,
    title: 'Import-Export',
    description: 'Service international de véhicules de prestige, livrés où que vous soyez.',
    details: [
      'Sourcing international',
      'Gestion des formalités douanières',
      'Livraison mondiale'
    ]
  },
  {
    icon: Wrench,
    title: 'Entretien et Réparation',
    description: 'Un service technique de haute qualité pour maintenir votre véhicule en parfait état.',
    details: [
      'Techniciens certifiés',
      'Pièces d\'origine',
      'Diagnostic et réparation rapides'
    ]
  },
  {
    icon: ShieldCheck,
    title: 'Assurance et Protection',
    description: 'Des solutions d\'assurance complètes pour une tranquillité d\'esprit totale.',
    details: [
      'Couverture tous risques',
      'Assistance 24/7',
      'Tarifs personnalisés'
    ]
  },
  {
    icon: CreditCard,
    title: 'Financement',
    description: 'Des solutions de financement flexibles adaptées à votre budget.',
    details: [
      'Crédit automobile',
      'Leasing',
      'Options de remboursement personnalisées'
    ]
  }
];

const ServicesPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-6 text-gray-900">Nos Services Complets</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Chez CarStore, nous offrons bien plus qu'une simple location ou vente de véhicules. 
          Nous proposons une expérience complète, pensée pour répondre à tous vos besoins automobiles.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {servicesData.map((service, index) => (
          <div 
            key={index} 
            className="bg-white shadow-lg rounded-xl p-6 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <div className="flex items-center mb-4">
              <service.icon className="w-12 h-12 text-primary-600 mr-4" />
              <h2 className="text-2xl font-semibold">{service.title}</h2>
            </div>
            <p className="text-gray-600 mb-4">{service.description}</p>
            <ul className="space-y-2">
              {service.details.map((detail, detailIndex) => (
                <li 
                  key={detailIndex} 
                  className="flex items-center text-gray-700"
                >
                  <ShieldCheck className="w-5 h-5 text-green-500 mr-2" />
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="mt-16 bg-primary-600 text-white py-16 rounded-xl text-center">
        <h2 className="text-4xl font-bold mb-6">Prêt à Commencer?</h2>
        <p className="text-xl mb-8">
          Contactez notre équipe pour une consultation personnalisée et découvrez 
          comment nous pouvons répondre à vos besoins automobiles.
        </p>
        <button className="bg-white text-primary-600 px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors">
          Contactez-nous
        </button>
      </div>
    </div>
  );
};

export default ServicesPage;
