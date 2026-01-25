const { Client } = require("@notionhq/client");

const notion = new Client({ auth: process.env.NOTION_API_KEY });

const databaseId = "08643f42ce49448da0e7e43f6d84f4ca";

async function testNotionConnection() {
  try {
    const response = await notion.databases.query({
      database_id: databaseId,
      page_size: 5,
    });

    console.log("✅ Connected to Notion. Sample results:");
    response.results.forEach((page, index) => {
      console.log(`\n#${index + 1} Page ID: ${page.id}`);
      const props = page.properties || {};
      console.log("Properties:");
      Object.keys(props).forEach((key) => {
        const type = props[key].type;
        console.log(`- ${key} (${type})`);
      });
    });
  } catch (error) {
    console.error("❌ Notion connection failed:", error.message);
    if (error.body) {
      console.error("Details:", error.body);
    }
  }
}

testNotionConnection();
