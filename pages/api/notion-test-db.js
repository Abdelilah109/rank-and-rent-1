import { Client } from "@notionhq/client";

export default async function handler(req, res) {
  try {
    // Test specific database
    const notion = new Client({ auth: process.env.NOTION_API_KEY });
    const databaseId = '17441841-e7d9-49f4-9db8-f8d7ef56aaa2'; // Casablanca Leads

    console.log('Testing Casablanca Leads database...');

    // Test database access
    const response = await notion.databases.query({
      database_id: databaseId,
      page_size: 5
    });

    const pages = response.results.map(page => ({
      id: page.id,
      properties: page.properties,
      created_time: page.created_time
    }));

    return res.status(200).json({
      success: true,
      message: 'Casablanca Leads database working',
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
