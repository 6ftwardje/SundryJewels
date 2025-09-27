'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Layout from '@/components/Layout';
import ProductCard from '@/components/ProductCard';
import CategoryFilter from '@/components/CategoryFilter';
import { Product, CategoryKey, CATEGORIES } from '@/types';
import productsData from '@/data/products.json';

export default function CatalogusPage() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const selectedCategory = searchParams.get('categorie') as CategoryKey | null;

  useEffect(() => {
    // Simulate loading from API
    setLoading(true);
    setTimeout(() => {
      setProducts(productsData as Product[]);
      setLoading(false);
    }, 500);
  }, []);

  useEffect(() => {
    if (selectedCategory && selectedCategory in CATEGORIES) {
      setFilteredProducts(
        products.filter(product => product.categorie === selectedCategory)
      );
    } else {
      setFilteredProducts(products);
    }
  }, [products, selectedCategory]);

  const getPageTitle = () => {
    if (selectedCategory && selectedCategory in CATEGORIES) {
      return CATEGORIES[selectedCategory];
    }
    return 'Catalogus';
  };

  const getPageDescription = () => {
    if (selectedCategory && selectedCategory in CATEGORIES) {
      return `Ontdek onze collectie ${CATEGORIES[selectedCategory].toLowerCase()}`;
    }
    return 'Ontdek onze volledige collectie handgemaakte creaties';
  };

  return (
    <Layout>
      <div className="bg-cream-50 min-h-screen">
        <div className="container-custom py-12">
          {/* Page Header */}
          <div className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl heading-elegant mb-6">
              {getPageTitle()}
            </h1>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              {getPageDescription()}
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            {/* Sidebar with Filters */}
            <div className="lg:w-1/4">
              <CategoryFilter />
            </div>

            {/* Products Grid */}
            <div className="lg:w-3/4">
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="card animate-pulse">
                      <div className="h-80 bg-cream-200"></div>
                      <div className="p-6">
                        <div className="h-5 bg-cream-200 rounded mb-3"></div>
                        <div className="h-4 bg-cream-200 rounded mb-6"></div>
                        <div className="flex justify-between items-center">
                          <div className="h-6 bg-cream-200 rounded w-16"></div>
                          <div className="h-8 bg-cream-200 rounded-full w-20"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredProducts.length > 0 ? (
                <>
                  <div className="mb-8">
                    <p className="text-muted">
                      {filteredProducts.length} product{filteredProducts.length !== 1 ? 'en' : ''} gevonden
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-center py-16">
                  <div className="text-8xl mb-6 opacity-40">🔍</div>
                  <h3 className="text-2xl heading-elegant mb-4">
                    Geen producten gevonden
                  </h3>
                  <p className="text-muted mb-8 max-w-md mx-auto">
                    Er zijn momenteel geen producten beschikbaar in deze categorie.
                  </p>
                  <a 
                    href="/catalogus" 
                    className="btn-primary"
                  >
                    Bekijk alle producten
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
