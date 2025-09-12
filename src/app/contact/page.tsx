"use client";
import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  User, 
  MessageCircle 
} from 'lucide-react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission logic
    console.log('Form submitted:', formData);
    alert('Votre message a été envoyé avec succès!');
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Information */}
        <div>
          <h1 className="text-4xl font-bold mb-8 text-gray-900">Contactez-nous</h1>
          
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="bg-primary-100 p-3 rounded-full">
                <MapPin className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h4 className="font-semibold">Adresse</h4>
                <p className="text-gray-600">123 Rue de l'Automobile, 75008 Paris</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="bg-primary-100 p-3 rounded-full">
                <Phone className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h4 className="font-semibold">Téléphone</h4>
                <p className="text-gray-600">+33 1 23 45 67 89</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="bg-primary-100 p-3 rounded-full">
                <Mail className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h4 className="font-semibold">Email</h4>
                <p className="text-gray-600">contact@carstore.fr</p>
              </div>
            </div>
          </div>

          {/* Horaires */}
          <div className="mt-12 bg-gray-50 p-6 rounded-lg">
            <h3 className="text-2xl font-semibold mb-4">Nos Horaires</h3>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <p className="font-semibold">Lundi - Vendredi</p>
                <p className="text-gray-600">9h00 - 19h00</p>
              </div>
              <div>
                <p className="font-semibold">Samedi</p>
                <p className="text-gray-600">10h00 - 17h00</p>
              </div>
              <div>
                <p className="font-semibold">Dimanche</p>
                <p className="text-gray-600">Fermé</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <div className="bg-white shadow-lg rounded-xl p-8">
            <h2 className="text-3xl font-bold mb-6 text-center">Envoyez-nous un Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <input 
                  type="text" 
                  name="name"
                  placeholder="Votre Nom" 
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary-600"
                />
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>

              <div className="relative">
                <input 
                  type="email" 
                  name="email"
                  placeholder="Votre Email" 
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary-600"
                />
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>

              <div className="relative">
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="Votre Téléphone" 
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary-600"
                />
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>

              <div className="relative">
                <textarea 
                  name="message"
                  placeholder="Votre Message" 
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary-600"
                />
                <MessageCircle className="absolute left-3 top-4 transform text-gray-400" />
              </div>

              <button 
                type="submit" 
                className="w-full btn-primary flex items-center justify-center py-3 rounded-lg"
              >
                <Send className="mr-2 w-5 h-5" /> Envoyer le Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
