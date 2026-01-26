// Demo data fallback for build when Notion is unavailable
export const demoProjects = [
  {
    id: "demo-1",
    projectName: "Emergency Plumbing Casablanca",
    targetCity: "Casablanca",
    citySlug: "casablanca",
    status: "Active",
    imageUrl: ""
  },
  {
    id: "demo-2",
    projectName: "Emergency Plumbing Maarif",
    targetCity: "Maarif",
    citySlug: "maarif",
    status: "Active",
    imageUrl: ""
  },
  {
    id: "demo-3",
    projectName: "Emergency Plumbing Anfa",
    targetCity: "Anfa",
    citySlug: "anfa",
    status: "Active",
    imageUrl: ""
  }
];

export async function fetchDemoProjects() {
  return demoProjects;
}

export async function fetchDemoProjectByCitySlug(citySlug) {
  return demoProjects.find(p => p.citySlug === citySlug) || null;
}

export async function fetchDemoCitySlugs() {
  return demoProjects.map(p => p.citySlug);
}
