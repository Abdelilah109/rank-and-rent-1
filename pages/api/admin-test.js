export default async function handler(req, res) {
  // Test API endpoint for debugging
  try {
    const adminPassword = req.headers['x-admin-password'];
    
    if (adminPassword !== 'plomberie2026') {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    return res.status(200).json({
      success: true,
      message: 'Admin API working correctly',
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'development',
      notionApiKey: !!process.env.NOTION_API_KEY,
      notionDatabaseId: !!process.env.NOTION_DATABASE_ID
    });

  } catch (error) {
    console.error('Admin Test Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
}
