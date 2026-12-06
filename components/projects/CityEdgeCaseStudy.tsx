"use client";

import Image from "next/image";
import Link from "next/link";
import LetsCreateCTA from "@/components/shared/LetsCreateCTA";
import { localizedText, localizedYear, projectCopy, useLocale } from "@/components/i18n/LocaleProvider";
import type { WebsiteProject } from "@/lib/server/websiteProjects";

const editorialCopy = {
  en: {
    back: "All projects",
    selected: "Selected work / Architecture",
    overviewLabel: "01 / The project",
    overviewTitle: "Architecture, considered as a whole.",
    type: "Discipline",
    place: "Location",
    period: "Timeline",
    conceptLabel: "02 / The concept",
    conceptTitle: "One coherent architectural language.",
    conceptFallback: "From circulation and program to the expression of the façade.",
    board: "Concept development",
    openImage: "Open full-size concept board",
    strategyLabel: "Spatial strategy",
    scopeLabel: "03 / The scope",
    scopeTitle: "From concept to detail.",
    supervisionLabel: "Execution supervision",
    extraLabel: "Project imagery",
  },
  ar: {
    back: "كل المشروعات",
    selected: "أعمال مختارة / العمارة",
    overviewLabel: "٠١ / المشروع",
    overviewTitle: "عمارة تُصمَّم كفكرة متكاملة.",
    type: "التخصص",
    place: "الموقع",
    period: "المدة الزمنية",
    conceptLabel: "٠٢ / الفكرة",
    conceptTitle: "لغة معمارية واحدة.",
    conceptFallback: "من تنظيم الحركة والبرنامج إلى التعبير المعماري للواجهة.",
    board: "تطوير الفكرة التصميمية",
    openImage: "افتح لوحة الفكرة بالحجم الكامل",
    strategyLabel: "التنظيم المكاني",
    scopeLabel: "٠٣ / نطاق العمل",
    scopeTitle: "من الفكرة إلى التفاصيل.",
    supervisionLabel: "الإشراف على التنفيذ",
    extraLabel: "صور المشروع",
  },
  it: {
    back: "Tutti i progetti",
    selected: "Lavori selezionati / Architettura",
    overviewLabel: "01 / Il progetto",
    overviewTitle: "Architettura pensata come un insieme.",
    type: "Disciplina",
    place: "Luogo",
    period: "Periodo",
    conceptLabel: "02 / Il concept",
    conceptTitle: "Un linguaggio architettonico coerente.",
    conceptFallback: "Dalla circolazione e dal programma all'espressione della facciata.",
    board: "Sviluppo del concept",
    openImage: "Apri la tavola a grandezza naturale",
    strategyLabel: "Strategia spaziale",
    scopeLabel: "03 / Ambito",
    scopeTitle: "Dall'idea al dettaglio.",
    supervisionLabel: "Supervisione della realizzazione",
    extraLabel: "Immagini del progetto",
  },
} as const;

