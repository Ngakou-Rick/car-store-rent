"use client";
import React, { useState } from 'react';
import { 
  CreditCard, 
  ShoppingCart, 
  MapPin, 
  User, 
  Mail, 
  Phone, 
  Lock 
} from 'lucide-react';
import { PaymentService } from '@/lib/services/payment-service';
import { 
  PaymentMethod, 
  PaymentDetails, 
  OrderDetails 
} from '@/lib/types/payment';

const CheckoutPage: React.FC = () => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('credit-card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    cardNumber: '',
    cardExpiry: '',
    cardCVC: ''
  });

  const cartItems = [
    {
      id: '1',
      name: 'Tesla Model S',
      price: 89900,
      quantity: 1,
      image: '/images/tesla-model-s.jpg'
    },
    {
      id: '2',
      name: 'Chargeur Portable Tesla',
      price: 450,
      quantity: 1,
      image: '/images/tesla-charger.jpg'
    }
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setPaymentStatus('processing');

    try {
      // Prepare order details
      const orderDetails: OrderDetails = {
        items: cartItems,
        customer: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          postalCode: formData.postalCode
        },
        total: calculateTotal()
      };

      // Prepare payment details
      const paymentDetails: PaymentDetails = {
        method: paymentMethod,
        cardNumber: formData.cardNumber,
        expiryDate: formData.cardExpiry,
        cvc: formData.cardCVC
      };

      // Process payment
      const result = await PaymentService.processPayment(
        paymentMethod, 
        orderDetails, 
        paymentDetails
      );

      // Handle payment result
      if (result.status === 'success') {
        setPaymentStatus('success');
        // TODO: Save order to database, send confirmation email, etc.
      } else {
        setPaymentStatus('error');
      }
    } catch (error) {
      console.error('Payment processing error:', error);
      setPaymentStatus('error');
    } finally {
      setIsProcessing(false);
    }
  };

  // Render payment status modal
  const renderPaymentStatusModal = () => {
    if (paymentStatus === 'idle') return null;

    const modalConfig = {
      processing: {
        title: 'Traitement du Paiement',
        message: 'Veuillez patienter pendant que nous traitons votre paiement...',
        icon: <ShoppingCart className="w-16 h-16 text-primary-600 animate-pulse" />,
        bgColor: 'bg-blue-50'
      },
      success: {
        title: 'Paiement Réussi',
        message: 'Votre commande a été traitée avec succès!',
        icon: <Lock className="w-16 h-16 text-green-600" />,
        bgColor: 'bg-green-50'
      },
      error: {
        title: 'Erreur de Paiement',
        message: 'Le paiement n\'a pas pu être traité. Veuillez réessayer.',
        icon: <Lock className="w-16 h-16 text-red-600" />,
        bgColor: 'bg-red-50'
      }
    };

    const config = modalConfig[paymentStatus];

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className={`p-8 rounded-xl shadow-2xl text-center ${config.bgColor}`}>
          <div className="flex justify-center mb-6">
            {config.icon}
          </div>
          <h2 className="text-3xl font-bold mb-4">{config.title}</h2>
          <p className="text-xl text-gray-700 mb-6">{config.message}</p>
          {paymentStatus === 'error' && (
            <button 
              onClick={() => setPaymentStatus('idle')} 
              className="btn-primary px-8 py-3 rounded-lg"
            >
              Réessayer
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-12">
      {renderPaymentStatusModal()}
      
      <div className="grid md:grid-cols-2 gap-12">
        {/* Checkout Form */}
        <div>
          <h1 className="text-4xl font-bold mb-8 text-gray-900 flex items-center">
            <ShoppingCart className="mr-4 text-primary-600" /> Finaliser la Commande
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="relative">
                <input 
                  type="text" 
                  name="firstName"
                  placeholder="Prénom" 
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary-600"
                />
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
              <div className="relative">
                <input 
                  type="text" 
                  name="lastName"
                  placeholder="Nom" 
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary-600"
                />
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            <div className="relative">
              <input 
                type="email" 
                name="email"
                placeholder="Email" 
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
                placeholder="Téléphone" 
                required
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary-600"
              />
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>

            {/* Shipping Address */}
            <div className="relative">
              <input 
                type="text" 
                name="address"
                placeholder="Adresse" 
                required
                value={formData.address}
                onChange={handleChange}
                className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary-600"
              />
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="relative">
                <input 
                  type="text" 
                  name="city"
                  placeholder="Ville" 
                  required
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary-600"
                />
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
              <div className="relative">
                <input 
                  type="text" 
                  name="postalCode"
                  placeholder="Code Postal" 
                  required
                  value={formData.postalCode}
                  onChange={handleChange}
                  className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary-600"
                />
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Méthode de Paiement</h3>
              <div className="grid grid-cols-2 gap-4">
                <label 
                  className={`p-4 border rounded-lg cursor-pointer flex items-center justify-center ${
                    paymentMethod === 'credit-card' ? 'border-primary-600 bg-primary-50' : ''
                  }`}
                >
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="credit-card"
                    checked={paymentMethod === 'credit-card'}
                    onChange={() => setPaymentMethod('credit-card')}
                    className="hidden"
                  />
                  <CreditCard className="mr-2" /> Carte de Crédit
                </label>
                <label 
                  className={`p-4 border rounded-lg cursor-pointer flex items-center justify-center ${
                    paymentMethod === 'paypal' ? 'border-primary-600 bg-primary-50' : ''
                  }`}
                >
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="paypal"
                    checked={paymentMethod === 'paypal'}
                    onChange={() => setPaymentMethod('paypal')}
                    className="hidden"
                  />
                  <CreditCard className="mr-2" /> PayPal
                </label>
              </div>
            </div>

            {/* Credit Card Details */}
            {paymentMethod === 'credit-card' && (
              <div className="space-y-4">
                <div className="relative">
                  <input 
                    type="text" 
                    name="cardNumber"
                    placeholder="Numéro de Carte" 
                    required
                    value={formData.cardNumber}
                    onChange={handleChange}
                    className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary-600"
                  />
                  <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative">
                    <input 
                      type="text" 
                      name="cardExpiry"
                      placeholder="MM/AA" 
                      required
                      value={formData.cardExpiry}
                      onChange={handleChange}
                      className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary-600"
                    />
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  </div>
                  <div className="relative">
                    <input 
                      type="text" 
                      name="cardCVC"
                      placeholder="CVC" 
                      required
                      value={formData.cardCVC}
                      onChange={handleChange}
                      className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary-600"
                    />
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  </div>
                </div>
              </div>
            )}

            <button 
              type="submit" 
              disabled={isProcessing}
              className={`w-full flex items-center justify-center py-3 rounded-lg text-lg ${
                isProcessing 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'btn-primary'
              }`}
            >
              <Lock className="mr-2 w-5 h-5" /> 
              {isProcessing ? 'Traitement...' : 'Confirmer le Paiement'}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div>
          <div className="bg-gray-50 p-6 rounded-xl">
            <h2 className="text-3xl font-bold mb-6">Récapitulatif de Commande</h2>
            
            {cartItems.map((item) => (
              <div 
                key={item.id} 
                className="flex items-center justify-between border-b pb-4 mb-4"
              >
                <div className="flex items-center space-x-4">
                  <div className="relative w-20 h-20">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="absolute inset-0 object-cover rounded-lg"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-gray-600">Quantité: {item.quantity}</p>
                  </div>
                </div>
                <span className="font-semibold text-primary-600">
                  {item.price.toLocaleString()} €
                </span>
              </div>
            ))}

            <div className="space-y-4 pt-4">
              <div className="flex justify-between">
                <span>Sous-total</span>
                <span>{calculateTotal().toLocaleString()} €</span>
              </div>
              <div className="flex justify-between">
                <span>TVA (20%)</span>
                <span>{(calculateTotal() * 0.2).toLocaleString()} €</span>
              </div>
              <div className="flex justify-between font-bold text-xl border-t pt-4">
                <span>Total</span>
                <span>{(calculateTotal() * 1.2).toLocaleString()} €</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
