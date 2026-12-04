"use client";
import Image from "next/image";
import Link from "next/link";
import LetsCreateCTA from "@/components/shared/LetsCreateCTA";
import { projectCopy, useLocale } from "@/components/i18n/LocaleProvider";
import { primaPhotos, primaGroups } from "@/lib/data/norwegianPrimaProject";
import type { WebsiteProject } from "@/lib/server/websiteProjects";

const content = {
  "en": {
    "archive": "From our project archives.",
    "back": "All projects",
    "heritage": "Italian execution heritage · OMAR GROUP S.r.l.",
    "location": "Location",
    "shipbuilder": "Shipbuilder",
    "sector": "Sector",
    "scope": "Scope",
    "execution": "Execution",
    "date": "July 2022",
    "sectorValue": "Marine interiors",
    "scopeValue": "Selected restaurant, Starbucks, jewelry retail and elevator-lobby finishes; ceiling works.",
    "titles": {
      "hospitality": "Hospitality & dining",
      "public": "Public spaces & craftsmanship",
      "retail": "Luxury retail & execution",
      "reference": "Reference views",
      "editorial": "Editorial visualizations"
    },
    "descs": {
      "hospitality": "Archive photographs of selected dining and hospitality spaces during fit-out.",
      "public": "On-site views of architectural details, ceiling systems, lighting and finishing works.",
      "retail": "Selected site photographs documenting retail fit-out and material detailing.",
      "reference": "Supplied contextual and reference imagery, including possible renderings; not presented as our own original site photography or evidence of additional scope.",
      "editorial": "Selected completion visuals are AI-assisted reconstructions based on original construction photographs. The edited worker image also contains AI-assisted lettering. These images illustrate the spaces and are not documentary photographs of the completed works."
    }
  },
  "ar": {
    "archive": "من أرشيف مشروعاتنا.",
    "back": "كل المشروعات",
    "heritage": "إرثنا الإيطالي في التنفيذ · OMAR GROUP S.r.l.",
    "location": "الموقع",
    "shipbuilder": "الشركة المصنّعة للسفينة",
    "sector": "القطاع",
    "scope": "نطاق العمل",
    "execution": "التنفيذ",
    "date": "يوليو ٢٠٢٢",
    "sectorValue": "الديكورات البحرية",
    "scopeValue": "تشطيبات مختارة للمطاعم وستاربكس ومتاجر المجوهرات وردهات المصاعد وأعمال الأسقف.",
    "titles": {
      "hospitality": "الضيافة والمطاعم",
      "public": "المساحات العامة والحرفية",
      "retail": "التجزئة الفاخرة والتنفيذ",
      "reference": "الصور المرجعية",
      "editorial": "التصورات التحريرية"
    },
    "descs": {
      "hospitality": "صور أرشيفية لمساحات مختارة من المطاعم والضيافة أثناء التنفيذ.",
      "public": "صور الموقع والتفاصيل المعمارية وأنظمة الأسقف والإضاءة والتشطيبات.",
      "retail": "صور مختارة من الموقع توثّق تجهيز المحلات وتفاصيل الخامات.",
      "reference": "صور سياقية ومرجعية مقدمة للمشروع، وقد تشمل تصورات رقمية؛ لا تُعرض باعتبارها صورنا الأصلية للموقع أو إثباتًا لنطاق أعمال إضافي.",
      "editorial": "تصورات مختارة للنتيجة النهائية أُعيد بناؤها بمساعدة الذكاء الاصطناعي استنادًا إلى صور التنفيذ الأصلية. وتتضمن صورة العامل المعدّلة كتابة بمساعدة الذكاء الاصطناعي. هذه الصور توضيحية وليست توثيقًا فوتوغرافيًا للأعمال المكتملة."
    }
  },
  "it": {
    "archive": "Dal nostro archivio progetti.",
    "back": "Tutti i progetti",
    "heritage": "Esperienza italiana nella realizzazione · OMAR GROUP S.r.l.",
    "location": "Località",
    "shipbuilder": "Costruttore navale",
    "sector": "Settore",
    "scope": "Ambito dei lavori",
    "execution": "Realizzazione",
    "date": "Luglio 2022",
    "sectorValue": "Interni navali",
    "scopeValue": "Finiture selezionate di ristoranti, Starbucks, gioiellerie e atri ascensori; lavori ai soffitti.",
    "titles": {
      "hospitality": "Ospitalità e ristorazione",
      "public": "Spazi pubblici e maestria",
      "retail": "Retail di lusso e realizzazione",
      "reference": "Viste di riferimento",
      "editorial": "Visualizzazioni editoriali"
    },
    "descs": {
      "hospitality": "Fotografie d’archivio di spazi selezionati della ristorazione durante l’allestimento.",
      "public": "Viste di cantiere di dettagli architettonici, soffitti, illuminazione e finiture.",
      "retail": "Fotografie selezionate di cantiere dell’allestimento retail e dei materiali.",
      "reference": "Immagini contestuali e di riferimento fornite, che possono includere rendering; non presentate come fotografie originali di cantiere o prova di ulteriori lavori.",
      "editorial": "Visualizzazioni selezionate ricostruite con l’ausilio dell’IA a partire dalle fotografie originali di cantiere. Anche la scritta nella foto modificata dell’operatore è assistita da IA. Sono immagini illustrative, non fotografie documentarie delle opere completate."
    }
  }
} as const;

