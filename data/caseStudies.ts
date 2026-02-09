/**
 * Case Studies Data
 * Project case studies displayed as map locations
 */

export interface CaseStudy {
  id: string;
  title: string;
  location: { x: number; y: number };
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: "case-1",
    title: "Scaling from 100K to 10M Users",
    location: { x: 150, y: 100 },
    description:
      "Successfully scaled an e-commerce platform from handling 100K concurrent users to 10M without downtime.",
    challenge:
      "Database was becoming a bottleneck with complex queries taking 5+ seconds. Infrastructure couldn't handle traffic spikes.",
    solution:
      "Implemented Redis caching layer, optimized database queries with proper indexing, and distributed load across multiple regions using CDN and load balancing.",
    results: [
      "60% reduction in average response time (5s → 2s)",
      "99.99% uptime achieved",
      "Handled 10x traffic increase without additional infrastructure costs",
      "Database query time reduced to <100ms",
    ],
    technologies: ["Redis", "PostgreSQL", "Docker", "AWS", "Nginx"],
  },
  {
    id: "case-2",
    title: "Real-Time Collaboration Implementation",
    location: { x: 50, y: 150 },
    description:
      "Built real-time collaborative editing system enabling multiple users to work on documents simultaneously.",
    challenge:
      "Needed to sync document changes across users instantly while maintaining data consistency and handling conflict resolution.",
    solution:
      "Implemented Operational Transformation (OT) algorithm with WebSocket connections, event sourcing pattern for audit trail.",
    results: [
      "Sub-100ms latency for collaborative edits",
      "Zero data loss in conflict scenarios",
      "Supported 500+ concurrent collaborators per document",
    ],
    technologies: ["WebSockets", "Node.js", "React", "MongoDB", "Redis"],
  },
  {
    id: "case-3",
    title: "Mobile App Performance Optimization",
    location: { x: 250, y: 120 },
    description:
      "Optimized React Native mobile application to achieve 60fps performance and reduce bundle size by 70%.",
    challenge:
      "App was sluggish with 20-30 second load times and frequent frame drops, leading to poor user experience.",
    solution:
      "Implemented code splitting, lazy loading, optimized re-renders with memoization, and migrated to Expo for better build optimization.",
    results: [
      "Load time reduced from 20s to 3s",
      "Bundle size reduced by 70% (25MB → 7.5MB)",
      "Consistent 60fps performance",
      "30% improvement in user retention",
    ],
    technologies: ["React Native", "Expo", "TypeScript", "Firebase"],
  },
  {
    id: "case-4",
    title: "Analytics Platform Redesign",
    location: { x: 180, y: 200 },
    description:
      "Redesigned and rebuilt analytics platform with new data visualization engine for better insights.",
    challenge:
      "Legacy system was slow to load and displayed outdated data. Difficult to add new metrics or visualizations.",
    solution:
      "Built new platform with real-time data ingestion using Kafka, D3.js for advanced visualizations, and FastAPI backend.",
    results: [
      "Data freshness improved from 1 hour to 5 minutes",
      "50+ new visualizations added",
      "Query performance improved 10x",
      "Client satisfaction increased to 95%",
    ],
    technologies: ["D3.js", "FastAPI", "Kafka", "PostgreSQL", "Vue.js"],
  },
];
