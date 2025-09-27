'use client';

import { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { formatPrice, validateEmail, validatePhone } from '@/lib/utils';
import { useRouter } from 'next/navigation';

interface CheckoutFormProps {
  onSuccess: (orderId: string) => void;
}

export default function CheckoutForm({ onSuccess }: CheckoutFormProps) {
  const { cart, clearCart } = useCart();
  const router = useRouter();
  const [formData, setFormData] = useState({
    naam: '',
    email: '',
    telefoon: '',
    adres: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.naam.trim()) {
      newErrors.naam = 'Naam is verplicht';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'E-mail is verplicht';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Voer een geldig e-mailadres in';
    }

    if (!formData.telefoon.trim()) {
      newErrors.telefoon = 'Telefoonnummer is verplicht';
    } else if (!validatePhone(formData.telefoon)) {
      newErrors.telefoon = 'Voer een geldig telefoonnummer in';
    }

    if (!formData.adres.trim()) {
      newErrors.adres = 'Adres is verplicht';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate order ID
      const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      // Clear cart
      clearCart();
      
      // Redirect to success page
      onSuccess(orderId);
    } catch (error) {
      console.error('Checkout error:', error);
      setErrors({ submit: 'Er is een fout opgetreden. Probeer het opnieuw.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="naam" className="block text-sm font-light text-elegant mb-3">
          Volledige naam *
        </label>
        <input
          type="text"
          id="naam"
          name="naam"
          value={formData.naam}
          onChange={handleInputChange}
          className={`input-field ${errors.naam ? 'border-blush-400' : ''}`}
          placeholder="Je volledige naam"
        />
        {errors.naam && <p className="text-blush-500 text-sm mt-1">{errors.naam}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-light text-elegant mb-3">
          E-mailadres *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          className={`input-field ${errors.email ? 'border-blush-400' : ''}`}
          placeholder="je@email.com"
        />
        {errors.email && <p className="text-blush-500 text-sm mt-1">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="telefoon" className="block text-sm font-light text-elegant mb-3">
          Telefoonnummer *
        </label>
        <input
          type="tel"
          id="telefoon"
          name="telefoon"
          value={formData.telefoon}
          onChange={handleInputChange}
          className={`input-field ${errors.telefoon ? 'border-blush-400' : ''}`}
          placeholder="+32 123 456 789"
        />
        {errors.telefoon && <p className="text-blush-500 text-sm mt-1">{errors.telefoon}</p>}
      </div>

      <div>
        <label htmlFor="adres" className="block text-sm font-light text-elegant mb-3">
          Verzendadres *
        </label>
        <textarea
          id="adres"
          name="adres"
          value={formData.adres}
          onChange={handleInputChange}
          rows={4}
          className={`input-field ${errors.adres ? 'border-blush-400' : ''}`}
          placeholder="Straatnaam 123&#10;1234 AB Stad&#10;Land"
        />
        {errors.adres && <p className="text-blush-500 text-sm mt-1">{errors.adres}</p>}
      </div>

      {/* Payment Method */}
      <div className="border-t border-cream-200 pt-8">
        <h3 className="text-xl heading-elegant mb-6">Betaalmethode</h3>
        <div className="bg-cream-100 p-6 rounded-xl">
          <div className="flex items-center">
            <input
              type="radio"
              id="banktransfer"
              name="payment"
              value="banktransfer"
              defaultChecked
              className="mr-3 text-gold-500 focus:ring-gold-400"
            />
            <label htmlFor="banktransfer" className="text-elegant">
              Bankoverschrijving
            </label>
          </div>
          <p className="text-sm text-muted mt-3 ml-6">
            Je ontvangt de betalingsgegevens per e-mail na bevestiging van je bestelling.
          </p>
        </div>
      </div>

      {/* Order Summary */}
      <div className="border-t border-cream-200 pt-8">
        <h3 className="text-xl heading-elegant mb-6">Bestellingsoverzicht</h3>
        <div className="space-y-3">
          {cart.items.map((item) => (
            <div key={item.product.id} className="flex justify-between text-sm">
              <span className="text-muted">
                {item.product.naam} x {item.quantity}
              </span>
              <span className="text-elegant">{formatPrice(item.product.prijs * item.quantity)}</span>
            </div>
          ))}
          <div className="border-t border-cream-200 pt-4">
            <div className="flex justify-between">
              <span className="text-muted">Subtotaal:</span>
              <span className="text-elegant">{formatPrice(cart.total)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Verzending:</span>
              <span className="text-elegant">{cart.shipping === 0 ? 'Gratis' : formatPrice(cart.shipping)}</span>
            </div>
            <div className="flex justify-between heading-elegant text-xl pt-2">
              <span>Totaal:</span>
              <span className="text-gold-500">{formatPrice(cart.grandTotal)}</span>
            </div>
          </div>
        </div>
      </div>

      {errors.submit && (
        <div className="bg-blush-50 border border-blush-200 rounded-xl p-4">
          <p className="text-blush-600 text-sm">{errors.submit}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-full py-4 px-8 rounded-full font-light text-lg transition-all duration-300 ${
          isSubmitting
            ? 'bg-cream-200 text-cream-400 cursor-not-allowed'
            : 'bg-text-primary hover:bg-gold-500 text-cream-50 hover:shadow-soft'
        }`}
      >
        {isSubmitting ? 'Bezig met verwerken...' : 'Bestelling plaatsen'}
      </button>
    </form>
  );
}
