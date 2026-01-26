import Link from 'next/link';
import { CityImage } from './ImageGallery';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-sky-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">🔧</span>
              </div>
              <div>
                <h3 className="font-bold text-xl">Plomberie Maroc</h3>
                <p className="text-sm text-gray-400">Service d'urgence 24/7</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Votre service de plomberie de confiance dans tout le Maroc. 
              Intervention rapide, artisans certifiés, et satisfaction garantie.
            </p>
            <div className="flex space-x-4">
              <a 
                href="tel:+212707458573" 
                className="inline-flex items-center px-3 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition-colors text-sm"
              >
                <span className="mr-2">📞</span>
                Appeler
              </a>
              <a 
                href="https://wa.me/212707458573" 
                className="inline-flex items-center px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="mr-2">💬</span>
                WhatsApp
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg">Nos Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="hover:text-sky-400 transition-colors cursor-pointer">
                🔧 Dépannage d'urgence
              </li>
              <li className="hover:text-sky-400 transition-colors cursor-pointer">
                🚿 Installation sanitaire
              </li>
              <li className="hover:text-sky-400 transition-colors cursor-pointer">
                🔥 Chauffe-eau et chauffage
              </li>
              <li className="hover:text-sky-400 transition-colors cursor-pointer">
                💧 Détection de fuites
              </li>
              <li className="hover:text-sky-400 transition-colors cursor-pointer">
                🏠 Rénovation complète
              </li>
              <li className="hover:text-sky-400 transition-colors cursor-pointer">
                ⚡ Maintenance préventive
              </li>
            </ul>
          </div>

          {/* Major Cities */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg">Villes Principales</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/casablanca" className="hover:text-sky-400 transition-colors">
                  🏙️ Casablanca
                </Link>
              </li>
              <li>
                <Link href="/rabat" className="hover:text-sky-400 transition-colors">
                  🏛️ Rabat
                </Link>
              </li>
              <li>
                <Link href="/marrakech" className="hover:text-sky-400 transition-colors">
                  🕌 Marrakech
                </Link>
              </li>
              <li>
                <Link href="/fes" className="hover:text-sky-400 transition-colors">
                  🏺 Fès
                </Link>
              </li>
              <li>
                <Link href="/tanger" className="hover:text-sky-400 transition-colors">
                  🌊 Tanger
                </Link>
              </li>
              <li>
                <Link href="/agadir" className="hover:text-sky-400 transition-colors">
                  🏖️ Agadir
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg">Contact & Horaires</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start space-x-2">
                <span className="text-sky-400">📱</span>
                <div>
                  <p className="font-medium">Téléphone</p>
                  <a href="tel:+212707458573" className="hover:text-sky-400 transition-colors">
                    +212 707-458-573
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-green-400">💬</span>
                <div>
                  <p className="font-medium">WhatsApp</p>
                  <a 
                    href="https://wa.me/212707458573" 
                    className="hover:text-green-400 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    +212 707-458-573
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-yellow-400">🕐</span>
                <div>
                  <p className="font-medium">Disponibilité</p>
                  <p className="text-sm">24/7 - 7j/7</p>
                  <p className="text-sm">Jours fériés inclus</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-purple-400">📍</span>
                <div>
                  <p className="font-medium">Couverture</p>
                  <p className="text-sm">Tout le Maroc</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cities Showcase */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-6">
            <h4 className="font-bold text-lg">Service dans toutes les villes du Maroc</h4>
            <p className="text-gray-400 text-sm">De Tétouan à Lagouira, nous sommes partout pour vous</p>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-12 gap-4">
            {[
              'casablanca', 'rabat', 'marrakech', 'fes', 'tanger', 'agadir',
              'meknes', 'oujda', 'kenitra', 'tetouan', 'safi', 'eljadida'
            ].map((city, index) => (
              <Link
                key={city}
                href={`/${city}`}
                className="group relative overflow-hidden rounded-lg"
              >
                <div className="aspect-square">
                  <CityImage 
                    city={city}
                    alt={`Plomberie ${city}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-2 text-center">
                    <p className="text-white text-xs font-medium group-hover:text-sky-300 transition-colors">
                      {city.charAt(0).toUpperCase() + city.slice(1)}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © {currentYear} Plomberie Maroc. Tous droits réservés.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Service de plomberie professionnel certifié au Maroc
              </p>
            </div>
            <div className="flex space-x-6 text-sm">
              <Link href="#" className="text-gray-400 hover:text-sky-400 transition-colors">
                Mentions légales
              </Link>
              <Link href="#" className="text-gray-400 hover:text-sky-400 transition-colors">
                Confidentialité
              </Link>
              <Link href="#" className="text-gray-400 hover:text-sky-400 transition-colors">
                CGV
              </Link>
              <Link href="/admin" className="text-gray-400 hover:text-sky-400 transition-colors">
                Admin
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="bg-black/50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-8 text-xs text-gray-400">
            <div className="flex items-center space-x-2">
              <span className="text-green-400">✓</span>
              <span>Artisans certifiés</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-green-400">✓</span>
              <span>Garantie 2 ans</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-green-400">✓</span>
              <span>Devis gratuit</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-green-400">✓</span>
              <span>Intervention 30min</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-green-400">✓</span>
              <span>Paiement sécurisé</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-green-400">✓</span>
              <span>Service 24/7</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
