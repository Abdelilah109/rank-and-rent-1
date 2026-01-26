import { getAllActiveTests, getTestResults, initializeABTest } from '../../lib/ab-testing';

export default async function handler(req, res) {
  // Check if user is authenticated
  const adminPassword = req.headers['x-admin-password'];
  
  const expectedPassword = 'plomberie2026';
  
  if (adminPassword !== expectedPassword) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { timeframe = '24h', citySlug } = req.query;
    
    // Initialize tests for real cities from Notion data
    if (getAllActiveTests().length === 0) {
      // Get real cities from Notion
      const { fetchProjects } = await import('../../lib/notion');
      const projects = await fetchProjects();
      
      // Initialize A/B tests for cities that have data
      const uniqueCities = [...new Set(projects.map(p => p.citySlug))];
      for (const citySlug of uniqueCities) {
        if (citySlug && citySlug !== 'test-lead-plomberie-casablanca') {
          const project = projects.find(p => p.citySlug === citySlug);
          await initializeABTest(citySlug, project.targetCity || citySlug);
        }
      }
    }
    
    // Get all active tests
    const allTests = getAllActiveTests();
    
    // Filter by city if specified
    const filteredTests = citySlug 
      ? allTests.filter(test => test.citySlug === citySlug)
      : allTests;

    // Calculate analytics
    const analytics = {
      summary: {
        totalTests: filteredTests.length,
        activeCities: new Set(filteredTests.map(t => t.citySlug)).size,
        totalImpressions: filteredTests.reduce((sum, t) => sum + t.totalImpressions, 0),
        totalClicks: filteredTests.reduce((sum, t) => sum + (t.totalClicks || 0), 0),
        averageCTR: filteredTests.length > 0 
          ? Math.round((filteredTests.reduce((sum, t) => sum + (t.totalClicks || 0), 0) / 
              filteredTests.reduce((sum, t) => sum + t.totalImpressions, 0)) * 10000) / 100
          : 0,
        winnersFound: filteredTests.filter(t => t.hasWinner).length
      },
      
      cities: filteredTests.map(test => {
        const results = getTestResults(test.testId);
        const winner = results?.winner;
        
        return {
          citySlug: test.citySlug,
          targetCity: test.targetCity,
          impressions: test.totalImpressions,
          clicks: test.totalClicks || 0,
          ctr: test.totalImpressions > 0 
            ? Math.round(((test.totalClicks || 0) / test.totalImpressions) * 10000) / 100
            : 0,
          hasWinner: test.hasWinner,
          winner: winner ? {
            headline: winner.text,
            ctr: winner.ctr,
            clicks: winner.clicks,
            impressions: winner.impressions
          } : null,
          status: test.hasWinner ? 'Winner Found' : 'Testing',
          testDuration: Math.floor((Date.now() - test.startTime) / (1000 * 60 * 60)) // hours
        };
      }).sort((a, b) => b.impressions - a.impressions),
      
      topPerformers: {
        bestCTR: filteredTests
          .filter(t => t.totalImpressions >= 50) // minimum data
          .map(test => ({
            citySlug: test.citySlug,
            targetCity: test.targetCity,
            ctr: test.totalImpressions > 0 
              ? Math.round(((test.totalClicks || 0) / test.totalImpressions) * 10000) / 100
              : 0,
            impressions: test.totalImpressions,
            clicks: test.totalClicks || 0
          }))
          .sort((a, b) => b.ctr - a.ctr)
          .slice(0, 5),
        
        mostTraffic: filteredTests
          .sort((a, b) => b.totalImpressions - a.totalImpressions)
          .slice(0, 5)
          .map(test => ({
            citySlug: test.citySlug,
            targetCity: test.targetCity,
            impressions: test.totalImpressions,
            clicks: test.totalClicks || 0,
            ctr: test.totalImpressions > 0 
              ? Math.round(((test.totalClicks || 0) / test.totalImpressions) * 10000) / 100
              : 0
          }))
      },
      
      trends: {
        testingProgress: {
          completed: filteredTests.filter(t => t.hasWinner).length,
          inProgress: filteredTests.filter(t => !t.hasWinner && t.totalImpressions >= 100).length,
          needsData: filteredTests.filter(t => !t.hasWinner && t.totalImpressions < 100).length
        },
        performanceBands: {
          excellent: filteredTests.filter(t => {
            const ctr = t.totalImpressions > 0 ? (t.totalClicks || 0) / t.totalImpressions : 0;
            return ctr >= 0.05; // 5%+
          }).length,
          good: filteredTests.filter(t => {
            const ctr = t.totalImpressions > 0 ? (t.totalClicks || 0) / t.totalImpressions : 0;
            return ctr >= 0.02 && ctr < 0.05; // 2-5%
          }).length,
          needsImprovement: filteredTests.filter(t => {
            const ctr = t.totalImpressions > 0 ? (t.totalClicks || 0) / t.totalImpressions : 0;
            return ctr < 0.02; // <2%
          }).length
        }
      }
    };

    res.status(200).json(analytics);

  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
