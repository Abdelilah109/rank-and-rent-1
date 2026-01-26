import { Client } from "@notionhq/client";

export default async function handler(req, res) {
  try {
    const notion = new Client({ auth: process.env.NOTION_API_KEY });
    const databaseId = '17441841-e7d9-49f4-9db8-f8d7ef56aaa2';

    // Create sample projects in the Notion database
    const sampleProjects = [
      {
        parent: { database_id: databaseId },
        properties: {
          "Project Name": {
            title: [{ text: "Plomberie d'Urgence Casablanca" }]
          },
          "Target City": {
            rich_text: [{ text: "Casablanca" }]
          },
          "Status": {
            select: { name: "Active" }
          }
        }
      },
      {
        parent: { database_id: databaseId },
        properties: {
          "Project Name": {
            title: [{ text: "Dépannage Plomberie Rabat" }]
          },
          "Target City": {
            rich_text: [{ text: "Rabat" }]
          },
          "Status": {
            select: { name: "Active" }
          }
        }
      },
      {
        parent: { database_id: databaseId },
        properties: {
          "Project Name": {
            title: [{ text: "Urgence Plomberie Marrakech" }]
          },
          "Target City": {
            rich_text: [{ text: "Marrakech" }]
          },
          "Status": {
            select: { name: "Active" }
          }
        }
      },
      {
        parent: { database_id: databaseId },
        properties: {
          "Project Name": {
            title: [{ text: "Service Plomberie Fès" }]
          },
          "Target City": {
            rich_text: [{ text: "Fès" }]
          },
          "Status": {
            select: { name: "Active" }
          }
        }
      },
      {
        parent: { database_id: databaseId },
        properties: {
          "Project Name": {
            title: [{ text: "Plombier d'Urgence Tanger" }]
          },
          "Target City": {
            rich_text: [{ text: "Tanger" }]
          },
          "Status": {
            select: { name: "Active" }
          }
        }
      }
    ];

    // Add sample projects to Notion
    const createdPages = [];
    for (const project of sampleProjects) {
      try {
        const page = await notion.pages.create(project);
        createdPages.push({
          id: page.id,
          title: project.properties["Project Name"].title[0].text,
          city: project.properties["Target City"].rich_text[0].text
        });
      } catch (error) {
        console.error('Error creating page:', error);
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Sample projects created in Notion database',
      createdCount: createdPages.length,
      projects: createdPages
    });

  } catch (error) {
    console.error('Setup Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
}
