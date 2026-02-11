"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db, ensureSeeded } from "@/lib/db";
import { projects, caseStudies, contactMessages, experiences } from "@/lib/db/schema";
import {
  createAdminSession,
  clearAdminSession,
  isAdminAuthenticated,
} from "@/lib/auth";

export async function submitContactMessage(formData: {
  senderName: string;
  senderEmail: string;
  message: string;
}) {
  const senderName = formData.senderName.trim();
  const senderEmail = formData.senderEmail.trim();
  const message = formData.message.trim();

  if (!senderName || !senderEmail || !message) {
    return { ok: false, error: "Please fill in your name, email, and message." };
  }

  await ensureSeeded();
  await db.insert(contactMessages).values({
    senderName,
    senderEmail,
    message,
    isRead: false,
  });

  const adminSlug = process.env.ADMIN_ROUTE_SLUG || "vault-9x7k2m-admin";
  revalidatePath(`/${adminSlug}`);
  return { ok: true };
}

export async function adminLogin(password: string) {
  const expected = process.env.ADMIN_PASSWORD || "measum-cave-admin";
  if (password !== expected) {
    return { ok: false, error: "Invalid cavern key." };
  }
  await createAdminSession();
  const adminSlug = process.env.ADMIN_ROUTE_SLUG || "vault-9x7k2m-admin";
  revalidatePath(`/${adminSlug}`);
  return { ok: true };
}

export async function adminLogout() {
  await clearAdminSession();
  const adminSlug = process.env.ADMIN_ROUTE_SLUG || "vault-9x7k2m-admin";
  revalidatePath(`/${adminSlug}`);
}

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") +
    "-" +
    Math.random().toString(36).slice(2, 6)
  );
}

export async function createProject(input: {
  title: string;
  description: string;
  techStack: string;
  liveUrl?: string;
  githubUrl?: string;
  chestRarity?: string;
  images?: string[];
}) {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, error: "Unauthorized" };
  }
  const title = input.title.trim();
  const description = input.description.trim();
  if (!title || !description) {
    return { ok: false, error: "Title and description are required." };
  }
  const techArray = input.techStack
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  await db.insert(projects).values({
    slug: slugify(title),
    title,
    description,
    techStack: JSON.stringify(techArray),
    liveUrl: input.liveUrl?.trim() || null,
    githubUrl: input.githubUrl?.trim() || null,
    chestRarity: input.chestRarity || "gold",
    images: JSON.stringify(input.images ?? []),
  });

  const adminSlug = process.env.ADMIN_ROUTE_SLUG || "vault-9x7k2m-admin";
  revalidatePath("/work");
  revalidatePath(`/${adminSlug}`);
  return { ok: true };
}

export async function deleteProject(id: number) {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, error: "Unauthorized" };
  }
  await db.delete(projects).where(eq(projects.id, id));
  const adminSlug = process.env.ADMIN_ROUTE_SLUG || "vault-9x7k2m-admin";
  revalidatePath("/work");
  revalidatePath(`/${adminSlug}`);
  return { ok: true };
}

export async function createCaseStudy(input: {
  title: string;
  locationName: string;
  mapX: number;
  mapY: number;
  description: string;
  challenge: string;
  solution: string;
  results: string;
  technologies: string;
}) {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, error: "Unauthorized" };
  }
  if (!input.title.trim() || !input.locationName.trim()) {
    return { ok: false, error: "Title and location name are required." };
  }

  const resultsArr = input.results
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  const techArr = input.technologies
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  await db.insert(caseStudies).values({
    slug: slugify(input.title),
    title: input.title.trim(),
    locationName: input.locationName.trim(),
    mapX: Math.min(92, Math.max(8, Math.round(input.mapX))),
    mapY: Math.min(90, Math.max(10, Math.round(input.mapY))),
    description: input.description.trim(),
    challenge: input.challenge.trim(),
    solution: input.solution.trim(),
    results: JSON.stringify(resultsArr),
    technologies: JSON.stringify(techArr),
  });

  const adminSlug = process.env.ADMIN_ROUTE_SLUG || "vault-9x7k2m-admin";
  revalidatePath("/case-studies");
  revalidatePath(`/${adminSlug}`);
  return { ok: true };
}

export async function deleteCaseStudy(id: number) {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, error: "Unauthorized" };
  }
  await db.delete(caseStudies).where(eq(caseStudies.id, id));
  const adminSlug = process.env.ADMIN_ROUTE_SLUG || "vault-9x7k2m-admin";
  revalidatePath("/case-studies");
  revalidatePath(`/${adminSlug}`);
  return { ok: true };
}

export async function markMessageRead(id: number) {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, error: "Unauthorized" };
  }
  await db
    .update(contactMessages)
    .set({ isRead: true })
    .where(eq(contactMessages.id, id));
  const adminSlug = process.env.ADMIN_ROUTE_SLUG || "vault-9x7k2m-admin";
  revalidatePath(`/${adminSlug}`);
  return { ok: true };
}

export async function deleteMessage(id: number) {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, error: "Unauthorized" };
  }
  await db.delete(contactMessages).where(eq(contactMessages.id, id));
  const adminSlug = process.env.ADMIN_ROUTE_SLUG || "vault-9x7k2m-admin";
  revalidatePath(`/${adminSlug}`);
  return { ok: true };
}

export async function createExperience(input: {
  role: string;
  company: string;
  location?: string;
  period: string;
  bullets: string;
}) {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, error: "Unauthorized" };
  }
  if (!input.role.trim() || !input.company.trim() || !input.period.trim()) {
    return { ok: false, error: "Role, company, and period are required." };
  }
  const bulletArr = input.bullets
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  await db.insert(experiences).values({
    role: input.role.trim(),
    company: input.company.trim(),
    location: input.location?.trim() || null,
    period: input.period.trim(),
    bullets: JSON.stringify(bulletArr),
  });

  const adminSlug = process.env.ADMIN_ROUTE_SLUG || "vault-9x7k2m-admin";
  revalidatePath("/experience");
  revalidatePath(`/${adminSlug}`);
  return { ok: true };
}

export async function deleteExperience(id: number) {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, error: "Unauthorized" };
  }
  await db.delete(experiences).where(eq(experiences.id, id));
  const adminSlug = process.env.ADMIN_ROUTE_SLUG || "vault-9x7k2m-admin";
  revalidatePath("/experience");
  revalidatePath(`/${adminSlug}`);
  return { ok: true };
}
