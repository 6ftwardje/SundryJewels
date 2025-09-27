import { Product } from '@/types';
import productsData from '@/data/products.json';

// Simulate inventory management
let inventory = [...(productsData as Product[])];

export function getAvailableProducts(): Product[] {
  return inventory.filter(product => product.voorraad > 0);
}

export function getProductById(id: string): Product | undefined {
  return inventory.find(product => product.id === id);
}

export function updateProductStock(id: string, quantity: number): boolean {
  const product = inventory.find(p => p.id === id);
  if (!product) return false;
  
  if (product.voorraad >= quantity) {
    product.voorraad -= quantity;
    return true;
  }
  
  return false;
}

export function reserveProduct(id: string): boolean {
  return updateProductStock(id, 1);
}

export function releaseProduct(id: string): void {
  const product = inventory.find(p => p.id === id);
  if (product) {
    product.voorraad += 1;
  }
}

export function getProductsByCategory(category: string): Product[] {
  return inventory.filter(product => 
    product.categorie === category && product.voorraad > 0
  );
}

// Simulate real-time inventory updates
export function simulateInventoryUpdate() {
  // In a real application, this would sync with a database
  // For now, we'll just return the current inventory
  return inventory;
}
