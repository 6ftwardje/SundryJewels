'use client';

import Image from 'next/image';
import Link from 'next/link';
import { CartItem as CartItemType } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/contexts/CartContext';
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(item.product.id);
    } else {
      updateQuantity(item.product.id, newQuantity);
    }
  };

  const handleRemove = () => {
    removeFromCart(item.product.id);
  };

  return (
    <div className="flex items-center space-x-6 p-6 border-b border-cream-200 last:border-b-0">
      {/* Product Image */}
      <div className="relative w-24 h-24 bg-cream-100 rounded-xl overflow-hidden flex-shrink-0">
        {item.product.fotos && item.product.fotos.length > 0 ? (
          <Image
            src={item.product.fotos[0]}
            alt={item.product.naam}
            fill
            className="object-cover"
            sizes="96px"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-cream-400">
            <span className="text-3xl">📷</span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="flex-grow min-w-0">
        <Link 
          href={`/product/${item.product.id}`}
          className="text-lg heading-elegant hover:text-gold-500 transition-colors duration-300"
        >
          {item.product.naam}
        </Link>
        <p className="text-muted text-sm mt-1">
          {formatPrice(item.product.prijs)} per stuk
        </p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center space-x-3">
        <button
          onClick={() => handleQuantityChange(item.quantity - 1)}
          className="p-2 rounded-full hover:bg-cream-100 transition-colors duration-300"
        >
          <FiMinus size={16} />
        </button>
        
        <span className="w-8 text-center text-elegant">
          {item.quantity}
        </span>
        
        <button
          onClick={() => handleQuantityChange(item.quantity + 1)}
          className="p-2 rounded-full hover:bg-cream-100 transition-colors duration-300"
        >
          <FiPlus size={16} />
        </button>
      </div>

      {/* Total Price */}
      <div className="text-right min-w-0">
        <div className="text-lg heading-elegant text-gold-500">
          {formatPrice(item.product.prijs * item.quantity)}
        </div>
      </div>

      {/* Remove Button */}
      <button
        onClick={handleRemove}
        className="p-2 text-cream-400 hover:text-blush-500 transition-colors duration-300"
      >
        <FiTrash2 size={16} />
      </button>
    </div>
  );
}
