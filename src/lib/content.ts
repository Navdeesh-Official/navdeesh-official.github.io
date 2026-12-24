import { getCollection, getEntry } from 'astro:content';

export function isTodo(value: string | undefined | null): boolean {
  if (!value) return true;
  return value.trim().toUpperCase().startsWith('[TODO');
}

export function isExternalUrl(value: string | undefined | null): value is string {
  if (!value || isTodo(value)) return false;
  return value.startsWith('http://') || value.startsWith('https://');
}

export async function getProfile() {
  const entry = await getEntry('profile', 'main');
  if (!entry) {
    throw new Error('Missing required profile entry at src/content/profile/main.json');
  }
  return entry.data;
}

export async function getSortedProjects() {
  const entries = await getCollection('projects');
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function getCvProjects() {
  const entries = await getCollection('projects', ({ data }) => data.showOnCv);
  return entries.sort(
    (a, b) => (a.data.cvOrder ?? a.data.order) - (b.data.cvOrder ?? b.data.order)
  );
}

export async function getSortedTrajectory() {
  const entries = await getCollection('trajectory');
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function getSortedHonors() {
  const entries = await getCollection('honors');
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function getSortedSkills() {
  const entries = await getCollection('skills');
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function getPublications() {
  const entries = await getCollection('publications');
  return entries.sort((a, b) => b.data.year.localeCompare(a.data.year));
}

export async function getPublishedWriting() {
  const entries = await getCollection('writing', ({ data }) => !data.draft);
  return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getNowEntry() {
  const entry = await getEntry('now', 'current');
  if (!entry) {
    throw new Error('Missing required now entry at src/content/now/current.md');
  }
  return entry;
}
