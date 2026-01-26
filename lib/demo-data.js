// Demo data fallback for build when Notion is unavailable
import { generateAllCityProjects } from './moroccan-cities';

export const demoProjects = generateAllCityProjects();

export async function fetchDemoProjects() {
  return demoProjects;
}

export async function fetchDemoProjectByCitySlug(citySlug) {
  return demoProjects.find(p => p.citySlug === citySlug) || null;
}

export async function fetchDemoCitySlugs() {
  return demoProjects.map(p => p.citySlug);
}
