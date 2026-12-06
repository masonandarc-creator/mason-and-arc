import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedWebsiteProject } from "@/lib/server/websiteProjects";
import ManagedProjectDetail from "@/components/projects/ManagedProjectDetail";
import NovaHillsCaseStudy from "@/components/projects/NovaHillsCaseStudy";

export const metadata: Metadata = {
  title: "NOVA HILLS PRIME — Integrated Collaboration",
  description: "NOVA HILLS PRIME: brand identity, digital experiences, architecture, interiors and execution collaboration by Mason&Arc. Project documentation in progress.",
  alternates: { canonical: "/projects/nova-hills-prime" },
  openGraph: {
    title: "NOVA HILLS PRIME | Mason&Arc",
    description: "Integrated branding, digital, architecture and delivery collaboration.",
    images: ["https://novahillseg.com/assets/NOVA-HILLS-PRIME-brand-experience.png"],
  },
};
export const dynamic="force-dynamic";
export default async function Page() { const p=await getPublishedWebsiteProject("nova-hills-prime");if(!p)notFound();return p.cms?.managed?<ManagedProjectDetail project={p}/>:<NovaHillsCaseStudy />; }
