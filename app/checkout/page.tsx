'use client';

import { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import Layout from '@/components/Layout';
import CheckoutForm from '@/components/CheckoutForm';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const { cart } = useCart();
  const router = useRouter();
  const [orderId, setOrderId] = useState<string | null>(null);

  const handleOrderSuccess = (id: string) => {
    setOrderId(id);
    // Redirect to success page after a short delay
    setTimeout(() => {
      router.push(`/bestelling-bevestigd?orderId=${id}`);
    }, 2000);
  };

  if (cart.items.length === 0) {
    return (
      <Layout>
        <div className="bg-white min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🛒</div>
              <h1 className="text-2xl font-bold text-black mb-4">
                Je winkelmandje is leeg
              </h1>
              <p className="text-gray-600 mb-6">
                Voeg producten toe aan je winkelmandje om door te gaan met de checkout.
              </p>
              <button
                onClick={() => router.push('/catalogus')}
                className="btn-primary"
              >
                Begin met winkelen
              </button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (orderId) {
    return (
      <Layout>
        <div className="bg-white min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center py-12">
              <div className="text-6xl mb-4">✅</div>
              <h1 className="text-2xl font-bold text-black mb-4">
                Bestelling geplaatst!
              </h1>
              <p className="text-gray-600 mb-6">
                Je bestelling is succesvol geplaatst. Je wordt doorgestuurd naar de bevestigingspagina...
              </p>
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-cream-50 min-h-screen">
        <div className="container-custom py-12">
          <h1 className="text-4xl md:text-5xl heading-elegant mb-12 text-center">
            Checkout
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Checkout Form */}
            <div>
              <div className="card p-8">
                <h2 className="text-2xl heading-elegant mb-8">
                  Verzendgegevens
                </h2>
                <CheckoutForm onSuccess={handleOrderSuccess} />
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="card p-8 sticky top-4">
                <h2 className="text-2xl heading-elegant mb-8">
                  Bestellingsoverzicht
                </h2>
                
                <div className="space-y-6 mb-8">
                  {cart.items.map((item) => (
                    <div key={item.product.id} className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-cream-100 rounded-xl flex-shrink-0"></div>
                      <div className="flex-grow">
                        <h3 className="text-elegant">{item.product.naam}</h3>
                        <p className="text-sm text-muted">
                          Aantal: {item.quantity}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-elegant">
                          €{(item.product.prijs * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-cream-200 pt-6 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted">Subtotaal:</span>
                    <span className="text-elegant">€{cart.total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Verzending:</span>
                    <span className="text-elegant">{cart.shipping === 0 ? 'Gratis' : `€${cart.shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-xl heading-elegant border-t border-cream-200 pt-4">
                    <span>Totaal:</span>
                    <span className="text-gold-500">€{cart.grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-cream-100 rounded-xl">
                  <h3 className="heading-elegant mb-4">Verzendinformatie</h3>
                  <ul className="text-sm text-muted space-y-2">
                    <li>• Verzending naar België & Nederland</li>
                    <li>• Gratis verzending vanaf €50</li>
                    <li>• Vaste verzendkost €5 voor kleinere bestellingen</li>
                    <li>• Levertijd: 3-5 werkdagen</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
