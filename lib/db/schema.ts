import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  techStack: text("tech_stack").notNull(), // JSON string array
  liveUrl: text("live_url"),
  githubUrl: text("github_url"),
  chestRarity: text("chest_rarity").notNull().default("gold"),
  images: text("images").notNull().default("[]"), // JSON string array
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const caseStudies = pgTable("case_studies", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  locationName: text("location_name").notNull(),
  mapX: integer("map_x").notNull(),
  mapY: integer("map_y").notNull(),
  description: text("description").notNull(),
  challenge: text("challenge").notNull(),
  solution: text("solution").notNull(),
  results: text("results").notNull(), // JSON string array
  technologies: text("technologies").notNull(), // JSON string array
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  senderName: text("sender_name").notNull(),
  senderEmail: text("sender_email").notNull(),
  message: text("message").notNull(),
  isRead: boolean("is_read").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const experiences = pgTable("experiences", {
  id: serial("id").primaryKey(),
  role: text("role").notNull(),
  company: text("company").notNull(),
  location: text("location"),
  period: text("period").notNull(),
  bullets: text("bullets").notNull(), // JSON string array
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type ProjectRow = typeof projects.$inferSelect;
export type CaseStudyRow = typeof caseStudies.$inferSelect;
export type ContactMessageRow = typeof contactMessages.$inferSelect;
export type ExperienceRow = typeof experiences.$inferSelect;
