import Head from "next/head";
import Link from "next/link";
import { fetchProjects } from "../lib/notion";
import { citiesByPriority } from "../lib/moroccan-cities";
import Navigation from "../components/Navigation";
import { CityImage, HeroVideo } from "../components/ImageGallery";
import Footer from "../components/Footer";

export async function getStaticProps() {
  const projects = await fetchProjects();

  return {
    props: {
      projects
    },
    revalidate: 60
  };
}

export default function Home({ projects }) {
  return (
    <>
      <Head>
        <title>Plomberie d'Urgence Casablanca | Service 24/7 | Devis Gratuit</title>
        <meta name="description" content="Service de plomberie d'urgence à Casablanca, disponible 24/7. Intervention rapide, devis gratuit et artisans locaux qualifiés." />
        <meta name="keywords" content="plomberie Casablanca, dépannage plomberie, urgence plomberie, fuite d'eau Casablanca, plombier Casablanca 24/7" />
        <link rel="canonical" href="https://rank-and-rent-1.vercel.app/" />
        <meta property="og:title" content="Plomberie d'Urgence Casablanca | Service 24/7" />
        <meta property="og:description" content="Service de plomberie d'urgence à Casablanca, disponible 24/7. Intervention rapide et devis gratuit." />
        <meta property="og:url" content="https://rank-and-rent-1.vercel.app/" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Plomberie d'Urgence Casablanca | Service 24/7" />
        <meta name="twitter:description" content="Service de plomberie d'urgence à Casablanca, disponible 24/7. Intervention rapide et devis gratuit." />
        <link href="/styles/animations.css" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Plomberie d'Urgence Casablanca",
              description: "Service de plomberie d'urgence 24/7 à Casablanca et environs",
              url: "https://rank-and-rent-1.vercel.app/",
              telephone: "+212707458573",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Casablanca",
                addressCountry: "MA"
              },
              openingHours: "Mo-Su 00:00-23:59",
              availableLanguage: ["fr", "ar"],
              areaServed: "Casablanca",
              serviceType: "Emergency Plumbing",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+212707458573",
                contactType: "emergency",
                availableLanguage: ["fr", "ar"],
                areaServed: "Casablanca"
              }
            })
          }}
        />
      </Head>

      <Navigation />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-16">
        {/* Hero Section with Video Background */}
        <section className="text-center mb-16 relative">
          {/* Video Background */}
          <div className="absolute inset-0 -z-10 rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-sky-600/90 to-emerald-600/90 z-10"></div>
            <HeroVideo />
          </div>
          
          {/* Animated Content */}
          <div className="bg-gradient-to-r from-sky-600 to-emerald-600 text-white rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-4 left-4 w-2 h-2 bg-white/20 rounded-full animate-pulse"></div>
              <div className="absolute top-12 right-8 w-3 h-3 bg-white/10 rounded-full animate-ping"></div>
              <div className="absolute bottom-8 left-12 w-4 h-4 bg-white/15 rounded-full animate-bounce"></div>
              <div className="absolute bottom-4 right-4 w-2 h-2 bg-white/20 rounded-full animate-pulse"></div>
              <div className="absolute top-1/2 left-1/3 w-6 h-6 bg-white/5 rounded-full animate-ping"></div>
            </div>
            
            <div className="relative z-20">
              {/* Animated Badge */}
              <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6 animate-bounce">
                <span className="relative flex h-3 w-3 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-sm font-medium">Disponible 24/7 • Intervention sous 30min</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in">
                Plomberie d'Urgence
                <span className="block text-2xl lg:text-3xl font-light mt-2">Casablanca & Région</span>
              </h1>
              <p className="text-lg lg:text-xl mb-8 max-w-3xl mx-auto opacity-95 animate-fade-in-delay">
                Intervention rapide 24/7 • Devis gratuit • Artisans locaux qualifiés
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay-2">
                <a
                  href={`https://wa.me/212707458573?text=Bonjour%2C%20je%20vous%20contacte%20depuis%20le%20site%20pour%20un%20devis.`}
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-sky-600 rounded-full font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-5 h-5 mr-2 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                  </svg>
                  WhatsApp Urgence
                </a>
                <a
                  href="tel:+212707458573"
                  className="inline-flex items-center justify-center px-8 py-4 bg-emerald-600 text-white rounded-full font-semibold hover:bg-emerald-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <svg className="w-5 h-5 mr-2 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                  </svg>
                  Appeler Maintenant
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="mb-16">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">🚀 Services par Ville</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Service de plomberie d'urgence dans {projects.length} villes du Maroc
            </p>
          </div>

          {/* High Priority Cities */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center animate-slide-left">
              <span className="w-3 h-3 bg-red-500 rounded-full mr-2 animate-pulse"></span>
              Villes Prioritaires
            </h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects
                .filter(p => citiesByPriority.high.some(city => city.slug === p.citySlug))
                .map((p, index) => (
                  <Link
                    key={p.id}
                    href={`/${p.citySlug}`}
                    className="group service-card bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-red-100 hover:border-red-300 animate-fade-in-delay"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {/* City Image */}
                    <div className="image-hover-zoom h-48 bg-gradient-to-br from-red-50 to-orange-50 relative overflow-hidden">
                      <CityImage 
                        city={p.targetCity}
                        alt={`Plomberie ${p.targetCity}`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-500 text-white animate-pulse">
                          🔥 Prioritaire
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-4 text-white">
                        <div className="text-sm font-medium">Disponible 24/7</div>
                      </div>
                    </div>
                    
                    <div className="p-6 lg:p-8">
                      <div className="flex items-center justify-between mb-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          {p.status}
                        </span>
                        <div className="flex items-center text-yellow-500">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                          </svg>
                          <span className="ml-1 text-xs">4.9</span>
                        </div>
                      </div>
                      <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3 group-hover:text-red-600 transition-colors">
                        {p.projectName || "Service de Plomberie"}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Service premium 24/7 à {p.targetCity}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-500">
                          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                          </svg>
                          {p.targetCity}
                        </div>
                        <div className="flex items-center text-red-600 font-semibold">
                          Voir les détails
                          <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>

          {/* Medium Priority Cities */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <span className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></span>
              Villes en Expansion
            </h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects
                .filter(p => citiesByPriority.medium.some(city => city.slug === p.citySlug))
                .map((p) => (
                  <Link
                    key={p.id}
                    href={`/${p.citySlug}`}
                    className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-yellow-100 hover:border-yellow-300"
                  >
                    <div className="p-6 lg:p-8">
                      <div className="flex items-center justify-between mb-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                          📈 En croissance
                        </span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          {p.status}
                        </span>
                      </div>
                      <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3 group-hover:text-yellow-600 transition-colors">
                        {p.projectName || "Service de Plomberie"}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Service rapide à {p.targetCity}
                      </p>
                      <div className="flex items-center text-yellow-600 font-semibold">
                        Voir les détails
                        <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
                        </svg>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>

          {/* All Other Cities */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <span className="w-3 h-3 bg-blue-500 rounded-full mr-2"></span>
              Autres Villes
            </h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {projects
                .filter(p => 
                  !citiesByPriority.high.some(city => city.slug === p.citySlug) &&
                  !citiesByPriority.medium.some(city => city.slug === p.citySlug)
                )
                .map((p) => (
                  <Link
                    key={p.id}
                    href={`/${p.citySlug}`}
                    className="group bg-white rounded-xl shadow hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-300"
                  >
                    <div className="image-hover-zoom h-32 bg-gradient-to-br from-blue-50 to-indigo-50 relative overflow-hidden">
                      <CityImage 
                        city={p.targetCity}
                        alt={`Plomberie ${p.targetCity}`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                      <div className="absolute top-2 left-2">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-500 text-white">
                          📍 Disponible
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {p.targetCity}
                      </h3>
                      <div className="flex items-center text-blue-600 text-sm font-semibold">
                        Service 24/7
                        <svg className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
                        </svg>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </section>

        {/* Creative Content Block - Updated */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">🎯 Pourquoi Nous Choisir ?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              L'excellence de notre service de plomberie à travers tout le Maroc
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            {/* Trust & Expertise */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🏆</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Confiance & Expertise</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-center">
                  <img 
                    src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop" 
                    alt="Expert plombier"
                    className="rounded-lg shadow-md"
                  />
                </div>
                <p className="text-gray-700">Artisans certifiés avec plus de 10 ans d'expérience</p>
                <ul className="text-left text-gray-600 space-y-2">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Formation continue et certifications</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Équipement de dernière génération</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Garantie sur tous travaux</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Speed & Availability */}
            <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Rapidité & Disponibilité</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-center">
                  <img 
                    src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop" 
                    alt="Emergency service"
                    className="rounded-lg shadow-md"
                  />
                </div>
                <p className="text-gray-700">Intervention sous 30 minutes, 24/7</p>
                <ul className="text-left text-gray-600 space-y-2">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Service d'urgence prioritaire</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Disponible jours fériés</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Suivi téléphonique</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Quality & Innovation */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">💎</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Qualité & Innovation</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-center">
                  <img 
                    src="https://images.unsplash.com/photo-1566073771259-6a8506099975?w=300&h=200&fit=crop" 
                    alt="Quality tools"
                    className="rounded-lg shadow-md"
                  />
                </div>
                <p className="text-gray-700">Matériaux premium et techniques modernes</p>
                <ul className="text-left text-gray-600 space-y-2">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Pièces certifiées</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Techniques de diagnostic avancées</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Solutions durables</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Blog Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Guides & Conseils</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Articles pratiques pour gérer les urgences de plomberie
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <a
              href="/blog/plomberie-maarif"
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              <div className="p-6 lg:p-8">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-sky-100 text-sky-800 mb-4">
                  Maârif
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-sky-600 transition-colors">
                  Plomberie à Maârif : urgences et solutions rapides
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Les bons réflexes en cas d'urgence
                </p>
                <div className="flex items-center text-sky-600 font-semibold text-sm">
                  Lire l'article
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
              </div>
            </a>

            <a
              href="/blog/depannage-anfa"
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              <div className="p-6 lg:p-8">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-sky-100 text-sky-800 mb-4">
                  Anfa
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-sky-600 transition-colors">
                  Dépannage plomberie Anfa : intervention rapide
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Signes d'alerte et actions immédiates
                </p>
                <div className="flex items-center text-sky-600 font-semibold text-sm">
                  Lire l'article
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
              </div>
            </a>

            <a
              href="/blog/chauffe-eau-casablanca"
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              <div className="p-6 lg:p-8">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-sky-100 text-sky-800 mb-4">
                  Casablanca
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-sky-600 transition-colors">
                  Chauffe-eau Casablanca : guide complet
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Installation, dépannage et entretien
                </p>
                <div className="flex items-center text-sky-600 font-semibold text-sm">
                  Lire l'article
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
              </div>
            </a>

            <a
              href="/blog/reparation-fuite-casablanca"
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              <div className="p-6 lg:p-8">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-sky-100 text-sky-800 mb-4">
                  Casablanca
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-sky-600 transition-colors">
                  Réparation fuite Casablanca : diagnostic
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Détection et réparation des fuites
                </p>
                <div className="flex items-center text-sky-600 font-semibold text-sm">
                  Lire l'article
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
              </div>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
