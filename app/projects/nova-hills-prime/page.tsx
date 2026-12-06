import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedWebsiteProject } from "@/lib/server/websiteProjects";
import ManagedProjectDetail from "@/components/projects/ManagedProjectDetail";
import NovaHillsCaseStudy from "@/components/projects/NovaHillsCaseStudy";
export const dynamic="force-dynamic";
export async function generateMetadata():Promise<Metadata>{const p=await getPublishedWebsiteProject("nova-hills-prime");return p?{title:p.title,description:p.description,alternates:{canonical:"/projects/nova-hills-prime"},openGraph:{title:p.title,description:p.description,images:[p.image_url]}}:{};}
export default async function Page(){const p=await getPublishedWebsiteProject("nova-hills-prime");if(!p)notFound();return p.cms?.managed?<ManagedProjectDetail project={p}/>:<NovaHillsCaseStudy/>;}
