import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Measum Shah | Software Agency, Full-Stack Developer & Automation Expert",
  description:
    "I'm Measum. I build things that live deep in the code. Full-Stack MERN, Next.js, Generative AI, and Business Automation agency services.",
  alternates: {
    canonical: "https://measumdevs.site/",
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen pointer-events-none">
      <div className="sr-only">
        <h1>Measum Shah — Software Agency, Full-Stack Developer &amp; AI Automation Expert</h1>
        <p>
          I&apos;m Measum. I build things that live deep in the code. Grab your
          torch, let me show you around. Want to automate your business with AI
          and custom software? Connect with Digizone Solutions.
        </p>
      </div>
    </main>
  );
}
