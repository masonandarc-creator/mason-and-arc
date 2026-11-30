"use client";

import Image from "next/image";
import Link from "next/link";
import LetsCreateCTA from "@/components/shared/LetsCreateCTA";
import { projectCopy, useLocale } from "@/components/i18n/LocaleProvider";
import type { WebsiteProject } from "@/lib/server/websiteProjects";

const content = {
  en: {
    archive: "From our project archives.",
    heritage: "Italian execution heritage · OMAR GROUP S.r.l.",
    back: "All projects",
    location: "Location", sector: "Sector", area: "Area", scope: "Scope", timeline: "Project timeline",
    locationValue: "Via Torino 36, Milan, Italy", sectorValue: "Luxury Retail", areaValue: "600 m²",
    scopeValue: "Complete interior fit-out, partitions, ceilings, flooring, finishes & furniture installation support.",
    timelineValue: "May–September 2023",
    interior: "The completed interiors.", details: "Attention to detail.", execution: "During execution.",
    captions: ["Retail interior", "Beauty retail floor", "Staircase and finishes", "Flooring and partition works", "On-site installation"],
  },
  ar: {
    archive: "من أرشيف مشروعاتنا.",
    heritage: "إرثنا الإيطالي في التنفيذ · OMAR GROUP S.r.l.",
    back: "كل المشروعات",
    location: "الموقع", sector: "القطاع", area: "المساحة", scope: "نطاق العمل", timeline: "مدة المشروع",
    locationValue: "فيا تورينو 36، ميلانو، إيطاليا", sectorValue: "تجزئة فاخرة", areaValue: "600 م²",
    scopeValue: "تنفيذ التشطيبات الداخلية بالكامل، والقواطع والأسقف والأرضيات والتشطيبات، ودعم تركيب الأثاث.",
    timelineValue: "مايو – سبتمبر 2023",
    interior: "المساحات الداخلية بعد التنفيذ.", details: "الاهتمام بالتفاصيل.", execution: "أثناء التنفيذ.",
    captions: ["المساحة الداخلية للمحل", "منطقة عرض منتجات التجميل", "السلم والتشطيبات", "أعمال الأرضيات والقواطع", "أعمال التركيب بالموقع"],
  },
  it: {
    archive: "Dal nostro archivio progetti.",
    heritage: "Esperienza italiana nella realizzazione · OMAR GROUP S.r.l.",
    back: "Tutti i progetti",
    location: "Località", sector: "Settore", area: "Superficie", scope: "Ambito dei lavori", timeline: "Periodo dei lavori",
    locationValue: "Via Torino 36, Milano, Italia", sectorValue: "Retail di lusso", areaValue: "600 m²",
    scopeValue: "Fit-out completo degli interni, partizioni, controsoffitti, pavimenti, finiture e supporto al montaggio degli arredi.",
    timelineValue: "Maggio–settembre 2023",
    interior: "Gli interni completati.", details: "Attenzione ai dettagli.", execution: "Durante i lavori.",
    captions: ["Interni del negozio", "Area espositiva beauty", "Scala e finiture", "Pavimenti e partizioni", "Posa in cantiere"],
  },
} as const;

export default function DouglasCaseStudy({ project }: { project: WebsiteProject }) {
  const { locale } = useLocale();
  const t = content[locale];
  const translated = projectCopy(project, locale);
  const facts = [[t.location,t.locationValue],[t.sector,t.sectorValue],[t.area,t.areaValue],[t.scope,t.scopeValue],[t.timeline,t.timelineValue]];
  const renderPhoto = (index: number, square = true) => (
    <figure className="min-w-0">
      <a href={project.gallery[index]} target="_blank" rel="noopener noreferrer" className="block cursor-zoom-in">
        <div className={`relative overflow-hidden bg-neutral-200 ${square ? "aspect-square" : "aspect-video"}`}>
          <Image src={project.gallery[index]} alt={t.captions[index]} fill unoptimized sizes="(min-width: 768px) 50vw, 100vw" className="object-contain" />
        </div>
      </a>
      <figcaption className="mt-3 text-xs leading-5 text-neutral-500">{t.captions[index]}</figcaption>
    </figure>
  );
  return (
    <main className="bg-[#f8f7f4] text-neutral-900">
      <section className="px-6 pb-16 pt-32 sm:px-8 md:px-10 md:pb-24 md:pt-40 lg:px-16">
        <Link href="/projects" className="inline-flex min-h-11 items-center gap-3 text-xs text-neutral-600 hover:text-black">← {t.back}</Link>
        <div className="mt-8 grid gap-9 border-t border-neutral-300 pt-7 lg:grid-cols-2 lg:items-start lg:gap-16">
          <div>
            <p className="text-[10px] tracking-wide text-[#4F6B7A]">{t.archive}</p>
            <h1 className="mt-6 text-[clamp(2.8rem,6vw,6.5rem)] font-light leading-[1.05] tracking-[-.045em]">{translated.title}</h1>
            <p className="mt-6 text-sm text-neutral-600">{t.heritage}</p>
            <p className="mt-8 max-w-2xl text-lg font-light leading-8 text-neutral-600">{translated.description}</p>
            <dl className="mt-10 border-t border-neutral-300">
              {facts.map(([label,value]) => <div key={label} className="grid grid-cols-[minmax(90px,.42fr)_minmax(0,1fr)] gap-4 border-b border-neutral-300 py-4"><dt className="text-xs font-medium text-[#4F6B7A]">{label}</dt><dd className="text-sm leading-6 text-neutral-700">{value}</dd></div>)}
            </dl>
          </div>
          <div className="relative aspect-square overflow-hidden bg-neutral-200">
            <Image src={project.image_url} alt={translated.title} fill priority unoptimized sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain" />
          </div>
        </div>
      </section>
      <section className="px-6 pb-20 sm:px-8 md:px-10 md:pb-28 lg:px-16">
        <h2 className="border-t border-neutral-300 pt-7 text-[clamp(2rem,4vw,4rem)] font-light tracking-[-.04em]">{t.interior}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">{renderPhoto(0)}{renderPhoto(1)}</div>
      </section>
      <section className="px-6 pb-20 sm:px-8 md:px-10 md:pb-28 lg:px-16">
        <div className="grid gap-8 border-t border-neutral-300 pt-7 md:grid-cols-2 md:items-start">
          <h2 className="text-[clamp(2rem,4vw,4rem)] font-light tracking-[-.04em]">{t.details}</h2>
          {renderPhoto(2)}
        </div>
      </section>
      <section className="px-6 pb-20 sm:px-8 md:px-10 md:pb-28 lg:px-16">
        <h2 className="border-t border-neutral-300 pt-7 text-[clamp(2rem,4vw,4rem)] font-light tracking-[-.04em]">{t.execution}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">{renderPhoto(3,false)}{renderPhoto(4,false)}</div>
      </section>
      <LetsCreateCTA variant="project" backToProjects />
    </main>
  );
}
