import { useState, useEffect } from 'react';
import { getVariantForUser, trackWhatsAppClick, generateUserId } from '../lib/ab-testing';

export default function SmartCTA({ citySlug, targetCity, language = 'fr' }) {
  const [variant, setVariant] = useState(null);
  const [userId] = useState(() => generateUserId());

  const ctaVariants = {
    french: [
      { text: "WhatsApp Urgence", urgency: "high" },
      { text: "Discuter sur WhatsApp", urgency: "medium" },
      { text: "Contacter via WhatsApp", urgency: "medium" },
      { text: "WhatsApp Maintenant", urgency: "high" },
      { text: "Dépannage WhatsApp", urgency: "high" },
      { text: "WhatsApp Gratuit", urgency: "low" },
      { text: "WhatsApp Express", urgency: "high" },
      { text: "WhatsApp 24/7", urgency: "medium" }
    ],
    arabic: [
      { text: "واتساب طارئ", urgency: "high" },
      { text: "تواصل عبر واتساب", urgency: "medium" },
      { text: "واتساب الآن", urgency: "high" },
      { text: "مساعدة واتساب", urgency: "medium" },
      { text: "واتساب مجاني", urgency: "low" },
      { text: "واتساب سريع", urgency: "high" },
      { text: "واتساب 24/7", urgency: "medium" },
      { text: "خدمة واتساب", urgency: "medium" }
    ]
  };

  useEffect(() => {
    // Initialize CTA A/B test
    const testId = `${citySlug}-cta`;
    const assignedVariant = getVariantForUser(testId, userId, language);
    if (assignedVariant) {
      const ctaData = ctaVariants[language === 'ar' ? 'arabic' : 'french'][assignedVariant.index];
      setVariant({ ...assignedVariant, ...ctaData });
    }
  }, [citySlug, userId, language]);

  const getButtonStyle = (urgency) => {
    switch (urgency) {
      case 'high':
        return 'bg-red-600 hover:bg-red-700 text-white shadow-lg transform hover:scale-105';
      case 'medium':
        return 'bg-green-500 hover:bg-green-600 text-white shadow-md';
      case 'low':
        return 'bg-blue-500 hover:bg-blue-600 text-white shadow';
      default:
        return 'bg-green-500 hover:bg-green-600 text-white shadow-md';
    }
  };

  if (!variant) {
    // Fallback CTA
    return (
      <a
        href={`https://wa.me/212707458573?text=Bonjour%2C%20je%20vous%20contacte%20depuis%20le%20site%20pour%20un%20devis.`}
        className="inline-flex items-center justify-center px-8 py-4 bg-green-500 text-white rounded-full font-semibold hover:bg-green-600 transition-all duration-200 shadow-lg"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
        </svg>
        WhatsApp
      </a>
    );
  }

  return (
    <>
      {/* Hidden tracking */}
      <div 
        data-testid="cta-ab-test-impression" 
        data-test-id={variant.testId}
        data-variant-index={variant.index}
        data-user-id={userId}
        style={{ display: 'none' }}
      />
      
      <a
        href={`https://wa.me/212707458573?text=${language === 'ar' ? 'السلام عليكم، أريد استفسار بخصوص خدماتكم' : 'Bonjour%2C%20je%20vous%20contacte%20depuis%20le%20site%20pour%20un%20devis.'}`}
        className={`inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold transition-all duration-200 ${getButtonStyle(variant.urgency)}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick(variant.testId, variant.index, userId)}
      >
        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
        </svg>
        {variant.text}
      </a>
    </>
  );
}