export default function NorwegianPrimaCaseStudy({ project }: { project: WebsiteProject }) {
  const { locale } = useLocale();
  const t = content[locale];
  const translated = projectCopy(project, locale);
  const facts = [[t.location,translated.location],[t.shipbuilder,"Fincantieri"],[t.sector,t.sectorValue],[t.scope,t.scopeValue],[t.execution,t.date]];
  return (
    <main className="min-w-0 bg-[#f8f7f4] text-neutral-900">
      <section className="px-6 pb-16 pt-32 sm:px-8 md:px-10 md:pb-24 md:pt-40 lg:px-16">
        <Link href="/projects" className="inline-flex min-h-11 items-center gap-3 text-xs text-neutral-600 hover:text-black">{locale === "ar" ? "→" : "←"} {t.back}</Link>
        <div className="mt-8 grid gap-9 border-t border-neutral-300 pt-7 lg:grid-cols-2 lg:items-start lg:gap-16">
          <div className="min-w-0">
            <p className="text-[10px] tracking-wide text-[#4F6B7A]">{t.archive}</p>
            <h1 className="mt-6 break-words text-[clamp(2.8rem,6vw,6.5rem)] font-light leading-[1.05] tracking-[-.045em]">{translated.title}</h1>
            <p className="mt-6 text-sm text-neutral-600">{t.heritage}</p>
            <p className="mt-8 max-w-2xl text-lg font-light leading-8 text-neutral-600">{translated.description}</p>
            <dl className="mt-10 border-t border-neutral-300">{facts.map(([label,value]) => <div key={label} className="grid grid-cols-[minmax(90px,.42fr)_minmax(0,1fr)] gap-4 border-b border-neutral-300 py-4"><dt className="text-xs font-medium text-[#4F6B7A]">{label}</dt><dd className="text-sm leading-6 text-neutral-700">{value}</dd></div>)}</dl>
          </div>
          <figure className="min-w-0">
            <a href={project.image_url} target="_blank" rel="noopener noreferrer" className="block cursor-zoom-in"><div className="relative aspect-square overflow-hidden bg-neutral-200"><Image src={project.image_url} alt={primaPhotos[7].caption[locale]} fill priority unoptimized sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" /></div></a>
            <figcaption className="mt-3 text-xs leading-5 text-neutral-500">{primaPhotos[7].caption[locale]}</figcaption>
          </figure>
        </div>
      </section>
      {primaGroups.map((group) => <section key={group.key} className="px-6 pb-20 sm:px-8 md:px-10 md:pb-28 lg:px-16">
        <h2 className="border-t border-neutral-300 pt-7 text-[clamp(2rem,4vw,4rem)] font-light leading-[1.12] tracking-[-.04em]">{t.titles[group.key]}</h2>
        <p className="mt-5 max-w-3xl text-sm leading-7 text-neutral-600 md:text-base">{t.descs[group.key]}</p>
        <div className="mt-8 grid grid-cols-2 items-start gap-x-3 gap-y-7 sm:gap-6 lg:grid-cols-3 lg:gap-y-10">
          {group.numbers.map(number => { const photo = primaPhotos[number-1]; return <figure key={photo.number} className="min-w-0">
            <a href={photo.url} target="_blank" rel="noopener noreferrer" className="block cursor-zoom-in"><div className="relative aspect-[4/3] overflow-hidden bg-neutral-100"><Image src={photo.url} alt={photo.caption[locale]} fill unoptimized loading="lazy" sizes="(min-width:1024px) 33vw, 50vw" className="object-contain" /></div></a>
            <figcaption className="mt-2 text-[11px] leading-5 text-neutral-500 sm:text-xs">{photo.caption[locale]}</figcaption>
          </figure>; })}
        </div>
      </section>)}
      <LetsCreateCTA variant="project" backToProjects />
    </main>
  );
}
