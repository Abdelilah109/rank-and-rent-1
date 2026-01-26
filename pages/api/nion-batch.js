import { Client } from "@notionhq/client";

export default async function handler(req, res) {
  try {
    const notion = new Client({ auth: process.env.NOTION_API_KEY });
    const databaseId = '17441841-e7d9-49f4-9db8-f8d7ef56aaa2';

    // Major Moroccan cities
    const cities = [
      "Plomberie Rabat",
      "Plomberie Marrakech", 
      "Plomberie Fès",
      "Plomberie Tanger",
      "Plomberie Agadir",
      "Plomberie Meknès",
      "Plomberie Oujda",
      "Plomberie Kenitra",
      "Plomberie Tétouan",
      "Plomberie Safi"
    ];

    const createdPages = [];
    
    for (const cityName of cities) {
      try {
        const page = await notion.pages.create({
          parent: { database_id: databaseId },
          properties: {
            "Name": {
              title: [{ text: { content: cityName } }]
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
        
        createdPages.push({
          id: page.id,
          name: cityName,
          phone: "+212707458573",
          status: "New"
        });
        
        // Small delay
        await new Promise(resolve => setTimeout(resolve, 100));
        
      } catch (error) {
        console.error(`Error creating ${cityName}:`, error.message);
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Major cities added successfully',
      createdCount: createdPages.length,
      cities: createdPages
    });

  } catch (error) {
    console.error('Batch Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
}
