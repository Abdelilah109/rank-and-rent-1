import Head from "next/head";
import Link from "next/link";
import { fetchProjects } from "../lib/notion";
import { citiesByPriority } from "../lib/moroccan-cities";
import Navigation from "../components/Navigation";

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
        {/* Hero Section */}
        <section className="text-center mb-16">
          <div className="bg-gradient-to-r from-sky-600 to-emerald-600 text-white rounded-3xl p-8 lg:p-12 shadow-2xl">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Plomberie d'Urgence
              <span className="block text-2xl lg:text-3xl font-light mt-2">Casablanca & Région</span>
            </h1>
            <p className="text-lg lg:text-xl mb-8 max-w-3xl mx-auto opacity-95">
              Intervention rapide 24/7 • Devis gratuit • Artisans locaux qualifiés
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`https://wa.me/212707458573?text=Bonjour%2C%20je%20vous%20contacte%20depuis%20le%20site%20pour%20un%20devis.`}
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-sky-600 rounded-full font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                </svg>
                WhatsApp Urgence
              </a>
              <a
                href="tel:+212707458573"
                className="inline-flex items-center justify-center px-8 py-4 bg-emerald-600 text-white rounded-full font-semibold hover:bg-emerald-700 transition-all duration-200 shadow-lg"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                </svg>
                Appeler Maintenant
              </a>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">🚀 Services par Ville</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Service de plomberie d'urgence dans {projects.length} villes du Maroc
            </p>
          </div>

          {/* High Priority Cities */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span>
              Villes Prioritaires
            </h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects
                .filter(p => citiesByPriority.high.some(city => city.slug === p.citySlug))
                .map((p) => (
                  <Link
                    key={p.id}
                    href={`/${p.citySlug}`}
                    className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-red-100 hover:border-red-300"
                  >
                    <div className="p-6 lg:p-8">
                      <div className="flex items-center justify-between mb-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          🔥 Prioritaire
                        </span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          {p.status}
                        </span>
                      </div>
                      <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3 group-hover:text-red-600 transition-colors">
                        {p.projectName || "Service de Plomberie"}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Service premium 24/7 à {p.targetCity}
                      </p>
                      <div className="flex items-center text-red-600 font-semibold">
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
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          📍 Disponible
                        </span>
                      </div>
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
              href="/blog/plomberie-maarif.html"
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
              href="/blog/depannage-anfa.html"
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
              href="/blog/chauffe-eau-casablanca.html"
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              <div className="p-6 lg:p-8">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-sky-100 text-sky-800 mb-4">
                  Chauffe-eau
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-sky-600 transition-colors">
                  Chauffe-eau Casablanca : dépannage & entretien
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Symptômes, entretien et prévention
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
              href="/blog/reparation-fuite-casablanca.html"
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              <div className="p-6 lg:p-8">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-sky-100 text-sky-800 mb-4">
                  Fuite d'eau
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-sky-600 transition-colors">
                  Réparation fuite d'eau : guide pratique
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Étapes d'urgence et conseils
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
    </>
  );
}
