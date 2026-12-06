"use client";
import Image from "next/image";
import Link from "next/link";
import LetsCreateCTA from "@/components/shared/LetsCreateCTA";
import { projectCopy, useLocale } from "@/components/i18n/LocaleProvider";
import { rinascentePhotos } from "@/lib/data/rinascenteProject";
import type { WebsiteProject } from "@/lib/server/websiteProjects";
const content = {
  "en": {
    "back": "All projects",
    "archive": "From our project archives.",
    "heritage": "Italian execution heritage · OMAR GROUP S.r.l.",
    "location": "Location",
    "sector": "Sector",
    "scope": "Scope",
    "date": "Execution",
    "scopeValue": "Selected interior fit-out and finishing works · subcontracted execution.",
    "dateValue": "February 2022",
    "interiors": "Rooftop interiors.",
    "execution": "During execution.",
    "design": "Design archive.",
    "context": "Overlooking Rome."
  },
  "ar": {
    "back": "كل المشروعات",
    "archive": "من أرشيف مشروعاتنا.",
    "heritage": "إرثنا الإيطالي في التنفيذ · OMAR GROUP S.r.l.",
    "location": "الموقع",
    "sector": "القطاع",
    "scope": "نطاق العمل",
    "date": "التنفيذ",
    "scopeValue": "أعمال مختارة من التنفيذ والتشطيبات الداخلية · مقاول من الباطن.",
    "dateValue": "فبراير ٢٠٢٢",
    "interiors": "المساحات الداخلية للتراس.",
    "execution": "أثناء التنفيذ.",
    "design": "أرشيف التصميم.",
    "context": "إطلالة على روما."
  },
  "it": {
    "back": "Tutti i progetti",
    "archive": "Dal nostro archivio progetti.",
    "heritage": "Esperienza italiana nella realizzazione · OMAR GROUP S.r.l.",
    "location": "Località",
    "sector": "Settore",
    "scope": "Ambito dei lavori",
    "date": "Realizzazione",
    "scopeValue": "Lavori selezionati di fit-out e finiture interne · esecuzione in subappalto.",
    "dateValue": "Febbraio 2022",
    "interiors": "Interni della terrazza.",
    "execution": "Durante i lavori.",
    "design": "Archivio di progetto.",
    "context": "Vista su Roma."
  }
} as const;
export default function RinascenteCaseStudy({project}: {project: WebsiteProject}) {
 const {locale}=useLocale(); const t=content[locale]; const translated=projectCopy(project,locale);
 const facts=[[t.location,translated.location],[t.sector,translated.category],[t.scope,t.scopeValue],[t.date,t.dateValue]];
 const renderPhoto=(n:number,square=false)=>{const p=rinascentePhotos[n-1];return <figure key={p.url} className="min-w-0"><a href={p.url} target="_blank" rel="noopener noreferrer" className="block cursor-zoom-in"><div className={`relative overflow-hidden bg-neutral-100 ${square?"aspect-square":"aspect-[4/3]"}`}><Image src={p.url} alt={p.caption[locale]} fill unoptimized loading="lazy" sizes="(min-width:768px) 50vw, 100vw" className={p.rotate?"object-contain -rotate-90 scale-[1.25]":"object-contain"} /></div></a><figcaption className="mt-3 text-xs leading-5 text-neutral-500">{p.caption[locale]}</figcaption></figure>};
 const sections=[{title:t.interiors,numbers:[3,4,1],square:true},{title:t.execution,numbers:[5,9,10,11,6],square:false},{title:t.design,numbers:[7,8,12,14],square:false},{title:t.context,numbers:[13],square:false}];
 return <main className="min-w-0 bg-[#f8f7f4] text-neutral-900" dir={locale==="ar"?"rtl":"ltr"}>
  <section className="px-6 pb-16 pt-32 sm:px-8 md:px-10 md:pb-24 md:pt-40 lg:px-16">
   <Link href="/projects" className="inline-flex min-h-11 items-center gap-3 text-xs text-neutral-600 hover:text-black">{locale==="ar"?"→":"←"} {t.back}</Link>
   <div className="mt-8 grid gap-9 border-t border-neutral-300 pt-7 lg:grid-cols-2 lg:items-start lg:gap-16">
    <div className="min-w-0"><p className="text-[10px] tracking-wide text-[#4F6B7A]">{t.archive}</p><h1 className="mt-6 break-words text-[clamp(2.8rem,6vw,6.5rem)] font-light leading-[1.05] tracking-[-.045em]">{translated.title}</h1><p className="mt-6 text-sm text-neutral-600">{t.heritage}</p><p className="mt-8 max-w-2xl text-lg font-light leading-8 text-neutral-600">{translated.description}</p>
    <dl className="mt-10 border-t border-neutral-300">{facts.map(([label,value])=><div key={label} className="grid grid-cols-[minmax(90px,.42fr)_minmax(0,1fr)] gap-4 border-b border-neutral-300 py-4"><dt className="text-xs font-medium text-[#4F6B7A]">{label}</dt><dd className="text-sm leading-6 text-neutral-700">{value}</dd></div>)}</dl></div>
    <a href={project.image_url} target="_blank" rel="noopener noreferrer" className="block cursor-zoom-in"><div className="relative aspect-square overflow-hidden bg-neutral-100"><Image src={project.image_url} alt={rinascentePhotos[1].caption[locale]} fill priority unoptimized sizes="(min-width:1024px) 50vw, 100vw" className="object-cover"/></div></a>
   </div></section>
   {sections.map(section=><section key={section.title} className="px-6 pb-20 sm:px-8 md:px-10 md:pb-28 lg:px-16"><h2 className="border-t border-neutral-300 pt-7 text-[clamp(2rem,4vw,4rem)] font-light tracking-[-.04em]">{section.title}</h2><div className="mt-8 grid items-start gap-x-6 gap-y-10 md:grid-cols-2">{section.numbers.map(n=>renderPhoto(n,section.square))}</div></section>)}
   <LetsCreateCTA variant="project" backToProjects />
 </main>
}
