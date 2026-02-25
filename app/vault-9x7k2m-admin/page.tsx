import type { Metadata } from "next";
import { Suspense } from "react";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  getProjects,
  getCaseStudies,
  getContactMessages,
  getExperiences,
} from "@/lib/db/queries";
import {
  AdminLoginForm,
  AdminDashboard,
} from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Vault | Private Admin",
  robots: {
    index: false,
    follow: false,
  },
};

async function AdminGate() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return <AdminLoginForm />;
  }

  const [projects, caseStudies, messages, experiences] = await Promise.all([
    getProjects(),
    getCaseStudies(),
    getContactMessages(),
    getExperiences(),
  ]);

  return (
    <AdminDashboard
      projects={projects}
      caseStudies={caseStudies}
      messages={messages}
      experiences={experiences}
    />
  );
}

export default function SecretAdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#050508] flex items-center justify-center text-xs text-amber-400">
          Checking vault seal...
        </div>
      }
    >
      <AdminGate />
    </Suspense>
  );
}
