import { Client } from "@notionhq/client";

export default async function handler(req, res) {
  try {
    // Test Notion connection
    const notion = new Client({ auth: process.env.NOTION_API_KEY });
    const databaseId = process.env.NOTION_DATABASE_ID || '17441841-e7d9-49f4-9db8-f8d7ef56aaa2';

    console.log('Testing Notion API...');
    console.log('API Key exists:', !!process.env.NOTION_API_KEY);
    console.log('Database ID exists:', !!process.env.NOTION_DATABASE_ID);

    if (!process.env.NOTION_API_KEY) {
      return res.status(400).json({ 
        error: 'Notion API key missing',
        apiKey: !!process.env.NOTION_API_KEY,
        databaseId: !!process.env.NOTION_DATABASE_ID
      });
    }

    // Test database access
    const response = await notion.databases.query({
      database_id: databaseId,
      page_size: 5
    });

    const pages = response.results.map(page => ({
      id: page.id,
      properties: page.properties
    }));

    return res.status(200).json({
      success: true,
      message: 'Notion API working',
      databaseId: databaseId,
      pagesFound: response.results.length,
      pages: pages
    });

  } catch (error) {
    console.error('Notion API Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message,
      code: error.code
    });
  }
}
