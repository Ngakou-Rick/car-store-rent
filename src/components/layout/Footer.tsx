import React from 'react';
import Link from 'next/link';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Car, 
  Mail, 
  Phone, 
  MapPin 
} from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Véhicules: [
      { name: 'Location', href: '/vehicles/rental' },
      { name: 'Vente', href: '/vehicles/sale' },
      { name: 'Catalogue', href: '/vehicles' }
    ],
    Services: [
      { name: 'Import-Export', href: '/services/import-export' },
      { name: 'Accessoires', href: '/accessories' },
      { name: 'Entretien', href: '/services/maintenance' }
    ],
    Entreprise: [
      { name: 'À Propos', href: '/about' },
      { name: 'Carrières', href: '/careers' },
      { name: 'Contact', href: '/contact' }
    ]
  };

  const socialLinks = [
    { icon: Facebook, href: '#', color: 'text-blue-600' },
    { icon: Twitter, href: '#', color: 'text-sky-500' },
    { icon: Instagram, href: '#', color: 'text-pink-600' },
    { icon: Linkedin, href: '#', color: 'text-blue-700' }
  ];

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Car className="w-8 h-8 text-primary-600" />
              <span className="text-2xl font-bold">CarStore</span>
            </div>
            <p className="text-gray-400 mb-4">
              Votre partenaire de confiance pour la location et l'achat de véhicules de qualité.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <Link 
                  key={index} 
                  href={social.href} 
                  className={`${social.color} hover:opacity-75 transition-opacity`}
                >
                  <social.icon className="w-6 h-6" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-lg font-semibold mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href} 
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Section */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contactez-nous</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <Phone className="w-5 h-5 text-primary-600" />
                <span>+33 1 23 45 67 89</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-5 h-5 text-primary-600" />
                <span>contact@carstore.fr</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-primary-600" />
                <span>123 Rue de l'Automobile, Paris</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-500">
            © {currentYear} CarStore. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
