import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="fr" dir="ltr">
      <Head>
        <script src="https://cdn.tailwindcss.com"></script>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Cairo:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0ea5e9" />
        <meta name="color-scheme" content="light" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="msapplication-TileColor" content="#0ea5e9" />
        <meta name="generator" content="Next.js" />
        
        {/* 2026 Web Standards */}
        <meta name="view-transition" content="same-origin" />
        <link rel="modulepreload" href="/_next/static/chunks/main.js" />
        <link rel="modulepreload" href="/_next/static/chunks/webpack.js" />
        <link rel="dns-prefetch" href="//wa.me" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        
        {/* AI & ML Features */}
        <meta name="ai-content" content="plumbing-service-assistant" />
        <meta name="ml-capability" content="natural-language-processing" />
        
        {/* Web3 & Decentralized */}
        <meta name="web3-capable" content="true" />
        <meta name="decentralized" content="false" />
        
        {/* Performance & Privacy */}
        <meta httpEquiv="Permissions-Policy" content="interest-cohort=()" />
        <meta httpEquiv="Permissions-Policy" content="browsing-topics=()" />
        
        {/* PWA Features */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Plomberie Casablanca" />
        
        {/* Advanced SEO */}
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="google-site-verification" content="your-google-verification-code" />
        <meta name="yandex-verification" content="your-yandex-verification-code" />
        
        {/* Schema.org Advanced */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": ["https://schema.org", "https://web3.schema.org"],
              "@type": ["LocalBusiness", "Web3Service"],
              name: "Plomberie d'Urgence Casablanca",
              description: "Service de plomberie d'urgence avec IA pour diagnostics rapides",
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
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Services de plomberie intelligents",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Diagnostic par IA",
                      description: "Analyse intelligente des problèmes de plomberie"
                    }
                  }
                ]
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+212707458573",
                contactType: "emergency",
                availableLanguage: ["fr", "ar"],
                areaServed: "Casablanca"
              },
              knowsLanguage: ["fr", "ar"],
              makesOffer: {
                "@type": "Offer",
                priceSpecification: {
                  "@type": "PriceSpecification",
                    priceCurrency": "MAD",
                    price: "0",
                    priceComponent: [
                      {
                        "@type": "UnitPriceSpecification",
                            name: "Consultation",
                            price: "0",
                            priceCurrency: "MAD"
                      }
                    ]
                }
              }
            })
          }}
        />
        
        {/* Critical CSS Inline */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              * { box-sizing: border-box; }
              :root { --sky: 0 84% 60%; --emerald: 160 84% 39%; }
              body { margin: 0; font-family: 'Inter', system-ui, sans-serif; }
              .gradient-bg { background: linear-gradient(135deg, hsl(var(--sky)), hsl(var(--emerald))); }
              .card-shadow { box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1); }
              .transition-all { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
            `
          }}
        />
      </Head>
      <body className="bg-gradient-to-br from-sky-50 via-white to-emerald-50 text-slate-900 min-h-screen antialiased">
        <Main />
        <NextScript />
        
        {/* 2026 Features: Service Worker Registration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                  navigator.serviceWorker.register('/sw.js')
                    .then(registration => console.log('SW registered'))
                    .catch(err => console.log('SW registration failed'));
                });
              }
            `
          }}
        />
        
        {/* AI Assistant Integration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.aiAssistant = {
                enabled: true,
                language: 'fr',
                capabilities: ['nlp', 'image-recognition', 'diagnostic'],
                init: function() {
                  console.log('AI Assistant initialized');
                }
              };
              document.addEventListener('DOMContentLoaded', () => {
                window.aiAssistant.init();
              });
            `
          }}
        />
      </body>
    </Html>
  );
}
