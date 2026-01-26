import { useState, useEffect } from 'react';
import { getVariantForUser, trackWhatsAppClick, generateUserId } from '../lib/ab-testing';

export default function ABTestedHeadline({ citySlug, targetCity, language = 'fr' }) {
  const [variant, setVariant] = useState(null);
  const [userId] = useState(() => generateUserId());

  useEffect(() => {
    // Initialize A/B test if not exists
    const testId = `${citySlug}-main`;
    const assignedVariant = getVariantForUser(testId, userId, language);
    setVariant(assignedVariant);
  }, [citySlug, userId, language]);

  if (!variant) {
    // Fallback headline
    return <h1 className="text-4xl lg:text-6xl font-bold">Plomberie d'Urgence {targetCity}</h1>;
  }

  const handleWhatsAppClick = () => {
    // Track the click for A/B testing
    trackWhatsAppClick(variant.testId, variant.index, userId);
  };

  return (
    <>
      {/* Hidden tracking for analytics */}
      <div 
        data-testid="ab-test-impression" 
        data-test-id={variant.testId}
        data-variant-index={variant.index}
        data-user-id={userId}
        style={{ display: 'none' }}
      />
      
      <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
        {variant.text}
      </h1>
      
      {/* WhatsApp click tracking */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            document.addEventListener('DOMContentLoaded', function() {
              const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
              whatsappLinks.forEach(link => {
                link.addEventListener('click', function() {
                  // Track click via fetch to our API
                  fetch('/api/track-click', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                      testId: '${variant.testId}',
                      variantIndex: ${variant.index},
                      userId: '${userId}',
                      citySlug: '${citySlug}'
                    })
                  }).catch(err => console.log('Tracking error:', err));
                });
              });
            });
          `
        }}
      />
    </>
  );
}
