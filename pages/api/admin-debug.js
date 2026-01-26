export default async function handler(req, res) {
  try {
    console.log('Admin Debug API called');
    console.log('Headers:', req.headers);
    console.log('Method:', req.method);
    
    const adminPassword = req.headers['x-admin-password'];
    console.log('Admin password received:', adminPassword ? 'YES' : 'NO');
    
    if (adminPassword !== 'plomberie2026') {
      console.log('Password mismatch');
      return res.status(401).json({ 
        error: 'Unauthorized',
        received: adminPassword ? 'YES' : 'NO',
        expected: 'plomberie2026'
      });
    }

    // Test Notion connection
    const { Client } = require("@notionhq/client");
    const notion = new Client({ auth: process.env.NOTION_API_KEY });
    const databaseId = process.env.NOTION_DATABASE_ID || '17441841-e7d9-49f4-9db8-f8d7ef56aaa2';
    
    console.log('Testing Notion connection...');
    const response = await notion.databases.query({
      database_id: databaseId,
      page_size: 5
    });
    
    console.log('Notion connection successful');
    
    return res.status(200).json({
      success: true,
      message: 'Admin authentication and Notion working',
      notionPages: response.results.length,
      environment: process.env.NODE_ENV,
      timestamp: new Date().toISOString(),
      headers: {
        'x-admin-password': adminPassword ? 'RECEIVED' : 'MISSING'
      }
    });

  } catch (error) {
    console.error('Admin Debug Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message,
      stack: error.stack
    });
  }
}
