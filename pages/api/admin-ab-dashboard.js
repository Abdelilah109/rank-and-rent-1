import { getAllActiveTests, getTestResults, initializeABTest } from '../../lib/ab-testing';

export default async function handler(req, res) {
  // Check if user is authenticated
  const authHeader = req.headers.authorization;
  const adminPassword = req.headers['x-admin-password'];
  
  const expectedPassword = 'plomberie2026';
  
  if (adminPassword !== expectedPassword) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { testId } = req.query;

    // Initialize some demo tests if none exist
    if (getAllActiveTests().length === 0) {
      await initializeABTest('casablanca', 'Casablanca');
      await initializeABTest('rabat', 'Rabat');
      await initializeABTest('marrakech', 'Marrakech');
      await initializeABTest('fes', 'Fès');
      await initializeABTest('tanger', 'Tanger');
    }

    if (testId) {
      // Get specific test results
      const results = getTestResults(testId);
      if (!results) {
        return res.status(404).json({ error: 'Test not found' });
      }
      res.status(200).json(results);
    } else {
      // Get all active tests
      const tests = getAllActiveTests();
      res.status(200).json({ tests });
    }

  } catch (error) {
    console.error('A/B test dashboard error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
