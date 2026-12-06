"use client";

import Link from "next/link";
import { useState } from "react";
import { servicesContent, serviceSlugs, type ServiceSlug } from "@/components/services/ServicesHero";
import Image from "next/image";
import LetsCreateCTA from "@/components/shared/LetsCreateCTA";
import { localizedYear, projectCopy, useLocale } from "@/components/i18n/LocaleProvider";
import type { WebsiteProject } from "@/lib/server/websiteProjects";
import NovaHillsProjectCard from "@/components/projects/NovaHillsProjectCard";

type ProjectFilter = "all" | ServiceSlug;

const projectServices: Record<string, readonly ServiceSlug[]> = {
  "nova-hills-prime": ["branding-creative-direction", "digital-experiences"],
  "city-edge": ["architecture-interiors", "visualization-communication"],
  "douglas-via-torino": ["architecture-interiors"],
  "norwegian-prima": ["architecture-interiors"],
  "rinascente-rooftop-terrazza": ["architecture-interiors"],
};

const filterCopy = {
  en: { all: "All", label: "Filter by service", empty: "No published projects for this service yet." },
  ar: { all: "الكل", label: "تصفية حسب الخدمة", empty: "لا توجد مشروعات منشورة لهذه الخدمة حتى الآن." },
  it: { all: "Tutti", label: "Filtra per servizio", empty: "Nessun progetto pubblicato per questo servizio." },
} as const;

function servicesFor(project: WebsiteProject): readonly ServiceSlug[] {
  if (project.cms?.managed) return project.cms.services.filter((s): s is ServiceSlug => serviceSlugs.some(key=>key===s));
  if (projectServices[project.slug]) return projectServices[project.slug];
  const category = project.category.toLowerCase();
  return serviceSlugs.filter(service => {
    switch (service) {
      case "architecture-interiors": return /architect|interior|fit.out|architettura|interni|عمارة|داخلي/.test(category);
      case "branding-creative-direction": return /brand|creative direction|identità|هوية/.test(category);
      case "visualization-communication": return /visuali[sz]ation|communication|visualizzazione|comunicazione|تصور|تواصل/.test(category);
      case "digital-experiences": return /digital|website|web design|رقمي|مواقع/.test(category);
    }
  });
}

export default function ProjectArchive({ projects, canEdit }: { projects: WebsiteProject[]; canEdit: boolean }) {
  const { locale, copy } = useLocale();
  const [active, setActive] = useState<ProjectFilter>("all");
  const t = filterCopy[locale];
  const filters: { key: ProjectFilter; label: string }[] = [{ key: "all", label: t.all }, ...serviceSlugs.map((key, i) => ({ key, label: servicesContent[locale].services[i].title }))];
  const archiveProjects = projects.filter(project => project.slug !== "nova-hills-prime" || project.cms?.managed);
  const visible = archiveProjects.map((project, index) => ({ project, index })).filter(({ project }) => active === "all" || servicesFor(project).includes(active));
  const showNova = projects.some(p=>p.slug==="nova-hills-prime"&&!p.cms?.managed) && (active === "all" || projectServices["nova-hills-prime"].includes(active));
  const count = visible.length + (showNova ? 1 : 0);

  return (
    <main className="min-h-screen bg-[#f8f7f4] text-neutral-900">
      <section className="px-6 pb-16 pt-32 sm:px-8 md:px-12 md:pt-40 lg:px-16 xl:px-20">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[9px] uppercase tracking-[.35em] text-neutral-400">{copy.archiveEyebrow}</p>
            <h1 className={`mt-6 max-w-[1100px] font-light leading-[.82] tracking-[-.055em] ${locale === "ar" ? "text-[58px] sm:text-[78px] md:text-[104px] lg:text-[132px]" : "text-[64px] sm:text-[86px] md:text-[115px] lg:text-[145px]"}`}>{copy.archiveTitle}</h1>
            <p className="mt-10 max-w-xl text-sm leading-7 text-neutral-500">{copy.archiveIntro}</p>
          </div>
          {canEdit && <Link href="/app/admin/website-projects" className="w-fit rounded-full border border-neutral-300 bg-white px-5 py-3 text-xs font-medium uppercase tracking-[.12em]">Edit website projects</Link>}
        </div>
      </section>

      <section dir={locale === "ar" ? "rtl" : "ltr"} className="border-y border-neutral-300 px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <div role="group" aria-label={t.label} className="flex flex-wrap items-center gap-x-5 gap-y-1 py-3 md:gap-x-8 md:py-4">
          {filters.map(filter => <button key={filter.key} type="button" aria-pressed={active === filter.key} aria-controls="project-archive-results" onClick={() => setActive(filter.key)} className={`min-h-11 border-b py-2 text-start text-xs leading-5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F6B7A] sm:text-sm ${active === filter.key ? "border-neutral-900 font-medium text-neutral-900" : "border-transparent text-neutral-500 hover:text-neutral-900"}`}>{filter.label}</button>)}
        </div>
        <p aria-live="polite" aria-atomic="true" className="border-t border-neutral-200 py-4 text-[9px] uppercase tracking-[.3em] text-neutral-500">{copy.publishedWork} · {localizedYear(String(count), locale)} {count === 1 ? copy.projectSingular : copy.projectPlural}</p>
      </section>

      <section className="px-5 pb-32 pt-10 sm:px-8 md:px-10 lg:px-14 xl:px-16">
        <div id="project-archive-results" className="border-t border-neutral-300">
          {showNova && <NovaHillsProjectCard mode="archive" />}
          {visible.map(({ project, index }) => {
            const translated = projectCopy(project, locale);
            return <Link key={project.id} href={`/projects/${project.slug}`} className="group block border-b border-neutral-300 py-8 md:py-12">
              <div className="mb-7 flex items-center justify-between gap-4 text-[8px] uppercase tracking-[.3em] text-neutral-400">
                <span>{String(index + 2).padStart(2, "0")} · {translated.location}</span><span>{localizedYear(project.year, locale)}</span>
              </div>
              <div className="relative h-[58vh] min-h-[380px] overflow-hidden bg-neutral-200 md:h-[72vh]">
                <Image src={project.image_url} alt={translated.title} fill unoptimized priority={index === 0} sizes="100vw" className="object-cover transition-transform duration-[1400ms] group-hover:scale-[1.035]" />
              </div>
              <div className="mt-7 flex items-end justify-between gap-6">
                <div>
                  <span className="mb-3 block text-[8px] uppercase tracking-[.3em] text-neutral-400">{translated.category}</span>
                  <h2 className={`font-light leading-[.9] tracking-[-.05em] transition-transform duration-700 group-hover:translate-x-2 ${locale === "ar" ? "text-[40px] sm:text-[52px] md:text-[66px] lg:text-[80px]" : "text-[46px] sm:text-[58px] md:text-[76px] lg:text-[94px]"}`}>{project.cms?.managed ? (project.cms.card_title[locale] || translated.title) : project.slug === "rinascente-rooftop-terrazza" ? (locale === "ar" ? "روفتوب تيرازا" : "Rooftop Terrazza") : translated.title}</h2>
                </div>
                <span className="hidden pb-2 text-[9px] uppercase tracking-[.3em] text-neutral-400 md:block">{copy.viewProject} ↗</span>
              </div>
            </Link>;
          })}
          {count === 0 && <div className="py-24 text-center text-sm text-neutral-500">{t.empty}</div>}
        </div>
      </section>
      <LetsCreateCTA />
    </main>
  );
}
