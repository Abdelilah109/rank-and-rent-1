import { Client } from "@notionhq/client";

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const databaseId = process.env.NOTION_DATABASE_ID || '17441841-e7d9-49f4-9db8-f8d7ef56aaa2';

// A/B Testing Variants Database
const headlineVariants = {
  french: [
    "Plomberie d'Urgence {city} | Intervention 24/7",
    "Dépannage Plomberie {city} | Artisans Locaux",
    "Urgence Plomberie {city} | Devis Gratuit",
    "Plombier {city} | Service Rapide & Fiable",
    "Dépannage 24/7 {city} | Experts Plomberie",
    "Plomberie Express {city} | Intervention Immédiate",
    "Service Plomberie {city} | Qualité Garantie",
    "Urgence {city} | Plombiers Disponibles"
  ],
  arabic: [
    "سباكة طارئة {city} | خدمة 24/7",
    "إصلاح سباكة {city} | حرفيين محليين",
    "طوارئ السباكة {city} | سعر مجاني",
    "سباك {city} | خدمة سريعة وموثوقة",
    "إصلاح 24/7 {city} | خبراء السباكة",
    "سباكة سريعة {city} | تدخل فوري",
    "خدمة سباكة {city} | جودة مضمونة",
    "طوارئ {city} | سباكين متاحون"
  ]
};

// Click Tracking Storage (in production, use Redis/Database)
const clickTracker = new Map();

// Initialize A/B Test for a city
export async function initializeABTest(citySlug, targetCity) {
  const testId = `${citySlug}-${Date.now()}`;
  
  // Create test configuration
  const testConfig = {
    testId,
    citySlug,
    targetCity,
    variants: {
      french: headlineVariants.french.map(h => h.replace('{city}', targetCity)),
      arabic: headlineVariants.arabic.map(h => h.replace('{city}', targetCity))
    },
    startTime: Date.now(),
    clicks: {},
    impressions: {},
    winner: null
  };

  // Store test configuration
  clickTracker.set(testId, testConfig);

  return testConfig;
}

// Get variant for user (consistent assignment)
export function getVariantForUser(testId, userId, language = 'fr') {
  const test = clickTracker.get(testId);
  if (!test) return null;

  const variants = test.variants[language === 'ar' ? 'arabic' : 'french'];
  const userHash = hashString(`${userId}-${testId}`);
  const variantIndex = userHash % variants.length;
  
  // Track impression
  if (!test.impressions[variantIndex]) {
    test.impressions[variantIndex] = 0;
  }
  test.impressions[variantIndex]++;

  return {
    index: variantIndex,
    text: variants[variantIndex],
    testId,
    language
  };
}

// Track WhatsApp click
export async function trackWhatsAppClick(testId, variantIndex, userId) {
  const test = clickTracker.get(testId);
  if (!test) return false;

  // Track click
  if (!test.clicks[variantIndex]) {
    test.clicks[variantIndex] = 0;
  }
  test.clicks[variantIndex]++;

  // Check if we have enough data to determine winner (minimum 50 impressions per variant)
  const totalImpressions = Object.values(test.impressions).reduce((a, b) => a + b, 0);
  if (totalImpressions >= 400) { // 50 impressions * 8 variants
    await determineWinner(testId);
  }

  return true;
}

// Statistical significance test (Chi-square)
function calculateSignificance(test) {
  const variants = Object.keys(test.clicks);
  const totalClicks = variants.reduce((sum, i) => sum + (test.clicks[i] || 0), 0);
  const totalImpressions = variants.reduce((sum, i) => sum + (test.impressions[i] || 0), 0);
  
  if (totalClicks < 10 || totalImpressions < 100) return null;

  // Calculate expected clicks and chi-square
  let chiSquare = 0;
  const expectedClickRate = totalClicks / totalImpressions;

  for (const variant of variants) {
    const observed = test.clicks[variant] || 0;
    const expected = (test.impressions[variant] || 0) * expectedClickRate;
    if (expected > 0) {
      chiSquare += Math.pow(observed - expected, 2) / expected;
    }
  }

  // Degrees of freedom = variants - 1
  const df = variants.length - 1;
  
  // Simple significance check (p < 0.05 for df=7, chi-square > 14.07)
  return chiSquare > 14.07 ? chiSquare : null;
}

