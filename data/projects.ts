/**
 * Projects Data
 * Portfolio projects displayed as treasure chests
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  imageUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  position?: { x: number; y: number };
}

export const projects: Project[] = [
  {
    id: "project-1",
    title: "Real-Time Collaboration Platform",
    description:
      "A web platform enabling real-time collaboration on documents with live cursor tracking, comments, and version control.",
    tech: ["React", "WebSockets", "Node.js", "PostgreSQL", "Redis"],
    liveUrl: "https://example.com/collab",
    githubUrl: "https://github.com/measum/collab-platform",
    position: { x: -100, y: 100 },
  },
  {
    id: "project-2",
    title: "E-Commerce Platform",
    description:
      "Full-stack e-commerce solution with product catalog, shopping cart, payment integration, and admin dashboard.",
    tech: ["Next.js", "Node.js", "MongoDB", "Stripe", "AWS"],
    liveUrl: "https://example.com/shop",
    githubUrl: "https://github.com/measum/ecommerce",
    position: { x: 0, y: 100 },
  },
  {
    id: "project-3",
    title: "Task Management App",
    description:
      "A collaborative task management tool with real-time updates, team workspaces, and progress tracking.",
    tech: ["React Native", "Firebase", "TypeScript", "Expo"],
    liveUrl: "https://example.com/tasks",
    githubUrl: "https://github.com/measum/task-manager",
    position: { x: 100, y: 100 },
  },
  {
    id: "project-4",
    title: "Analytics Dashboard",
    description:
      "Real-time analytics dashboard with interactive charts, data visualization, and customizable reports.",
    tech: ["Vue.js", "D3.js", "FastAPI", "PostgreSQL", "Docker"],
    liveUrl: "https://example.com/analytics",
    githubUrl: "https://github.com/measum/analytics-dashboard",
    position: { x: -50, y: 200 },
  },
];
