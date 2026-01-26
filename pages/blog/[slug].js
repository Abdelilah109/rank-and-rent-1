import Head from "next/head";
import Link from "next/link";
import Navigation from "../../components/Navigation";
import SmartCTA from "../../components/SmartCTA";
import { BlogImage, VideoPlayer } from "../../components/ImageGallery";

// Blog articles data
const blogArticles = {
  "plomberie-maarif": {
    title: "Plomberie à Maârif : Urgences et Solutions Rapides",
    description: "Guide complet pour les urgences de plomberie dans le quartier Maârif à Casablanca",
    city: "Maârif",
    citySlug: "maarif",
    content: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        alt: "Plomberie d'urgence à Maârif",
        caption: "Service de plomberie professionnel disponible 24/7 à Maârif"
      },
      {
        type: "heading",
        text: "🚨 Urgence Plomberie Maârif : Intervention Rapide"
      },
      {
        type: "paragraph",
        text: "Maârif, quartier dynamique de Casablanca, nécessite un service de plomberie réactif. Que ce soit pour une fuite soudaine, un bouchon ou une installation neuve, nos artisans locaux interviennent rapidement."
      },
      {
        type: "video",
        src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        poster: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        caption: "Tutoriel : Comment gérer une fuite d'eau en attendant le plombier"
      },
      {
        type: "heading",
        text: "🔧 Services Disponibles 24/7"
      },
      {
        type: "list",
        items: [
          "Dépannage d'urgence (fuites, débordements)",
          "Installation de sanitaires et robinetterie",
          "Maintenance chaudière et chauffage",
          "Diagnostic fuite cachée",
          "Assainissement et évacuation",
          "Installation gaz et sécurité"
        ]
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        alt: "Équipe de plombiers professionnels à Maârif",
        caption: "Nos artisans locaux certifiés et expérimentés"
      },
      {
        type: "heading",
        text: "🎯 Pourquoi Choisir Nos Services à Maârif ?"
      },
      {
        type: "paragraph",
        text: "Localisés dans le quartier depuis plus de 10 ans, nous connaissons parfaitement les spécificités des immeubles modernes et anciens de Maârif. Intervention garantie et devis gratuit."
      },
      {
        type: "cta",
        text: "URGENCE PLOMBERIE MAÂRIF",
        subtext: "Disponible 24/7 - Intervention sous 30min"
      }
    ]
  },
  "depannage-anfa": {
    title: "Dépannage Plomberie Anfa : Intervention Rapide",
    description: "Service de dépannage plomberie express dans le quartier Anfa à Casablanca",
    city: "Anfa",
    citySlug: "anfa",
    content: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=1200&h=800&fit=crop",
        alt: "Dépannage plomberie Anfa",
        caption: "Service de dépannage professionnel disponible 24/7 à Anfa"
      },
      {
        type: "heading",
        text: "⚡ Dépannage Express Anfa"
      },
      {
        type: "paragraph",
        text: "Le quartier Anfa, avec ses immeubles modernes et résidences, demande un service de plomberie professionnel et rapide. Nos experts connaissent parfaitement les spécificités du quartier."
      },
      {
        type: "video",
        src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=800&fit=crop",
        caption: "Tutoriel : Que faire en cas de fuite d'eau à Anfa"
      },
      {
        type: "heading",
        text: "🏠 Spécialités Anfa"
      },
      {
        type: "list",
        items: [
          "Plomberie pour immeubles de standing",
          "Maintenance chaudière et chauffage",
          "Installation salle de bain premium",
          "Diagnostic fuite cachée",
          "Intervention discrète et propre"
        ]
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1566073771259-6a8506099975?w=1200&h=800&fit=crop",
        alt: "Équipe de plombiers Anfa",
        caption: "Nos experts spécialisés pour le quartier Anfa"
      },
      {
        type: "heading",
        text: "🎯 Notre Engagement Anfa"
      },
      {
        type: "paragraph",
        text: "Intervention sous 60 minutes dans le quartier Anfa. Matériel professionnel, garantie de satisfaction, et disponible 7j/7."
      },
      {
        type: "cta",
        text: "DÉPANNAGE ANFA URGENT",
        subtext: "Artisans locaux certifiés"
      }
    ]
  },
  "chauffe-eau-casablanca": {
    title: "Chauffe-eau Casablanca : Installation et Dépannage",
    description: "Guide complet pour chauffe-eau à Casablanca : choix, installation, et dépannage",
    city: "Casablanca",
    citySlug: "casablanca",
    content: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=800&fit=crop",
        alt: "Installation chauffe-eau Casablanca",
        caption: "Service professionnel d'installation et dépannage de chauffe-eau"
      },
      {
        type: "heading",
        text: "🔥 Chauffe-eau : Le Confort au Quotidien"
      },
      {
        type: "paragraph",
        text: "Une panne de chauffe-eau à Casablanca ? Pas de panique ! Nos techniciens interviennent rapidement pour rétablir votre eau chaude, essentielle au confort marocain."
      },
      {
        type: "video",
        src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
        poster: "https://images.unsplash.com/photo-1571019613454-1ba2d42d2d85?w=1200&h=800&fit=crop",
        caption: "Tutoriel : Entretien de base de votre chauffe-eau"
      },
      {
        type: "heading",
        text: "🛠️ Nos Services Chauffe-eau"
      },
      {
        type: "list",
        items: [
          "Installation chauffe-eau électrique et gaz",
          "Dépannage résistance et thermostat",
          "Vidange et détartrage",
          "Changement groupe de sécurité",
          "Mise aux normes gaz"
        ]
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1581092796581-5c684c8a5c5a?w=1200&h=800&fit=crop",
        alt: "Technicien chauffe-eau Casablanca",
        caption: "Nos experts certifiés pour tous types de chauffe-eau"
      },
      {
        type: "heading",
        text: "💡 Conseils Casablanca"
      },
      {
        type: "paragraph",
        text: "Entretenez votre chauffe-eau tous les 2 ans. L'eau calcaire de Casablanca nécessite un détartrage régulier pour préserver l'appareil."
      },
      {
        type: "cta",
        text: "CHAUFFE-EAU EN PANNE ?",
        subtext: "Eau chaude restauré en 2h"
      }
    ]
  },
  "reparation-fuite-casablanca": {
    title: "Réparation Fuite Casablanca : Diagnostic et Solutions",
    description: "Service de réparation de fuites d'eau à Casablanca : détection rapide et réparation durable",
    city: "Casablanca",
    citySlug: "casablanca",
    content: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1581092796581-5c684c8a5c5a?w=1200&h=800&fit=crop",
        alt: "Réparation fuite d'eau Casablanca",
        caption: "Service de détection et réparation de fuites professionnel"
      },
      {
        type: "heading",
        text: "💧 Fuite d'Eau : Urgence à Casablanca"
      },
      {
        type: "paragraph",
        text: "Une fuite peut causer des dégâts importants dans votre appartement ou maison à Casablanca. Intervention rapide indispensable pour limiter les dommages."
      },
      {
        type: "video",
        src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        poster: "https://images.unsplash.com/photo-1566073771259-6a8506099975?w=1200&h=800&fit=crop",
        caption: "Tutoriel : Comment identifier une fuite d'eau"
      },
      {
        type: "heading",
        text: "🔍 Types de Fuites Traitées"
      },
      {
        type: "list",
        items: [
          "Fuite robinet et mitigeur",
          "Fuite canalisation murale",
          "Fuite sous baignoire/douche",
          "Fuite réservoir WC",
          "Fuite toiture et terrasse"
        ]
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1571019613454-1ba2d42d2d85?w=1200&h=800&fit=crop",
        alt: "Équipement de détection de fuites",
        caption: "Matériel professionnel pour localiser les fuites cachées"
      },
      {
        type: "heading",
        text: "👁️ Détection Avancée"
      },
      {
        type: "paragraph",
        text: "Nous utilisons des caméras endoscopiques pour localiser précisément les fuites cachées, sans destruction inutile."
      },
      {
        type: "cta",
        text: "FUITE URGENTE CASABLANCA",
        subtext: "Détection et réparation express"
      }
    ]
  }
};

