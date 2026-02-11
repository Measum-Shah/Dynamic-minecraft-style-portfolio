import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";
import { projects as seedProjects } from "@/data/projects";
import { caseStudies as seedCaseStudies } from "@/data/caseStudies";
import { timeline as seedTimeline } from "@/data/experience";

function getDatabaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Add your Neon PostgreSQL connection string to .env.local or your Hostinger environment variables."
    );
  }
  return url;
}

const sql = neon(getDatabaseUrl());
export const db = drizzle(sql, { schema });

let initPromise: Promise<void> | null = null;

export async function ensureSeeded(): Promise<void> {
  if (initPromise) return initPromise;

  initPromise = (async () => {
    await sql`
      CREATE TABLE IF NOT EXISTS projects (
        id SERIAL PRIMARY KEY,
        slug TEXT NOT NULL UNIQUE,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        tech_stack TEXT NOT NULL,
        live_url TEXT,
        github_url TEXT,
        chest_rarity TEXT NOT NULL DEFAULT 'gold',
        images TEXT NOT NULL DEFAULT '[]',
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS case_studies (
        id SERIAL PRIMARY KEY,
        slug TEXT NOT NULL UNIQUE,
        title TEXT NOT NULL,
        location_name TEXT NOT NULL,
        map_x INTEGER NOT NULL,
        map_y INTEGER NOT NULL,
        description TEXT NOT NULL,
        challenge TEXT NOT NULL,
        solution TEXT NOT NULL,
        results TEXT NOT NULL,
        technologies TEXT NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS contact_messages (
        id SERIAL PRIMARY KEY,
        sender_name TEXT NOT NULL,
        sender_email TEXT NOT NULL,
        message TEXT NOT NULL,
        is_read BOOLEAN NOT NULL DEFAULT FALSE,
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS experiences (
        id SERIAL PRIMARY KEY,
        role TEXT NOT NULL,
        company TEXT NOT NULL,
        location TEXT,
        period TEXT NOT NULL,
        bullets TEXT NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `;

    const [{ count: pCount }] = (await sql`
      SELECT COUNT(*)::int AS count FROM projects;
    `) as { count: number }[];

    if (pCount === 0) {
      const rarities = ["diamond", "gold", "emerald", "netherite"];
      for (let idx = 0; idx < seedProjects.length; idx++) {
        const p = seedProjects[idx];
        await db
          .insert(schema.projects)
          .values({
            slug: p.id,
            title: p.title,
            description: p.description,
            techStack: JSON.stringify(p.tech),
            liveUrl: p.liveUrl ?? null,
            githubUrl: p.githubUrl ?? null,
            chestRarity: rarities[idx % rarities.length],
            images: "[]",
          })
          .onConflictDoNothing();
      }
    }

    const [{ count: csCount }] = (await sql`
      SELECT COUNT(*)::int AS count FROM case_studies;
    `) as { count: number }[];

    if (csCount === 0) {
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
      for (let idx = 0; idx < seedCaseStudies.length; idx++) {
        const c = seedCaseStudies[idx];
        await db
          .insert(schema.caseStudies)
          .values({
            slug: c.id,
            title: c.title,
            locationName: locationNames[idx] ?? `Outpost ${idx + 1}`,
            mapX: coords[idx]?.x ?? 50,
            mapY: coords[idx]?.y ?? 50,
            description: c.description,
            challenge: c.challenge,
            solution: c.solution,
            results: JSON.stringify(c.results),
            technologies: JSON.stringify(c.technologies),
          })
          .onConflictDoNothing();
      }
    }

    const [{ count: expCount }] = (await sql`
      SELECT COUNT(*)::int AS count FROM experiences;
    `) as { count: number }[];

    if (expCount === 0) {
      for (let idx = 0; idx < seedTimeline.length; idx++) {
        const e = seedTimeline[idx];
        await db.insert(schema.experiences).values({
          role: e.role,
          company: e.company,
          location: e.location ?? null,
          period: e.year,
          bullets: JSON.stringify(e.bullets),
        });
      }
    }
  })().catch((err) => {
    initPromise = null;
    throw err;
  });

  return initPromise;
}
