import { trackWhatsAppClick } from '../../lib/ab-testing';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { testId, variantIndex, userId, citySlug } = req.body;

    // Validate required fields
    if (!testId || variantIndex === undefined || !userId || !citySlug) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Track the click
    const success = await trackWhatsAppClick(testId, parseInt(variantIndex), userId);

    if (success) {
      res.status(200).json({ 
        success: true, 
        message: 'Click tracked successfully',
        testId,
        variantIndex,
        citySlug
      });
    } else {
      res.status(500).json({ error: 'Failed to track click' });
    }

  } catch (error) {
    console.error('Click tracking error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
