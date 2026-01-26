import { Client } from "@notionhq/client";

export default async function handler(req, res) {
  try {
    const notion = new Client({ auth: process.env.NOTION_API_KEY });
    const databaseId = '17441841-e7d9-49f4-9db8-f8d7ef56aaa2';

    // Clear existing data
    const existingPages = await notion.databases.query({
      database_id: databaseId,
      page_size: 100
    });

    // Delete existing pages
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

    // Add ALL Moroccan cities with proper structure
    const allCities = [
      { name: "Plomberie Casablanca", city: "Casablanca", slug: "casablanca" },
      { name: "Plomberie Rabat", city: "Rabat", slug: "rabat" },
      { name: "Plomberie Marrakech", city: "Marrakech", slug: "marrakech" },
      { name: "Plomberie Fès", city: "Fès", slug: "fes" },
      { name: "Plomberie Tanger", city: "Tanger", slug: "tanger" },
      { name: "Plomberie Agadir", city: "Agadir", slug: "agadir" },
      { name: "Plomberie Meknès", city: "Meknès", slug: "meknes" },
      { name: "Plomberie Oujda", city: "Oujda", slug: "oujda" },
      { name: "Plomberie Kenitra", city: "Kénitra", slug: "kenitra" },
      { name: "Plomberie Tétouan", city: "Tétouan", slug: "tetouan" },
      { name: "Plomberie Safi", city: "Safi", slug: "safi" },
      { name: "Plomberie Mohammedia", city: "Mohammedia", slug: "mohammedia" },
      { name: "Plomberie El Jadida", city: "El Jadida", slug: "el-jadida" },
      { name: "Plomberie Khouribga", city: "Khouribga", slug: "khouribga" },
      { name: "Plomberie Berrchid", city: "Berrchid", slug: "berrchid" },
      { name: "Plomberie Settat", city: "Settat", slug: "settat" },
      { name: "Plomberie Beni Mellal", city: "Beni Mellal", slug: "beni-mellal" },
      { name: "Plomberie Khémisset", city: "Khémisset", slug: "khemisset" },
      { name: "Plomberie Berrechid", city: "Berrechid", slug: "berrechid" },
      { name: "Plomberie Laâyoune", city: "Laâyoune", slug: "laayoune" },
      { name: "Plomberie Nador", city: "Nador", slug: "nador" },
      { name: "Plomberie Taza", city: "Taza", slug: "taza" },
      { name: "Plomberie Al Hoceima", city: "Al Hoceima", slug: "al-hoceima" },
      { name: "Plomberie Taourirt", city: "Taourirt", slug: "taourirt" },
      { name: "Plomberie Guelmim", city: "Guelmim", slug: "guelmim" },
      { name: "Plomberie Ksar el-Kebir", city: "Ksar el-Kebir", slug: "ksar-el-kebir" },
      { name: "Plomberie Témara", city: "Témara", slug: "temara" },
      { name: "Plomberie Salé", city: "Salé", slug: "sale" },
      { name: "Plomberie Skhirat", city: "Skhirat", slug: "skhirat" },
      { name: "Plomberie Aïn Harrouda", city: "Aïn Harrouda", slug: "ain-harrouda" },
      { name: "Plomberie Sidi Slimane", city: "Sidi Slimane", slug: "sidi-slimane" },
      { name: "Plomberie Sidi Bernoussi", city: "Sidi Bernoussi", slug: "sidi-bernoussi" },
      { name: "Plomberie Hay Hassani", city: "Hay Hassani", slug: "hay-hassani" },
      { name: "Plomberie Anfa", city: "Anfa", slug: "anfa" },
      { name: "Plomberie Maarif", city: "Maârif", slug: "maarif" },
      { name: "Plomberie Ain Sebaa", city: "Ain Sebaa", slug: "ain-sebaa" },
      { name: "Plomberie Sidi Moumen", city: "Sidi Moumen", slug: "sidi-moumen" },
      { name: "Plomberie Ben M'sick", city: "Ben M'sick", slug: "ben-msick" },
      { name: "Plomberie Moulay Youssef", city: "Moulay Youssef", slug: "moulay-youssef" },
      { name: "Plomberie Lissasfa", city: "Lissasfa", slug: "lissasfa" },
      { name: "Plomberie Derb Sultan", city: "Derb Sultan", slug: "derb-sultan" },
      { name: "Plomberie Roches Noires", city: "Roches Noires", slug: "roches-noires" },
      { name: "Plomberie Bourgogne", city: "Bourgogne", slug: "bourgogne" },
      { name: "Plomberie Gueliz", city: "Gueliz", slug: "gueliz" },
      { name: "Plomberie Hivernage", city: "Hivernage", slug: "hivernage" },
      { name: "Plomberie Semlalia", city: "Semlalia", slug: "semlalia" },
      { name: "Plomberie Marrakech Medina", city: "Marrakech Medina", slug: "marrakech-medina" },
      { name: "Plomberie Guéliz", city: "Guéliz", slug: "gueliz" },
      { name: "Plomberie Jorf Lasfar", city: "Jorf Lasfar", slug: "jorf-lasfar" }
    ];

    // Add all cities to Notion in smaller batches
    const createdPages = [];
    const batchSize = 5; // Process 5 cities at a time
    
    for (let i = 0; i < allCities.length; i += batchSize) {
      const batch = allCities.slice(i, i + batchSize);
      
      for (const cityData of batch) {
        try {
          const page = await notion.pages.create({
            parent: { database_id: databaseId },
            properties: {
              "Name": {
                title: [{ text: { content: cityData.name } }]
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
            name: cityData.name,
            city: cityData.city,
            slug: cityData.slug,
            phone: "+212707458573",
            status: "Active"
          });
          
          // Small delay to avoid rate limiting
          await new Promise(resolve => setTimeout(resolve, 100));
          
        } catch (error) {
          console.error('Error creating page for', cityData.name, error.message);
        }
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Complete Moroccan cities database created',
      deletedCount: existingPages.results.length,
      createdCount: createdPages.length,
      cities: createdPages
    });

  } catch (error) {
    console.error('Full Setup Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
}
