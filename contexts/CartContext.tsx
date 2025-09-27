'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Cart, CartItem, Product } from '@/types';
import { calculateCartTotal } from '@/lib/utils';
import { reserveProduct, releaseProduct } from '@/lib/inventory';

interface CartContextType {
  cart: Cart;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

type CartAction =
  | { type: 'ADD_ITEM'; payload: Product }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_CART'; payload: Cart };

function cartReducer(state: Cart, action: CartAction): Cart {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find(item => item.product.id === action.payload.id);
      
      if (existingItem) {
        const updatedItems = state.items.map(item =>
          item.product.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        return calculateCartTotal({ ...state, items: updatedItems });
      } else {
        const newItems = [...state.items, { product: action.payload, quantity: 1 }];
        return calculateCartTotal({ ...state, items: newItems });
      }
    }
    
    case 'REMOVE_ITEM': {
      const updatedItems = state.items.filter(item => item.product.id !== action.payload);
      return calculateCartTotal({ ...state, items: updatedItems });
    }
    
    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity <= 0) {
        return cartReducer(state, { type: 'REMOVE_ITEM', payload: action.payload.productId });
      }
      
      const updatedItems = state.items.map(item =>
        item.product.id === action.payload.productId
          ? { ...item, quantity: action.payload.quantity }
          : item
      );
      return calculateCartTotal({ ...state, items: updatedItems });
    }
    
    case 'CLEAR_CART':
      return calculateCartTotal({ ...state, items: [] });
    
    case 'LOAD_CART':
      return action.payload;
    
    default:
      return state;
  }
}

const initialState: Cart = {
  items: [],
  total: 0,
  shipping: 0,
  grandTotal: 0
};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('sundryjewels-cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        dispatch({ type: 'LOAD_CART', payload: parsedCart });
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('sundryjewels-cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product) => {
    if (product.voorraad > 0 && reserveProduct(product.id)) {
      dispatch({ type: 'ADD_ITEM', payload: product });
    }
  };

  const removeFromCart = (productId: string) => {
    const item = cart.items.find(item => item.product.id === productId);
    if (item) {
      releaseProduct(productId);
    }
    dispatch({ type: 'REMOVE_ITEM', payload: productId });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    const item = cart.items.find(item => item.product.id === productId);
    if (item) {
      const currentQuantity = item.quantity;
      const difference = quantity - currentQuantity;
      
      if (difference > 0) {
        // Adding items - reserve them
        for (let i = 0; i < difference; i++) {
          if (!reserveProduct(productId)) {
            // If we can't reserve all items, stop
            break;
          }
        }
      } else if (difference < 0) {
        // Removing items - release them
        for (let i = 0; i < Math.abs(difference); i++) {
          releaseProduct(productId);
        }
      }
    }
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } });
  };

  const clearCart = () => {
    // Release all reserved items
    cart.items.forEach(item => {
      for (let i = 0; i < item.quantity; i++) {
        releaseProduct(item.product.id);
      }
    });
    dispatch({ type: 'CLEAR_CART' });
  };

  const getItemCount = () => {
    return cart.items.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getItemCount
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
