import Link from 'next/link';
import { useState } from 'react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-blue-600">🔧 Plomberie</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
              Accueil
            </Link>
            
            <div className="relative group">
              <button className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center">
                Villes
                <svg className="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"/>
                </svg>
              </button>
              <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-1">
                  <Link href="/casablanca" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Casablanca</Link>
                  <Link href="/rabat" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Rabat</Link>
                  <Link href="/marrakech" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Marrakech</Link>
                  <Link href="/fes" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Fès</Link>
                  <Link href="/tanger" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Tanger</Link>
                  <Link href="/maarif" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Maarif</Link>
                  <Link href="/anfa" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Anfa</Link>
                </div>
              </div>
            </div>

            <Link href="/ab-dashboard" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
              A/B Tests
            </Link>
            
            <Link href="/analytics" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
              Analytics
            </Link>

            <div className="relative group">
              <button className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center">
                Blog
                <svg className="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"/>
                </svg>
              </button>
              <div className="absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-1">
                  <Link href="/blog/plomberie-maarif" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Plomberie Maarif</Link>
                  <Link href="/blog/depannage-anfa" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Dépannage Anfa</Link>
                  <Link href="/blog/chauffe-eau-casablanca" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Chauffe-eau Casablanca</Link>
                  <Link href="/blog/reparation-fuite-casablanca" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Réparation Fuite Casablanca</Link>
                </div>
              </div>
            </div>

            <div className="relative group">
              <button className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center">
                Admin
                <svg className="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"/>
                </svg>
              </button>
              <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-1">
                  <Link href="/admin" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">🔐 Admin Dashboard</Link>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-blue-600 p-2 rounded-md"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            <Link href="/" className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium">
              Accueil
            </Link>
            
            <div className="border-t pt-2">
              <div className="text-gray-500 px-3 py-2 text-sm font-medium">Villes Principales</div>
              <Link href="/casablanca" className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base">Casablanca</Link>
              <Link href="/rabat" className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base">Rabat</Link>
              <Link href="/marrakech" className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base">Marrakech</Link>
              <Link href="/fes" className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base">Fès</Link>
              <Link href="/tanger" className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base">Tanger</Link>
              <Link href="/maarif" className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base">Maarif</Link>
              <Link href="/anfa" className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base">Anfa</Link>
            </div>

            <div className="border-t pt-2">
              <Link href="/ab-dashboard" className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium">
                A/B Tests
              </Link>
              <Link href="/analytics" className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium">
                Analytics
              </Link>
            </div>

            <div className="border-t pt-2">
              <Link href="/admin" className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium">
                🔐 Admin Dashboard
              </Link>
            </div>

            <div className="border-t pt-2">
              <div className="text-gray-500 px-3 py-2 text-sm font-medium">Articles Blog</div>
              <Link href="/blog/plomberie-maarif" className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base">Plomberie Maarif</Link>
              <Link href="/blog/depannage-anfa" className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base">Dépannage Anfa</Link>
              <Link href="/blog/chauffe-eau-casablanca" className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base">Chauffe-eau Casablanca</Link>
              <Link href="/blog/reparation-fuite-casablanca" className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base">Réparation Fuite Casablanca</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
