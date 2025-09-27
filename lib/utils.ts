import { Cart, CartItem, Product, ShippingInfo } from '@/types';

export const SHIPPING_INFO: ShippingInfo = {
  standard: 5.00,
  freeThreshold: 50.00,
  countries: ['België', 'Nederland']
};

export function calculateShipping(subtotal: number): number {
  return subtotal >= SHIPPING_INFO.freeThreshold ? 0 : SHIPPING_INFO.standard;
}

export function calculateCartTotal(cart: Cart): Cart {
  const subtotal = cart.items.reduce((sum, item) => sum + (item.product.prijs * item.quantity), 0);
  const shipping = calculateShipping(subtotal);
  const grandTotal = subtotal + shipping;

  return {
    ...cart,
    total: subtotal,
    shipping,
    grandTotal
  };
}

export function formatPrice(price: number): string {
  return `€${price.toFixed(2)}`;
}

export function generateOrderId(): string {
  return `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePhone(phone: string): boolean {
  const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
  return phoneRegex.test(phone);
}
