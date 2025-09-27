'use client';

import { useCart } from '@/contexts/CartContext';
import Layout from '@/components/Layout';
import CartItem from '@/components/CartItem';
import { formatPrice, SHIPPING_INFO } from '@/lib/utils';
import Link from 'next/link';

export default function WinkelmandjePage() {
  const { cart, clearCart } = useCart();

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
                Voeg wat prachtige producten toe aan je winkelmandje om te beginnen met winkelen.
              </p>
              <Link 
                href="/catalogus" 
                className="btn-primary"
              >
                Begin met winkelen
              </Link>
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
            Winkelmandje ({cart.items.length} {cart.items.length === 1 ? 'product' : 'producten'})
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="card">
                <div className="p-6 border-b border-cream-200">
                  <div className="flex justify-between items-center">
                    <h2 className="text-xl heading-elegant">
                      Producten
                    </h2>
                    <button
                      onClick={clearCart}
                      className="text-sm text-blush-500 hover:text-blush-600 transition-colors duration-300"
                    >
                      Alles verwijderen
                    </button>
                  </div>
                </div>
                
                <div className="divide-y divide-cream-200">
                  {cart.items.map((item) => (
                    <CartItem key={item.product.id} item={item} />
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="card sticky top-4">
                <div className="p-8">
                  <h2 className="text-xl heading-elegant mb-6">
                    Bestellingsoverzicht
                  </h2>

                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between">
                      <span className="text-muted">Subtotaal:</span>
                      <span className="text-elegant">{formatPrice(cart.total)}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-muted">Verzending:</span>
                      <span className="text-elegant">
                        {cart.shipping === 0 ? 'Gratis' : formatPrice(cart.shipping)}
                      </span>
                    </div>
                    
                    {cart.shipping > 0 && (
                      <div className="text-sm text-muted">
                        Gratis verzending vanaf {formatPrice(SHIPPING_INFO.freeThreshold)}
                      </div>
                    )}
                    
                    <div className="border-t border-cream-200 pt-4">
                      <div className="flex justify-between text-xl heading-elegant">
                        <span>Totaal:</span>
                        <span className="text-gold-500">{formatPrice(cart.grandTotal)}</span>
                      </div>
                    </div>
                  </div>

                  <Link 
                    href="/checkout" 
                    className="w-full btn-primary text-center block mb-4"
                  >
                    Naar checkout
                  </Link>

                  <Link 
                    href="/catalogus" 
                    className="w-full btn-secondary text-center block"
                  >
                    Verder winkelen
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
