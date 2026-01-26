import { Client } from "@notionhq/client";

export default async function handler(req, res) {
  try {
    const notion = new Client({ auth: process.env.NOTION_API_KEY });
    const databaseId = '17441841-e7d9-49f4-9db8-f8d7ef56aaa2';

    // Clear existing test data
    const existingPages = await notion.databases.query({
      database_id: databaseId,
      page_size: 100
    });

    // Delete existing test pages
    for (const page of existingPages.results) {
      try {
        await notion.pages.update({
          page_id: page.id,
          archived: true
        });
      } catch (error) {
        console.error('Error deleting page:', error);
      }
    }

    // Add real city data
    const realProjects = [
      {
        parent: { database_id: databaseId },
        properties: {
          "Name": {
            title: [{ text: { content: "Plomberie d'Urgence Casablanca" } }]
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
      },
      {
        parent: { database_id: databaseId },
        properties: {
          "Name": {
            title: [{ text: { content: "Dépannage Plomberie Rabat" } }]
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
      },
      {
        parent: { database_id: databaseId },
        properties: {
          "Name": {
            title: [{ text: { content: "Urgence Plomberie Marrakech" } }]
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
      },
      {
        parent: { database_id: databaseId },
        properties: {
          "Name": {
            title: [{ text: { content: "Service Plomberie Fès" } }]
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
      },
      {
        parent: { database_id: databaseId },
        properties: {
          "Name": {
            title: [{ text: { content: "Plombier d'Urgence Tanger" } }]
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
      }
    ];

    // Add real projects to Notion
    const createdPages = [];
    for (const project of realProjects) {
      try {
        const page = await notion.pages.create(project);
        createdPages.push({
          id: page.id,
          name: project.properties.Name.title[0].text.content,
          phone: project.properties["Phone Number"].phone_number,
          status: project.properties.Status.status.name
        });
      } catch (error) {
        console.error('Error creating page:', error);
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Database cleaned and real projects added',
      deletedCount: existingPages.results.length,
      createdCount: createdPages.length,
      projects: createdPages
    });

  } catch (error) {
    console.error('Cleanup Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
}
