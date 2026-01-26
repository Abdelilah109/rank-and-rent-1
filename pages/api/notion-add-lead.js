import { Client } from "@notionhq/client";

export default async function handler(req, res) {
  try {
    const notion = new Client({ auth: process.env.NOTION_API_KEY });
    const databaseId = '17441841-e7d9-49f4-9db8-f8d7ef56aaa2';

    // Create a test lead
    const page = await notion.pages.create({
      parent: { database_id: databaseId },
      properties: {
        "Name": {
          title: [{ text: { content: "Test Lead - Plomberie Casablanca" } }]
        },
        "Phone Number": {
          phone_number: "+212707458573"
        },
        "Status": {
          status: { name: "New" }
        },
        "Date": {
          date: { start: new Date().toISOString().split('T')[0] }
        }
      }
    });

    return res.status(200).json({
      success: true,
      message: 'Test lead created successfully',
      lead: {
        id: page.id,
        name: page.properties.Name?.title?.[0]?.text?.content || 'Unknown',
        phone: page.properties["Phone Number"]?.phone_number || 'Unknown',
        status: page.properties.Status?.status?.name || 'Unknown',
        date: page.properties.Date?.date?.start || 'Unknown'
      }
    });

  } catch (error) {
    console.error('Add Lead Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
}
