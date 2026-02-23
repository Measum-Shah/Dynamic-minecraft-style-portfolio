import type { Metadata } from "next";
import { RightPanelShell } from "@/components/ui/RightPanelShell";
import { PigeonContact } from "@/components/sections/PigeonContact";

export const metadata: Metadata = {
  title: "Contact | Automate Your Business or Hire a Software Agency",
  description:
    "Want to automate your business or build custom full-stack & AI software? Contact Syed Muhammad Measum Naqi (shahmeasum008@gmail.com) via cave pigeon.",
  keywords: [
    "want to automate your business",
    "hire software agency",
    "automation expert contact",
    "business automation consultation",
  ],
  alternates: { canonical: "https://measumdevs.site/contact" },
};

export default function ContactPage() {
  return (
    <RightPanelShell
      title="Send a Pigeon"
      subtitle="Write your message on the parchment scroll and dispatch the pigeon."
      frameless
    >
      <PigeonContact />
    </RightPanelShell>
  );
}
