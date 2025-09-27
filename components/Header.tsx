'use client';

import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';
import { FiShoppingCart, FiMenu, FiX } from 'react-icons/fi';
import { useState } from 'react';

export default function Header() {
  const { getItemCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const itemCount = getItemCount();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="bg-cream-50/95 backdrop-blur-sm border-b border-cream-200 sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <h1 className="text-2xl heading-elegant">
              Sundry <span className="text-gold-500">Jewels</span>
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link 
              href="/" 
              className="text-elegant hover:text-gold-500 transition-colors duration-300"
            >
              Home
            </Link>
            <Link 
              href="/catalogus" 
              className="text-elegant hover:text-gold-500 transition-colors duration-300"
            >
              Catalogus
            </Link>
            <Link 
              href="/catalogus?categorie=epoxy-juwelen" 
              className="text-elegant hover:text-gold-500 transition-colors duration-300"
            >
              Epoxy Juwelen
            </Link>
            <Link 
              href="/catalogus?categorie=accessoires" 
              className="text-elegant hover:text-gold-500 transition-colors duration-300"
            >
              Accessoires
            </Link>
            <Link 
              href="/catalogus?categorie=suncatchers" 
              className="text-elegant hover:text-gold-500 transition-colors duration-300"
            >
              Suncatchers
            </Link>
          </nav>

          {/* Cart & Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <Link 
              href="/winkelmandje" 
              className="relative p-2 text-elegant hover:text-gold-500 transition-colors duration-300"
            >
              <FiShoppingCart size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold-400 text-cream-50 text-xs rounded-full h-5 w-5 flex items-center justify-center font-light">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 text-elegant hover:text-gold-500 transition-colors duration-300"
            >
              {isMobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-cream-200 py-6">
            <nav className="flex flex-col space-y-4">
              <Link 
                href="/" 
                className="text-elegant hover:text-gold-500 transition-colors duration-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                href="/catalogus" 
                className="text-elegant hover:text-gold-500 transition-colors duration-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Catalogus
              </Link>
              <Link 
                href="/catalogus?categorie=epoxy-juwelen" 
                className="text-elegant hover:text-gold-500 transition-colors duration-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Epoxy Juwelen
              </Link>
              <Link 
                href="/catalogus?categorie=accessoires" 
                className="text-elegant hover:text-gold-500 transition-colors duration-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Accessoires
              </Link>
              <Link 
                href="/catalogus?categorie=suncatchers" 
                className="text-elegant hover:text-gold-500 transition-colors duration-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Suncatchers
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
