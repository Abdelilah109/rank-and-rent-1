import { Client } from "@notionhq/client";

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const databaseId = process.env.NOTION_DATABASE_ID || '17441841-e7d9-49f4-9db8-f8d7ef56aaa2';

function getNotion() {
  const auth = process.env.NOTION_API_KEY;
  if (!auth) {
    throw new Error("Missing NOTION_API_KEY. Add it to your Vercel env vars or .env.local");
  }
  return notion;
  return new Client({ auth });
}

function getPlainText(property) {
  if (!property) return "";

  if (property.type === "title") {
    return (property.title || []).map((t) => t.plain_text).join("");
  }

  if (property.type === "rich_text") {
    return (property.rich_text || []).map((t) => t.plain_text).join("");
  }

  if (property.type === "select") {
    return property.select?.name || "";
  }

  if (property.type === "status") {
    return property.status?.name || "";
  }

  if (property.type === "url") {
    return property.url || "";
  }

  return "";
}

function slugifyCity(value) {
  return (value || "")
    .toString()
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

function getImageUrlFromProps(props) {
  // OneDrive URLs are stored in Notion as plain URLs (recommended).
  // If you use a Notion "Files" property, this will also try to pick the first file URL.
  const candidates = [
    props["Image"],
    props["Images"],
    props["Product Image"],
    props["Product Images"],
    props["OneDrive Image"],
    props["OneDrive URL"]
  ].filter(Boolean);

  for (const prop of candidates) {
    if (prop.type === "url") {
      if (prop.url) return prop.url;
    }

    if (prop.type === "files") {
      const first = (prop.files || [])[0];
      if (!first) continue;
      if (first.type === "external") return first.external?.url || "";
      if (first.type === "file") return first.file?.url || "";
    }
  }

  return "";
}

function extractStructuredData(project) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": project.projectName,
    "description": `Service de plomberie d'urgence à ${project.targetCity}, disponible 24/7. Intervention rapide et devis gratuit.`,
    "areaServed": project.targetCity,
    "serviceType": "Emergency Plumbing",
    "availableLanguage": ["fr", "ar"],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Services de plomberie",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Dépannage d'urgence",
            "description": "Intervention rapide pour fuites, obstructions et pannes de plomberie."
          }
        }
      ]
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+212707458573",
      "contactType": "emergency",
      "availableLanguage": ["fr", "ar"],
      "areaServed": project.targetCity
    }
  };
}

export async function fetchProjects() {
  // Try to fetch from Notion, fallback to demo data
  try {
    const notion = getNotion();
    const response = await notion.databases.query({
      database_id: databaseId,
      page_size: 100
    });

    return response.results.map((page) => {
      const props = page.properties || {};
      const projectName = getPlainText(props["Name"]);
      const targetCity = projectName; // Use the project name as the target city for now
      const status = getPlainText(props["Status"]);
      const phoneNumber = getPlainText(props["Phone Number"]);
      const date = getPlainText(props["Date"]);

      // Extract city name from project name (e.g., "Plomberie Casablanca" -> "Casablanca")
      const extractedCity = projectName.replace(/Plomberie\s+/i, '').trim();
      
      const project = {
        id: page.id,
        projectName: projectName || `Lead ${page.id.slice(-4)}`,
        targetCity: extractedCity || "Casablanca",
        citySlug: slugifyCity(extractedCity || "casablanca"),
        status: status || "New",
        phoneNumber: phoneNumber,
        date: date,
        imageUrl: "",
        structuredData: extractStructuredData({ projectName, targetCity: extractedCity || "Casablanca" })
      };

      return project;
    });
  } catch (error) {
    console.error('Notion API error:', error.message);
    // Only fallback to demo data if Notion credentials are missing
    if (!process.env.NOTION_API_KEY) {
      console.warn('Notion API key missing, using demo data');
      const { fetchDemoProjects } = await import('./demo-data');
      return fetchDemoProjects();
    }
    // If we have API key but database error, show the error (no fallback)
    throw error; 
  }
}

export async function fetchProjectByCitySlug(citySlug) {
  const projects = await fetchProjects();
  return projects.find((p) => p.citySlug === citySlug) || null;
}

export async function fetchCitySlugs() {
  const projects = await fetchProjects();
  const slugs = projects
    .map((p) => p.citySlug)
    .filter(Boolean);

  return Array.from(new Set(slugs));
}
