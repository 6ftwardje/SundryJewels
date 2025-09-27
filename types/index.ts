export interface Product {
  id: string;
  naam: string;
  categorie: string;
  prijs: number;
  beschrijving: string;
  fotos: string[];
  voorraad: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
  shipping: number;
  grandTotal: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  customer: {
    naam: string;
    email: string;
    telefoon: string;
    adres: string;
  };
  total: number;
  shipping: number;
  grandTotal: number;
  status: 'pending' | 'confirmed';
  createdAt: Date;
}

export interface ShippingInfo {
  standard: number;
  freeThreshold: number;
  countries: string[];
}

export const CATEGORIES = {
  'epoxy-juwelen': 'Epoxy Juwelen',
  'accessoires': 'Accessoires',
  'suncatchers': 'Suncatchers'
} as const;

export type CategoryKey = keyof typeof CATEGORIES;
