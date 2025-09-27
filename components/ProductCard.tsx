'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/contexts/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Link href={`/product/${product.id}`} className="group">
      <div className="card-elevated">
        {/* Product Image */}
        <div className="relative h-80 bg-cream-100 overflow-hidden">
          {product.fotos && product.fotos.length > 0 ? (
            <Image
              src={product.fotos[0]}
              alt={product.naam}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-cream-400">
              <span className="text-6xl opacity-40">📷</span>
            </div>
          )}
          
          {/* Stock Badge */}
          {product.voorraad === 0 && (
            <div className="absolute top-4 right-4 bg-blush-300 text-cream-50 px-3 py-1 rounded-full text-xs font-light">
              Uitverkocht
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-6">
          <h3 className="text-xl heading-elegant mb-3 group-hover:text-gold-500 transition-colors duration-300">
            {product.naam}
          </h3>
          
          <p className="text-muted text-sm mb-6 line-clamp-2 leading-relaxed">
            {product.beschrijving}
          </p>

          <div className="flex items-center justify-between">
            <span className="text-2xl heading-elegant text-gold-500">
              {formatPrice(product.prijs)}
            </span>
            
            <button
              onClick={handleAddToCart}
              disabled={product.voorraad === 0}
              className={`px-6 py-2 rounded-full font-light text-sm transition-all duration-300 ${
                product.voorraad === 0
                  ? 'bg-cream-200 text-cream-400 cursor-not-allowed'
                  : 'bg-text-primary hover:bg-gold-500 text-cream-50 hover:shadow-gentle'
              }`}
            >
              {product.voorraad === 0 ? 'Uitverkocht' : 'Toevoegen'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
