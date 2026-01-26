import { Client } from "@notionhq/client";

export default async function handler(req, res) {
  try {
    // Test Notion connection and list databases
    const notion = new Client({ auth: process.env.NOTION_API_KEY });

    console.log('Testing Notion API and listing databases...');
    console.log('API Key exists:', !!process.env.NOTION_API_KEY);

    if (!process.env.NOTION_API_KEY) {
      return res.status(400).json({ 
        error: 'Notion API key missing',
        apiKey: !!process.env.NOTION_API_KEY
      });
    }

    // Try to search for databases
    const searchResponse = await notion.search({
      filter: {
        property: "object",
        value: "database"
      },
      page_size: 10
    });

    const databases = searchResponse.results.map(db => ({
      id: db.id,
      title: db.title?.[0]?.plain_text || 'Untitled',
      url: db.url,
      created_time: db.created_time,
      last_edited_time: db.last_edited_time
    }));

    return res.status(200).json({
      success: true,
      message: 'Notion API working',
      databasesFound: databases.length,
      databases: databases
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
