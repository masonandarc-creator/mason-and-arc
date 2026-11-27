"use client";

import Image from "next/image";
import Link from "next/link";
import { projectCopy, useLocale } from "@/components/i18n/LocaleProvider";
import type { WebsiteProject } from "@/lib/server/websiteProjects";

const content = {
  en: {
    work: "Selected work", all: "All projects", practice: "Our practice",
    services: ["Architecture & Interiors", "Branding & Creative Direction", "Visualization & Communication", "Digital Experiences"],
    about: "About us", story: "European roots. A new chapter in Egypt.", read: "Discover our story",
    create: "Let's create.", start: "Start a project", novaRole: "Identity · Digital · Design & Execution", ongoing: "Ongoing collaboration",
  },
  ar: {
    work: "أعمال مختارة", all: "كل المشروعات", practice: "تخصصاتنا",
    services: ["العمارة والتصميم الداخلي", "الهوية والتوجيه الإبداعي", "التصور والتواصل", "التجارب الرقمية"],
    about: "عن الاستوديو", story: "جذور أوروبية. وفصل جديد في مصر.", read: "اكتشف قصتنا",
    create: "لنصنع شيئًا معًا.", start: "ابدأ مشروعك", novaRole: "الهوية · التجربة الرقمية · التصميم والتنفيذ", ongoing: "تعاون مستمر",
  },
  it: {
    work: "Progetti selezionati", all: "Tutti i progetti", practice: "Le nostre discipline",
    services: ["Architettura & Interni", "Branding & Direzione Creativa", "Visualizzazione & Comunicazione", "Esperienze Digitali"],
    about: "Lo studio", story: "Radici europee. Un nuovo capitolo in Egitto.", read: "Scopri la nostra storia",
    create: "Creiamo insieme.", start: "Inizia un progetto", novaRole: "Identità · Digitale · Progetto e realizzazione", ongoing: "Collaborazione in corso",
  },
} as const;

const slugs = ["architecture-interiors", "branding-creative-direction", "visualization-communication", "digital-experiences"];

export default function EditorialHome({ projects }: { projects: WebsiteProject[] }) {
  const { locale } = useLocale();
  const t = content[locale];
  const cards = [
    { slug: "nova-hills-prime", title: "NOVA HILLS PRIME", image: "/images/projects/nova-hills/nova-hills-brand-experience.png", category: t.novaRole, status: t.ongoing },
    ...projects.filter(p => p.slug !== "nova-hills-prime").slice(0, 1).map(p => {
      const translated = projectCopy(p, locale);
      return { slug: p.slug, title: translated.title, image: p.image_url, category: translated.category, status: "" };
    }),
  ];
  return (
    <div className="bg-[#f8f7f4] text-neutral-900">
      <section id="selected-work" className="scroll-mt-24 px-6 pt-20 pb-14 sm:px-8 md:px-10 md:pt-28 md:pb-20 lg:px-16">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-300 pt-5">
          <h2 className="text-xs font-normal tracking-wide text-neutral-600">{t.work}</h2>
          <Link href="/projects" className="inline-flex min-h-11 items-center gap-3 text-xs transition-opacity hover:opacity-60">{t.all}<span aria-hidden="true">↗</span></Link>
        </div>
        <div className="mt-6 grid gap-x-6 gap-y-10 md:grid-cols-2">
          {cards.map(card => (
            <article key={card.slug}>
              <Link href={"/projects/" + card.slug} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-200">
                  <Image src={card.image} alt={card.title} fill unoptimized={card.slug !== "nova-hills-prime"} sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.025]" />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="text-xl font-light leading-snug md:text-[clamp(1.5rem,2.6vw,2.75rem)]">{card.title}</h3>
                    <p className="mt-1 text-xs leading-5 text-neutral-500">{card.category}</p>
                    {card.status && <p className="mt-1 text-xs leading-5 text-neutral-500">{card.status}</p>}
                  </div>
                  <span className="pt-1 text-lg transition-opacity group-hover:opacity-50" aria-hidden="true">↗</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="px-6 py-14 sm:px-8 md:px-10 md:py-20 lg:px-16">
        <div className="grid gap-5 border-t border-neutral-300 pt-6 lg:grid-cols-[.35fr_1.65fr] lg:gap-12">
          <h2 className="text-xs font-normal tracking-wide text-neutral-600">{t.practice}</h2>
          <div className="border-t border-neutral-300">
            {t.services.map((name, i) => (
              <Link key={slugs[i]} href={"/services/" + slugs[i]} className="group flex min-h-14 items-center justify-between gap-4 border-b border-neutral-300 py-4 md:py-5">
                <span className="text-[clamp(1.15rem,2.5vw,2.25rem)] font-light leading-snug transition-opacity group-hover:opacity-60">{name}</span>
                <span className="shrink-0 text-base text-neutral-500" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="px-6 pt-14 pb-20 sm:px-8 md:px-10 md:pt-20 md:pb-28 lg:px-16">
        <div className="grid gap-5 border-t border-neutral-300 pt-6 lg:grid-cols-[.35fr_1.65fr] lg:gap-12">
          <h2 className="text-xs font-normal tracking-wide text-neutral-600">{t.about}</h2>
          <div>
            <p className="max-w-4xl text-[clamp(2rem,4.4vw,4.25rem)] font-light leading-[1.13] tracking-[-.035em]">{t.story}</p>
            <Link href="/about" className="mt-7 inline-flex min-h-11 items-center gap-3 border-b border-neutral-400 pb-1 text-xs transition-opacity hover:opacity-60">{t.read}<span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
      <section className="bg-[#4F6B7A] px-6 py-16 text-white sm:px-8 md:px-10 md:py-24 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-7 border-t border-white/35 pt-7">
          <h2 className="text-[clamp(3rem,7.5vw,7rem)] font-light leading-[1.08] tracking-[-.04em]">{t.create}</h2>
          <Link href="/contact" className="inline-flex min-h-11 items-center gap-4 border-b border-white/60 pb-1 text-xs transition-opacity hover:opacity-70">{t.start}<span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </div>
  );
}
