import type { Metadata, Viewport } from "next";
import { Silkscreen, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";
import { CaveWorldCanvas } from "@/components/three/CaveWorldCanvas";
import { DialogueBubble } from "@/components/ui/DialogueBubble";
import { TransitionOverlay } from "@/components/ui/TransitionOverlay";
import { MummyScrollHint } from "@/components/ui/MummyScrollHint";

const silkscreen = Silkscreen({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-pixel",
});

const notoUrdu = Noto_Nastaliq_Urdu({
  weight: ["400", "700"],
  subsets: ["arabic"],
  variable: "--font-urdu",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://measumdevs.site"),
  title: {
    default:
      "Measum Shah | Full-Stack Software Developer, AI & Business Automation Expert",
    template: "%s | Measum Shah — Software Agency & Automation",
  },
  description:
    "Syed Muhammad Measum Naqi — Co-Founder of Digizone Solutions, Full-Stack MERN & Next.js Software Developer, Generative AI Engineer, and Business Automation Expert. Want to automate your business? Explore custom SaaS, RAG, AI agents, and web applications.",
  applicationName: "Measum Shah Code Caves",
  authors: [{ name: "Syed Muhammad Measum Naqi", url: "https://measumdevs.site" }],
  creator: "Syed Muhammad Measum Naqi",
  publisher: "Digizone Solutions",
  keywords: [
    "software agency",
    "software developer",
    "want to automate your business",
    "automation expert",
    "automation business",
    "business automation",
    "AI automation agency",
    "Syed Muhammad Measum Naqi",
    "Measum Shah",
    "Full-Stack Developer",
    "Generative AI Engineer",
    "MERN Stack Developer",
    "Next.js Developer",
    "LangChain.js",
    "LangGraph.js",
    "RAG Developer",
    "AI Agents",
    "Digizone Solutions",
    "Electron.js Developer",
    "SaaS Development",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Measum Shah | Software Agency, Full-Stack & Business Automation Expert",
    description:
      "Need to automate your business or build a scalable SaaS? Explore Measum Naqi's 3D Code Caves portfolio — MERN, Next.js, RAG, LangGraph.js, and AI Agents.",
    type: "website",
    url: "https://measumdevs.site",
    siteName: "Measum Shah Code Caves",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Measum Shah | Full-Stack Developer & Business Automation Expert",
    description:
      "Software agency & Generative AI portfolio of Syed Muhammad Measum Naqi (Digizone Solutions). Custom SaaS, MERN, Next.js & AI business automation.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#040407",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Syed Muhammad Measum Naqi",
      alternateName: "Measum Shah",
      url: "https://measumdevs.site",
      email: "mailto:shahmeasum008@gmail.com",
      telephone: "+923217387179",
      jobTitle: "Full-Stack Developer & Generative AI Engineer",
      worksFor: {
        "@type": "Organization",
        name: "Digizone Solutions",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Vehari",
        addressRegion: "Punjab",
        addressCountry: "PK",
      },
      knowsAbout: [
        "MERN Stack",
        "Next.js",
        "Vue.js",
        "Nuxt.js",
        "Generative AI",
        "RAG",
        "LangChain.js",
        "LangGraph.js",
        "Business Automation",
        "Electron.js",
      ],
    },
    {
      "@type": "ProfessionalService",
      name: "Digizone Solutions — Software Agency & Business Automation",
      url: "https://measumdevs.site",
      founder: "Syed Muhammad Measum Naqi",
      description:
        "Software agency specializing in full-stack MERN & Next.js web applications, SaaS platforms, SEO optimization, and AI-powered business automation.",
      areaServed: "Worldwide",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${silkscreen.variable} ${notoUrdu.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full bg-[#040407] text-zinc-100 selection:bg-amber-400 selection:text-black"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <CaveWorldCanvas />
        <DialogueBubble />
        <MummyScrollHint />
        <TransitionOverlay />
        <div className="relative z-10 min-h-screen pointer-events-none">
          {children}
        </div>
      </body>
    </html>
  );
}
