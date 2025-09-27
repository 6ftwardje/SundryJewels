'use client';

import { CATEGORIES, CategoryKey } from '@/types';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

export default function CategoryFilter() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const selectedCategory = searchParams.get('categorie') || 'all';

  const handleCategoryChange = (category: string) => {
    const params = new URLSearchParams(searchParams);
    
    if (category === 'all') {
      params.delete('categorie');
    } else {
      params.set('categorie', category);
    }
    
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="card p-6 mb-8">
      <h3 className="heading-elegant text-lg mb-6">Filter op categorie</h3>
      <div className="space-y-4">
        <label className="flex items-center cursor-pointer">
          <input
            type="radio"
            name="category"
            value="all"
            checked={selectedCategory === 'all'}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="mr-3 text-gold-500 focus:ring-gold-400"
          />
          <span className="text-elegant">Alle categorieën</span>
        </label>
        
        {Object.entries(CATEGORIES).map(([key, name]) => (
          <label key={key} className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="category"
              value={key}
              checked={selectedCategory === key}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="mr-3 text-gold-500 focus:ring-gold-400"
            />
            <span className="text-elegant">{name}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
