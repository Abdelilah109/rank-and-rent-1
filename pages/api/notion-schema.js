import { Client } from "@notionhq/client";

export default async function handler(req, res) {
  try {
    const notion = new Client({ auth: process.env.NOTION_API_KEY });
    const databaseId = '17441841-e7d9-49f4-9db8-f8d7ef56aaa2';

    // Get database schema
    const database = await notion.databases.retrieve({ database_id: databaseId });

    return res.status(200).json({
      success: true,
      databaseId: databaseId,
      title: database.title?.[0]?.plain_text || 'Untitled',
      properties: database.properties,
      created_time: database.created_time,
      last_edited_time: database.last_edited_time
    });

  } catch (error) {
    console.error('Schema Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
}