export async function getStaticPaths() {
  const paths = Object.keys(blogArticles).map(slug => ({
    params: { slug }
  }));

  return {
    paths,
    fallback: false
  };
}

export async function getStaticProps({ params }) {
  const article = blogArticles[params.slug];
  
  if (!article) {
    return { notFound: true };
  }

  return {
    props: {
      article,
      slug: params.slug
    }
  };
}

export default function BlogArticle({ article, slug }) {
  const renderContent = (content) => {
    return content.map((item, index) => {
      switch (item.type) {
        case 'image':
          return (
            <div key={index} className="my-8 rounded-2xl overflow-hidden shadow-lg">
              <BlogImage 
                slug={slug}
                alt={item.alt || `Image pour ${article.title}`}
                className="w-full h-64 object-cover"
              />
              {item.caption && (
                <p className="text-sm text-gray-600 p-4 bg-gray-50 italic text-center">
                  {item.caption}
                </p>
              )}
            </div>
          );
        
        case 'video':
          return (
            <div key={index} className="my-8 rounded-2xl overflow-hidden shadow-lg">
              <VideoPlayer 
                src={item.src}
                poster={item.poster}
                className="w-full h-64 object-cover"
                controls={true}
              />
              {item.caption && (
                <p className="text-sm text-gray-600 p-4 bg-gray-50 italic text-center">
                  {item.caption}
                </p>
              )}
            </div>
          );
        
        case 'heading':
          return (
            <h2 key={index} className="text-2xl font-bold text-gray-900 mb-4 mt-8">
              {item.text}
            </h2>
          );
        
        case 'paragraph':
          return (
            <p key={index} className="text-lg text-gray-700 mb-6 leading-relaxed">
              {item.text}
            </p>
          );
        
        case 'list':
          return (
            <ul key={index} className="space-y-3 mb-6">
              {item.items.map((listItem, i) => (
                <li key={i} className="flex items-start">
                  <span className="text-blue-600 mr-3 mt-1">•</span>
                  <span className="text-gray-700">{listItem}</span>
                </li>
              ))}
            </ul>
          );
        
        case 'cta':
          return (
            <div key={index} className="bg-gradient-to-r from-blue-600 to-emerald-600 rounded-2xl p-8 text-white text-center mb-8">
              <h3 className="text-2xl font-bold mb-3">{item.text}</h3>
              <p className="text-lg mb-6 opacity-90">{item.subtext}</p>
              <SmartCTA 
                citySlug={article.citySlug} 
                targetCity={article.city} 
                language="fr"
              />
            </div>
          );
        
        default:
          return null;
      }
    });
  };

  return (
    <>
      <Head>
        <title>{article.title} | Plomberie {article.city}</title>
        <meta name="description" content={article.description} />
        <meta name="keywords" content={`plomberie ${article.city}, dépannage ${article.city}, urgence plomberie, ${article.citySlug}`} />
        <link rel="canonical" href={`https://rank-and-rent-1.vercel.app/blog/${slug}`} />
        
        {/* Open Graph */}
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.description} />
        <meta property="og:url" content={`https://rank-and-rent-1.vercel.app/blog/${slug}`} />
        <meta property="og:type" content="article" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={article.description} />
        
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: article.title,
              description: article.description,
              author: {
                "@type": "LocalBusiness",
                name: "Plomberie d'Urgence Casablanca"
              },
              publisher: {
                "@type": "LocalBusiness",
                name: "Plomberie d'Urgence Casablanca",
                telephone: "+212707458573",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: article.city,
                  addressCountry: "MA"
                }
              },
              datePublished: new Date().toISOString(),
              dateModified: new Date().toISOString(),
              mainEntityOfPage: {
                "@type": "WebPage",
                "@id": `https://rank-and-rent-1.vercel.app/blog/${slug}`
              }
            })
          }}
        />
      </Head>

      <Navigation />

      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white">
          <div className="max-w-4xl mx-auto px-4 py-16 text-center">
            <div className="mb-4">
              <span className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-semibold">
                📍 {article.city}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              {article.title}
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              {article.description}
            </p>
          </div>
        </div>

        {/* Article Content */}
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            {/* Mobile First Notice */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
              <div className="flex items-center">
                <span className="text-2xl mr-3">📱</span>
                <div>
                  <h3 className="font-semibold text-blue-900">Optimisé Mobile</h3>
                  <p className="text-blue-700 text-sm">Page conçue pour le mobile-first au Maroc</p>
                </div>
              </div>
            </div>

            {/* Article Content */}
            <div className="prose prose-lg max-w-none">
              {renderContent(article.content)}
            </div>

            {/* WhatsApp CTA Section */}
            <div className="mt-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-8 text-white text-center">
              <h2 className="text-2xl font-bold mb-4">🚨 URGENCE PLOMBERIE {article.city.toUpperCase()}</h2>
              <p className="text-lg mb-6">Intervention rapide sous 30 minutes</p>
              <div className="space-y-4">
                <SmartCTA 
                  citySlug={article.citySlug} 
                  targetCity={article.city} 
                  language="fr"
                />
                <div className="text-sm opacity-75">
                  Disponible 24/7 • Artisans locaux certifiés • Devis gratuit
                </div>
              </div>
            </div>

            {/* Local Services */}
            <div className="mt-12 grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-3xl mb-3">⚡</div>
                <h3 className="font-semibold text-gray-900 mb-2">Intervention Rapide</h3>
                <p className="text-gray-600 text-sm">Moins de 30 minutes à {article.city}</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-3xl mb-3">📱</div>
                <h3 className="font-semibold text-gray-900 mb-2">WhatsApp Prioritaire</h3>
                <p className="text-gray-600 text-sm">Réponse immédiate par message</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-3xl mb-3">🔧</div>
                <h3 className="font-semibold text-gray-900 mb-2">Artisans Locaux</h3>
                <p className="text-gray-600 text-sm">Connaissent parfaitement {article.city}</p>
              </div>
            </div>

            {/* Back to Blog */}
            <div className="mt-12 text-center">
              <Link 
                href="/"
                className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Retour à l'accueil
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
