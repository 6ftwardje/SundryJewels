import { Product, CATEGORIES } from '@/types';
import productsData from '@/data/products.json';
import ProductDetailClient from './ProductDetailClient';

export async function generateStaticParams() {
  const products = productsData as Product[];
  return products.map((product) => ({
    id: product.id,
  }));
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  return <ProductDetailClient productId={params.id} />;
}
