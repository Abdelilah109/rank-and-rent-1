import { Client } from "@notionhq/client";

const databaseId = process.env.NOTION_DATABASE_ID || "4a940400063e443d9bfba684402083ea";

function getNotion() {
  const auth = process.env.NOTION_API_KEY;
  if (!auth) {
    throw new Error("Missing NOTION_API_KEY. Add it to your Vercel env vars or .env.local");
  }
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
      const projectName = getPlainText(props["Project Name"]);
      const targetCity = getPlainText(props["Target City"]);
      const status = getPlainText(props["Status"]);
      const imageUrl = getImageUrlFromProps(props);

      const project = {
        id: page.id,
        projectName,
        targetCity,
        citySlug: slugifyCity(targetCity),
        status,
        imageUrl,
        structuredData: extractStructuredData({ projectName, targetCity })
      };

      return project;
    });
  } catch (error) {
    console.error('Notion API error:', error.message);
    // Only fallback to demo data if Notion credentials are missing
    if (!process.env.NOTION_API_KEY || !process.env.NOTION_DATABASE_ID) {
      console.warn('Notion credentials missing, using demo data');
      const { fetchDemoProjects } = await import('./demo-data');
      return fetchDemoProjects();
    }
    throw error; // Re-throw if credentials exist but there's another error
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