// Determine winning variant
async function determineWinner(testId) {
  const test = clickTracker.get(testId);
  if (!test) return null;

  const significance = calculateSignificance(test);
  if (!significance) return null;

  // Find best performing variant
  let bestVariant = null;
  let bestCTR = 0;

  for (const [index, clicks] of Object.entries(test.clicks)) {
    const impressions = test.impressions[index] || 0;
    const ctr = impressions > 0 ? clicks / impressions : 0;
    
    if (ctr > bestCTR) {
      bestCTR = ctr;
      bestVariant = {
        index: parseInt(index),
        clicks,
        impressions,
        ctr,
        text: test.variants.french[index] || test.variants.arabic[index]
      };
    }
  }

  if (bestVariant && bestCTR > 0.02) { // Minimum 2% CTR
    test.winner = bestVariant;
    await updateNotionWithWinner(test);
    return bestVariant;
  }

  return null;
}

// Update Notion database with winning headline
async function updateNotionWithWinner(test) {
  try {
    // Find the project page
    const response = await notion.databases.query({
      database_id: databaseId,
      filter: {
        property: "citySlug",
        rich_text: {
          equals: test.citySlug
        }
      }
    });

    if (response.results.length === 0) return;

    const pageId = response.results[0].id;
    const winner = test.winner;

    // Update the page with winning headline and A/B test results
    await notion.pages.update({
      page_id: pageId,
      properties: {
        "Winning Headline": {
          title: [
            {
              text: {
                content: winner.text
              }
            }
          ]
        },
        "A/B Test CTR": {
          number: Math.round(winner.ctr * 10000) / 100 // Convert to percentage with 2 decimals
        },
        "A/B Test Status": {
          select: {
            name: "Winner Found"
          }
        },
        "Last A/B Test": {
          date: {
            start: new Date(test.startTime).toISOString().split('T')[0]
          }
        }
      }
    });

    console.log(`✅ Updated Notion with winning headline for ${test.citySlug}: ${winner.text} (${Math.round(winner.ctr * 100)}% CTR)`);
    
  } catch (error) {
    console.error('❌ Error updating Notion with A/B test results:', error);
  }
}

// Simple hash function for consistent user assignment
function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash);
}

// Get current test results
export function getTestResults(testId) {
  const test = clickTracker.get(testId);
  if (!test) return null;

  const results = [];
  const allVariants = [...test.variants.french, ...test.variants.arabic];
  
  for (let i = 0; i < allVariants.length; i++) {
    const clicks = test.clicks[i] || 0;
    const impressions = test.impressions[i] || 0;
    const ctr = impressions > 0 ? clicks / impressions : 0;
    
    results.push({
      index: i,
      text: allVariants[i],
      clicks,
      impressions,
      ctr: Math.round(ctr * 10000) / 100,
      isWinner: test.winner?.index === i
    });
  }

  return {
    testId,
    citySlug: test.citySlug,
    targetCity: test.targetCity,
    startTime: test.startTime,
    winner: test.winner,
    results,
    totalClicks: Object.values(test.clicks).reduce((a, b) => a + b, 0),
    totalImpressions: Object.values(test.impressions).reduce((a, b) => a + b, 0)
  };
}

// Generate user ID (in production, use more sophisticated tracking)
export function generateUserId() {
  return 'user_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
}

// Get all active tests
export function getAllActiveTests() {
  return Array.from(clickTracker.entries()).map(([testId, test]) => ({
    testId,
    citySlug: test.citySlug,
    targetCity: test.targetCity,
    startTime: test.startTime,
    hasWinner: !!test.winner,
    totalImpressions: Object.values(test.impressions).reduce((a, b) => a + b, 0)
  }));
}
