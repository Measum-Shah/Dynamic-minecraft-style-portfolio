import { desc } from "drizzle-orm";
import { db, ensureSeeded } from "./index";
import { projects, caseStudies, contactMessages, experiences } from "./schema";
import { projects as seedProjects } from "@/data/projects";
import { caseStudies as seedCaseStudies } from "@/data/caseStudies";
import { timeline as seedTimeline } from "@/data/experience";

export interface ProjectDTO {
  id: number;
  slug: string;
  title: string;
  description: string;
  techStack: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  chestRarity: string;
  images: string[];
}

export interface CaseStudyDTO {
  id: number;
  slug: string;
  title: string;
  locationName: string;
  mapX: number;
  mapY: number;
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
}

export interface ContactMessageDTO {
  id: number;
  senderName: string;
  senderEmail: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface ExperienceDTO {
  id: number;
  role: string;
  company: string;
  location: string | null;
  period: string;
  bullets: string[];
}

function safeParseArray(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

function isPlaceholderDb(): boolean {
  const url = process.env.DATABASE_URL || "";
  return !url || url.includes("ep-example") || url.includes("user:password");
}

export async function getProjects(): Promise<ProjectDTO[]> {
  if (isPlaceholderDb()) {
    const rarities = ["diamond", "gold", "emerald", "netherite"];
    return seedProjects.map((p, idx) => ({
      id: idx + 1,
      slug: p.id,
      title: p.title,
      description: p.description,
      techStack: p.tech,
      liveUrl: p.liveUrl ?? null,
      githubUrl: p.githubUrl ?? null,
      chestRarity: rarities[idx % rarities.length],
      images: [],
    }));
  }
  await ensureSeeded();
  const rows = await db.select().from(projects).orderBy(desc(projects.createdAt));
  return rows.map((r) => ({
    id: r.id,
    slug: r.slug,
    title: r.title,
    description: r.description,
    techStack: safeParseArray(r.techStack),
    liveUrl: r.liveUrl,
    githubUrl: r.githubUrl,
    chestRarity: r.chestRarity,
    images: safeParseArray(r.images),
  }));
}

export async function getCaseStudies(): Promise<CaseStudyDTO[]> {
  if (isPlaceholderDb()) {
    const locationNames = [
      "Citadel of Scale",
      "Echo Cavern",
      "Obsidian Spire",
      "Crystal Observatory",
    ];
    const coords = [
      { x: 24, y: 34 },
      { x: 68, y: 26 },
      { x: 35, y: 72 },
      { x: 76, y: 66 },
    ];
    return seedCaseStudies.map((c, idx) => ({
      id: idx + 1,
      slug: c.id,
      title: c.title,
      locationName: locationNames[idx] ?? `Outpost ${idx + 1}`,
      mapX: coords[idx]?.x ?? 50,
      mapY: coords[idx]?.y ?? 50,
      description: c.description,
      challenge: c.challenge,
      solution: c.solution,
      results: c.results,
      technologies: c.technologies,
    }));
  }
  await ensureSeeded();
  const rows = await db
    .select()
    .from(caseStudies)
    .orderBy(desc(caseStudies.createdAt));
  return rows.map((r) => ({
    id: r.id,
    slug: r.slug,
    title: r.title,
    locationName: r.locationName,
    mapX: r.mapX,
    mapY: r.mapY,
    description: r.description,
    challenge: r.challenge,
    solution: r.solution,
    results: safeParseArray(r.results),
    technologies: safeParseArray(r.technologies),
  }));
}

export async function getContactMessages(): Promise<ContactMessageDTO[]> {
  if (isPlaceholderDb()) return [];
  await ensureSeeded();
  const rows = await db
    .select()
    .from(contactMessages)
    .orderBy(desc(contactMessages.createdAt));
  return rows.map((r) => ({
    id: r.id,
    senderName: r.senderName,
    senderEmail: r.senderEmail,
    message: r.message,
    isRead: r.isRead,
    createdAt: r.createdAt.toISOString(),
  }));
}

export async function getExperiences(): Promise<ExperienceDTO[]> {
  if (isPlaceholderDb()) {
    return seedTimeline.map((e, idx) => ({
      id: idx + 1,
      role: e.role,
      company: e.company,
      location: e.location ?? null,
      period: e.year,
      bullets: e.bullets,
    }));
  }
  await ensureSeeded();
  const rows = await db
    .select()
    .from(experiences)
    .orderBy(desc(experiences.createdAt));
  return rows.map((r) => ({
    id: r.id,
    role: r.role,
    company: r.company,
    location: r.location,
    period: r.period,
    bullets: safeParseArray(r.bullets),
  }));
}
