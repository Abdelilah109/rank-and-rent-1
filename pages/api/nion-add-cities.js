import { Client } from "@notionhq/client";

export default async function handler(req, res) {
  try {
    const notion = new Client({ auth: process.env.NOTION_API_KEY });
    const databaseId = '17441841-e7d9-49f4-9db8-f8d7ef56aaa2';

    // Essential Moroccan cities first
    const essentialCities = [
      "Plomberie Casablanca",
      "Plomberie Rabat", 
      "Plomberie Marrakech",
      "Plomberie Fès",
      "Plomberie Tanger",
      "Plomberie Agadir",
      "Plomberie Meknès",
      "Plomberie Oujda",
      "Plomberie Kenitra",
      "Plomberie Tétouan",
      "Plomberie Safi",
      "Plomberie Mohammedia",
      "Plomberie El Jadida",
      "Plomberie Khouribga",
      "Plomberie Berrchid",
      "Plomberie Settat",
      "Plomberie Salé",
      "Plomberie Témara",
      "Plomberie Skhirat",
      "Plomberie Anfa",
      "Plomberie Maarif",
      "Plomberie Ain Sebaa",
      "Plomberie Hay Hassani",
      "Plomberie Sidi Moumen",
      "Plomberie Ben M'sick",
      "Plomberie Moulay Youssef",
      "Plomberie Lissasfa",
      "Plomberie Gueliz",
      "Plomberie Hivernage",
      "Plomberie Semlalia",
      "Plomberie Marrakech Medina",
      "Plomberie Jorf Lasfar"
    ];

    const createdPages = [];
    
    for (const cityName of essentialCities) {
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
              status: { name: "Active" }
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
          status: "Active"
        });
        
        console.log(`✅ Created: ${cityName}`);
        
        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 200));
        
      } catch (error) {
        console.error(`❌ Error creating ${cityName}:`, error.message);
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Essential Moroccan cities added',
      createdCount: createdPages.length,
      cities: createdPages
    });

  } catch (error) {
    console.error('Add Cities Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
}
