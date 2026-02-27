# Measum Shah — Code Caves (3D Minecraft-Style Portfolio)

An interactive **3D Minecraft-style cave portfolio** built with **Next.js 16 (App Router)**, **React Three Fiber / Three.js**, **Tailwind CSS v4**, and **Neon PostgreSQL (Drizzle ORM)**.

Instead of a static resume page, visitors enter an atmospheric underground cavern where a custom voxel character (wearing a black hoodie with **میثم** on the chest) lights a realistic flickering torch, walks into glowing caves, and guides you through projects, experience, case studies, and contact.

---

## Features

- **Persistent 3D Cave World (`CaveWorldCanvas` & `CaveHub`)**
  - Seamless route transitions without reloading the 3D scene.
  - **Home (`/`):** Custom voxel character standing on grass/stone terrain in front of 4 glowing Bhool Bhulaiyaa-style caves (`Work`, `Experience`, `Case Studies`, `Contact`) plus an interactive **Automation Stall** with animated candlelight.
  - **Sub-Pages:** Character emerges from the downside **Home Cave** to the left side while the remaining 3 caves stay accessible above.
  - **Mobile-Responsive 3D Stage:** Dedicated mountain plateau & voxel stairs layout on mobile screens (tested down to iPhone 16).
- **Character Dialogue & Synthesized Retro Audio**
  - Typewriter speech bubble (`DialogueBubble`) with Web Audio API retro voice blips, footsteps, torch ignition, chest open, and pigeon coo sound effects (`lib/sound.ts`).
- **4 Interactive Portfolio Caves**
  - **Work (`/work`):** Projects displayed as rarity-tiered treasure chests (`diamond`, `gold`, `emerald`, `netherite`) along a cavern trail; clicking opens a detail modal with tech stack, links, and multi-image gallery.
  - **Experience (`/experience`):** Scrollable journey map on the cavern land covering Full-Stack MERN, Next.js, Nuxt.js, Generative AI (RAG, LangChain.js, LangGraph.js), education, and certifications.
  - **Case Studies (`/case-studies`):** Vertically extending parchment treasure map with clickable location pins opening full architecture breakdown modals.
  - **Contact (`/contact`):** Animated flapping carrier pigeon suspending a Minecraft-styled scroll form by a thread; submitting saves the message to PostgreSQL and flies the pigeon into a glowing cave.
- **Secret Password-Protected Admin Vault**
  - Unindexed (`noindex, nofollow`) admin dashboard at `/vault-9x7k2m-admin` protected by HTTP-only JWT sessions (`jose`) to manage Projects (with multi-image upload), Experience entries, Case Studies (with interactive mini-map pin picker), and Pigeon Inbox messages.
- **SEO & Metadata**
  - Per-route canonical tags, OpenGraph/Twitter metadata, JSON-LD `Person` & `ProfessionalService` schema, `sitemap.xml`, and `robots.txt`.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **3D Engine:** Three.js, `@react-three/fiber`, `@react-three/drei`
- **Styling & Motion:** Tailwind CSS v4, `motion` (Framer Motion), `lucide-react`
- **State & Audio:** Zustand, Web Audio API (`lib/sound.ts`)
- **Database & Auth:** Neon PostgreSQL (`@neondatabase/serverless`), Drizzle ORM, `jose`

---

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env.local` and fill in your values:

   ```env
   DATABASE_URL=postgresql://USER:PASSWORD@YOUR-NEON-HOST/neondb?sslmode=require
   ADMIN_PASSWORD=your-strong-admin-password
   ADMIN_SESSION_SECRET=replace-with-a-random-32-plus-char-secret-key
   ADMIN_ROUTE_SLUG=vault-9x7k2m-admin
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Production build**

   ```bash
   npm run build
   npm run start
   ```
