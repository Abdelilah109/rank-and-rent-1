// Moroccan cities for Rank and Rent expansion
export const moroccanCities = [
  // Major Cities
  { name: "Casablanca", slug: "casablanca", region: "Grand Casablanca-Settat" },
  { name: "Rabat", slug: "rabat", region: "Rabat-Salé-Kénitra" },
  { name: "Marrakech", slug: "marrakech", region: "Marrakech-Safi" },
  { name: "Fès", slug: "fes", region: "Fès-Meknès" },
  { name: "Tanger", slug: "tanger", region: "Tanger-Tétouan-Al Hoceïma" },
  { name: "Oujda", slug: "oujda", region: "Oriental" },
  { name: "Meknès", slug: "meknes", region: "Fès-Meknès" },
  { name: "Agadir", slug: "agadir", region: "Souss-Massa" },

  // Casablanca Districts (High Value)
  { name: "Maarif", slug: "maarif", region: "Grand Casablanca-Settat" },
  { name: "Anfa", slug: "anfa", region: "Grand Casablanca-Settat" },
  { name: "Ain Sebaa", slug: "ain-sebaa", region: "Grand Casablanca-Settat" },
  { name: "Hay Hassani", slug: "hay-hassani", region: "Grand Casablanca-Settat" },
  { name: "Sidi Moumen", slug: "sidi-moumen", region: "Grand Casablanca-Settat" },
  { name: "Ben M'sick", slug: "ben-msick", region: "Grand Casablanca-Settat" },
  { name: "Moulay Youssef", slug: "moulay-youssef", region: "Grand Casablanca-Settat" },
  { name: "Lissasfa", slug: "lissasfa", region: "Grand Casablanca-Settat" },

  // Rabat Districts
  { name: "Salé", slug: "sale", region: "Rabat-Salé-Kénitra" },
  { name: "Témara", slug: "temara", region: "Rabat-Salé-Kénitra" },
  { name: "Skhirat", slug: "skhirat", region: "Rabat-Salé-Kénitra" },

  // Marrakech Districts
  { name: "Guéliz", slug: "gueliz", region: "Marrakech-Safi" },
  { name: "Hivernage", slug: "hivernage", region: "Marrakech-Safi" },
  { name: "Marrakech Medina", slug: "marrakech-medina", region: "Marrakech-Safi" },

  // Other Important Cities
  { name: "Kénitra", slug: "kenitra", region: "Rabat-Salé-Kénitra" },
  { name: "Tétouan", slug: "tetouan", region: "Tanger-Tétouan-Al Hoceïma" },
  { name: "Safi", slug: "safi", region: "Marrakech-Safi" },
  { name: "El Jadida", slug: "el-jadida", region: "Casablanca-Settat" },
  { name: "Berrchid", slug: "berrchid", region: "Casablanca-Settat" },
  { name: "Settat", slug: "settat", region: "Casablanca-Settat" },
  { name: "Khémisset", slug: "khemisset", region: "Rabat-Salé-Kénitra" },
  { name: "Khouribga", slug: "khouribga", region: "Béni Mellal-Khénifra" },

  // Industrial Cities
  { name: "Jorf Lasfar", slug: "jorf-lasfar", region: "Casablanca-Settat" },
  { name: "Mohammedia", slug: "mohammedia", region: "Casablanca-Settat" },
  { name: "Berrechid", slug: "berrechid", region: "Casablanca-Settat" }
];

// Generate demo data for all cities
export function generateAllCityProjects() {
  return moroccanCities.map(city => ({
    id: `demo-${city.slug}`,
    projectName: `Emergency Plumbing ${city.name}`,
    targetCity: city.name,
    citySlug: city.slug,
    status: "Active",
    region: city.region,
    imageUrl: "",
    priority: getCityPriority(city.slug)
  }));
}

// Priority levels for cities (higher = more important)
function getCityPriority(slug) {
  const highPriority = ['casablanca', 'rabat', 'marrakech', 'fes', 'tanger'];
  const mediumPriority = ['maarif', 'anfa', 'ain-sebaa', 'oujda', 'agadir', 'kenitra', 'tetouan'];
  
  if (highPriority.includes(slug)) return 'high';
  if (mediumPriority.includes(slug)) return 'medium';
  return 'low';
}

// Cities grouped by priority for deployment strategy
export const citiesByPriority = {
  high: moroccanCities.filter(city => getCityPriority(city.slug) === 'high'),
  medium: moroccanCities.filter(city => getCityPriority(city.slug) === 'medium'),
  low: moroccanCities.filter(city => getCityPriority(city.slug) === 'low')
};

// SEO-friendly city descriptions
export const cityDescriptions = {
  casablanca: "Economic capital with high-density residential and commercial areas",
  rabat: "Political capital with government buildings and diplomatic areas",
  marrakech: "Tourist hub with hotels, riads, and luxury properties",
  fes: "Historic city with traditional medina and modern districts",
  tanger: "Port city with industrial zones and new developments",
  maarif: "Premium residential and commercial district in Casablanca",
  anfa: "Upscale coastal neighborhood with luxury apartments",
  "ain-sebaa": "Industrial zone with factories and worker housing",
  oujda: "Eastern commercial hub near Algerian border",
  agadir: "Coastal tourist destination with resorts and hotels"
};
