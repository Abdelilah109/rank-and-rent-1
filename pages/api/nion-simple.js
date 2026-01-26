import { Client } from "@notionhq/client";

export default async function handler(req, res) {
  try {
    const notion = new Client({ auth: process.env.NOTION_API_KEY });
    const databaseId = '17441841-e7d9-49f4-9db8-f8d7ef56aaa2';

    // Just add one city to test
    const page = await notion.pages.create({
      parent: { database_id: databaseId },
      properties: {
        "Name": {
          title: [{ text: { content: "Plomberie Casablanca" } }]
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
      message: 'City added successfully',
      city: {
        id: page.id,
        name: "Plomberie Casablanca",
        phone: "+212707458573",
        status: "Active"
      }
    });

  } catch (error) {
    console.error('Simple Add Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
}