export default function CityEdgeCaseStudy({ project }: { project: WebsiteProject }) {
  const { locale } = useLocale();
  const copy = editorialCopy[locale];
  const translated = projectCopy(project, locale);
  const sections = project.content_sections.filter((section) => section.is_visible);
  const concept = sections.find((section) => section.id === "concept");
  const program = sections.find((section) => section.id === "program");
  const scope = sections.find((section) => section.id === "scope");
  const supervision = sections.find((section) => section.id === "execution-supervision");
  const board = concept?.images.find((image) => image.layout === "drawing") || concept?.images[0];
  const conceptBody = concept ? localizedText(concept.body, locale) : "";
  const programBody = program ? localizedText(program.body, locale) : "";
  const supervisionBody = supervision ? localizedText(supervision.body, locale) : "";
  const scopeItems = scope ? localizedText(scope.body, locale).split(/\r?\n/).map((line) => line.trim()).filter(Boolean) : [];
  const designScope = scopeItems.filter((item) => !/supervision|supervisione|الإشراف/i.test(item));
  const gallery = [...new Set(project.gallery)].filter((src) => src && src !== project.image_url && src !== board?.image_url);
  const titleClass = locale === "ar"
    ? "font-[var(--font-arabic)] font-light leading-[1.2] tracking-normal"
    : "font-[var(--font-body)] font-light leading-[.99] tracking-[-.055em]";

  return (
    <main dir={locale === "ar" ? "rtl" : "ltr"} className="min-w-0 overflow-x-clip bg-[#f8f7f4] text-neutral-900">
      <section className="px-6 pb-16 pt-32 sm:px-8 md:px-10 md:pb-24 md:pt-40 lg:px-16">
        <Link href="/projects" className="inline-flex min-h-11 items-center gap-3 text-xs text-neutral-600 hover:text-black">
          <span aria-hidden="true">{locale === "ar" ? "→" : "←"}</span> {copy.back}
        </Link>
        <div className="mt-8 grid gap-9 border-t border-neutral-300 pt-7 lg:grid-cols-2 lg:items-start lg:gap-16">
          <div className="min-w-0">
            <p className="text-[10px] tracking-wide text-[#4F6B7A]">{copy.selected}</p>
            <h1 className="mt-6 break-words text-[clamp(2.8rem,6vw,6.5rem)] font-light leading-[1.05] tracking-[-.045em]">{translated.title}</h1>
            <p className="mt-6 text-sm text-neutral-600">{copy.overviewTitle}</p>
            <p className="mt-8 max-w-2xl text-lg font-light leading-8 text-neutral-600">{translated.description}</p>
            <dl className="mt-10 border-t border-neutral-300">
              {[
                [copy.place, translated.location],
                [copy.type, translated.category],
                [copy.period, localizedYear(project.year, locale)],
              ].map(([label, value]) => (
                <div key={label} className="grid grid-cols-[minmax(90px,.42fr)_minmax(0,1fr)] gap-4 border-b border-neutral-300 py-4">
                  <dt className="text-xs font-medium text-[#4F6B7A]">{label}</dt>
                  <dd className="text-sm leading-6 text-neutral-700">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <a href={project.image_url} target="_blank" rel="noopener noreferrer" className="block cursor-zoom-in">
            <div className="relative aspect-square overflow-hidden bg-neutral-200">
              <Image src={project.image_url} alt={translated.title} fill priority unoptimized sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </a>
        </div>
      </section>

      <section className="px-6 pb-20 sm:px-8 md:px-10 md:pb-28 lg:px-16">
        <div className="grid gap-9 border-t border-neutral-400/50 pt-7 lg:grid-cols-[.34fr_1.66fr] lg:gap-12">
          <p className="text-[10px] tracking-[.16em] text-neutral-500">{copy.conceptLabel}</p>
          <div>
            <h2 className={titleClass + " max-w-5xl text-[clamp(2rem,4vw,4rem)]"}>{copy.conceptTitle}</h2>
            <p className="mt-9 max-w-2xl text-base font-light leading-8 text-neutral-600 md:mt-12">
              {conceptBody || copy.conceptFallback}
            </p>
          </div>
        </div>
        {board && (
          <figure className="-mx-6 mt-16 sm:-mx-8 md:-mx-10 md:mt-24 lg:-mx-16">
            <a href={board.image_url} target="_blank" rel="noopener noreferrer" aria-label={copy.openImage} className="block cursor-zoom-in">
              <Image
                src={board.image_url}
                alt={localizedText(board.alt_text, locale) || copy.board}
                width={1349}
                height={1024}
                unoptimized
                sizes="100vw"
                className="h-auto w-full object-contain"
              />
            </a>
            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-4 px-6 text-[10px] leading-5 tracking-[.08em] text-neutral-500 sm:px-8 md:px-10 lg:px-16">
              <span>{localizedText(board.caption, locale) || copy.board}</span>
              <span>{copy.openImage} ↗</span>
            </figcaption>
          </figure>
        )}
        {programBody && (
          <div className="mt-16 grid gap-8 border-t border-neutral-300 pt-7 lg:grid-cols-[.34fr_1.66fr] lg:gap-12">
            <p className="text-[10px] tracking-[.16em] text-neutral-500">{copy.strategyLabel}</p>
            <p className="max-w-3xl text-lg font-light leading-8 md:text-2xl md:leading-10">{programBody}</p>
          </div>
        )}
      </section>

      <section className="px-6 pb-20 sm:px-8 md:px-10 md:pb-28 lg:px-16">
        <div className="grid gap-9 border-t border-neutral-300 pt-7 lg:grid-cols-[.34fr_1.66fr] lg:gap-12">
          <p className="text-[10px] tracking-[.16em] text-neutral-500">{copy.scopeLabel}</p>
          <div>
            <h2 className={titleClass + " max-w-5xl text-[clamp(2rem,4vw,4rem)]"}>{copy.scopeTitle}</h2>
            {designScope.length > 0 && (
              <ol className="mt-14 border-t border-neutral-300 md:mt-20">
                {designScope.map((item, index) => (
                  <li key={item} className="grid grid-cols-[45px_1fr] items-baseline gap-4 border-b border-neutral-300 py-6 md:grid-cols-[75px_1fr] md:py-8">
                    <span className="text-[10px] tabular-nums tracking-[.16em] text-[#4F6B7A]">{String(index + 1).padStart(2, "0")}</span>
                    <span className="text-xl font-light leading-8 md:text-[clamp(1.6rem,3vw,2.8rem)] md:leading-[1.3]">{item}</span>
                  </li>
                ))}
              </ol>
            )}
            {supervisionBody && (
              <div className="mt-14 grid gap-6 border-t border-neutral-300 pt-7 sm:grid-cols-[.5fr_1.5fr] md:mt-20">
                <p className="text-[10px] tracking-[.12em] text-[#4F6B7A]">{copy.supervisionLabel}</p>
                <p className="max-w-2xl text-base font-light leading-8 text-neutral-600">{supervisionBody}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="px-6 pb-20 sm:px-8 md:px-10 md:pb-28 lg:px-16">
          <p className="border-t border-neutral-300 pt-7 text-[10px] tracking-[.16em] text-neutral-500">{copy.extraLabel}</p>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {gallery.map((src, index) => (
              <a key={src} href={src} target="_blank" rel="noopener noreferrer" className={(index === 0 && gallery.length % 2 === 1 ? "md:col-span-2 " : "") + "group relative block aspect-[4/3] overflow-hidden bg-neutral-300"}>
                <Image src={src} alt={translated.title + " — " + String(index + 1)} fill unoptimized sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.025]" />
              </a>
            ))}
          </div>
        </section>
      )}

      <LetsCreateCTA variant="project" backToProjects />
    </main>
  );
}
