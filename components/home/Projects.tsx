"use client";

import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/animations/Reveal";
import { projectCopy, useLocale } from "@/components/i18n/LocaleProvider";
import type { WebsiteProject } from "@/lib/server/websiteProjects";

const featuredSlugs = ["douglas-via-torino", "norwegian-prima"];
const heading = { en: "Selected work.", ar: "أعمال مختارة.", it: "Progetti selezionati." } as const;

export default function Projects({ projects }: { projects: WebsiteProject[] }) {
  const { locale, copy } = useLocale();
  const featured = projects.filter(p=>p.cms?.managed?p.cms.featured:featuredSlugs.includes(p.slug)).sort((a,b)=>(featuredSlugs.indexOf(a.slug)+3)%3-(featuredSlugs.indexOf(b.slug)+3)%3);
  return (
    <section dir={locale === "ar" ? "rtl" : "ltr"} className="bg-[#f8f7f4] px-6 py-14 text-neutral-900 sm:px-8 md:px-10 md:py-20 lg:px-16">
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-300 pt-6">
        <h2 className="text-[clamp(2rem,4vw,4rem)] font-light leading-tight tracking-[-.035em]">{heading[locale]}</h2>
        <Link href="/projects" className="inline-flex min-h-11 items-center gap-3 text-xs text-neutral-700 transition-opacity hover:opacity-60 sm:text-sm">{copy.exploreAll} <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 md:gap-6">
        {featured.map(project => {
          const translated = projectCopy(project, locale);
          return (
            <Reveal key={project.id}>
              <article>
                <Link href={`/projects/${project.slug}`} className="group block">
                  <div className="relative aspect-square w-full overflow-hidden bg-neutral-200">
                    <Image src={project.image_url} alt={translated.title} fill unoptimized sizes="(min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"/>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-[clamp(1.4rem,2.5vw,2.25rem)] font-light leading-tight tracking-[-.025em]">{project.cms?.card_title[locale] || translated.title}</h3>
                      <p className="mt-2 text-xs leading-5 text-neutral-500">{translated.location}</p>
                    </div>
                    <span aria-hidden="true" className="text-lg text-neutral-500">↗</span>
                  </div>
                </Link>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
