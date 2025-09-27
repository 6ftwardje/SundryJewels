'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Layout from '@/components/Layout';
import ProductImageGallery from '@/components/ProductImageGallery';
import { Product, CATEGORIES } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/contexts/CartContext';
import productsData from '@/data/products.json';

interface ProductDetailClientProps {
  productId: string;
}

export default function ProductDetailClient({ productId }: ProductDetailClientProps) {
  const router = useRouter();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundProduct = (productsData as Product[]).find(p => p.id === productId);
    
    if (foundProduct) {
      setProduct(foundProduct);
    }
    setLoading(false);
  }, [productId]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
    }
  };

  const handleBackToCatalog = () => {
    router.push('/catalogus');
  };

  if (loading) {
    return (
      <Layout>
        <div className="bg-white min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="h-96 bg-gray-200 rounded-lg"></div>
                <div className="space-y-4">
                  <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-6 bg-gray-200 rounded w-1/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div className="bg-white min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center py-12">
              <div className="text-6xl mb-4">❌</div>
              <h1 className="text-2xl font-bold text-black mb-4">
                Product niet gevonden
              </h1>
              <p className="text-gray-600 mb-6">
                Het product dat je zoekt bestaat niet of is niet meer beschikbaar.
              </p>
              <button
                onClick={handleBackToCatalog}
                className="btn-primary"
              >
                Terug naar catalogus
              </button>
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
          {/* Breadcrumb */}
          <nav className="mb-12">
            <button
              onClick={handleBackToCatalog}
              className="text-muted hover:text-gold-500 transition-colors duration-300 text-sm"
            >
              ← Terug naar catalogus
            </button>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Product Images */}
            <div>
              <ProductImageGallery 
                images={product.fotos} 
                productName={product.naam} 
              />
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl heading-elegant mb-4">
                  {product.naam}
                </h1>
                <p className="text-muted text-lg">
                  {CATEGORIES[product.categorie as keyof typeof CATEGORIES]}
                </p>
              </div>

              <div className="text-4xl heading-elegant text-gold-500">
                {formatPrice(product.prijs)}
              </div>

              <div className="prose max-w-none">
                <p className="text-elegant leading-relaxed text-lg">
                  {product.beschrijving}
                </p>
              </div>

              {/* Stock Status */}
              <div className="flex items-center space-x-3">
                {product.voorraad > 0 ? (
                  <>
                    <span className="w-3 h-3 bg-sage-400 rounded-full"></span>
                    <span className="text-sage-600 font-light">Op voorraad</span>
                  </>
                ) : (
                  <>
                    <span className="w-3 h-3 bg-blush-400 rounded-full"></span>
                    <span className="text-blush-600 font-light">Uitverkocht</span>
                  </>
                )}
              </div>

              {/* Add to Cart Button */}
              <div className="pt-6">
                <button
                  onClick={handleAddToCart}
                  disabled={product.voorraad === 0}
                  className={`w-full py-4 px-8 rounded-full font-light text-lg transition-all duration-300 ${
                    product.voorraad === 0
                      ? 'bg-cream-200 text-cream-400 cursor-not-allowed'
                      : 'bg-text-primary hover:bg-gold-500 text-cream-50 hover:shadow-soft'
                  }`}
                >
                  {product.voorraad === 0 ? 'Uitverkocht' : 'Toevoegen aan winkelmandje'}
                </button>
              </div>

              {/* Product Features */}
              <div className="border-t border-cream-200 pt-8">
                <h3 className="heading-elegant text-xl mb-6">Productkenmerken</h3>
                <ul className="space-y-4 text-elegant">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-gold-400 rounded-full mr-4"></span>
                    Handgemaakt met zorg en aandacht
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-gold-400 rounded-full mr-4"></span>
                    Uniek exemplaar - geen duplicaten
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-gold-400 rounded-full mr-4"></span>
                    Kwaliteitsmaterialen gebruikt
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-gold-400 rounded-full mr-4"></span>
                    Verzending naar België & Nederland
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
