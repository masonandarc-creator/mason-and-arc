"use client";

import Link from "next/link";
import Reveal from "@/components/animations/Reveal";
import LetsCreateCTA from "@/components/shared/LetsCreateCTA";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { serviceSlugs, servicesContent, type ServiceSlug } from "@/components/services/ServicesHero";

const navigationCopy = {
  en: { back: "All services", capabilities: "Capabilities", for: "Who it is for", deliverables: "Typical deliverables", examples: "Where it can lead", specialist: "Specialist offering", cta: "Start a conversation" },
  ar: { back: "كل الخدمات", capabilities: "القدرات", for: "لمن هذه الخدمة", deliverables: "المخرجات المعتادة", examples: "ما الذي يمكن أن تصنعه", specialist: "خدمة متخصصة", cta: "ابدأ محادثة" },
  it: { back: "Tutti i servizi", capabilities: "Competenze", for: "Per chi", deliverables: "Deliverable tipici", examples: "Dove può portare", specialist: "Offerta specialistica", cta: "Inizia una conversazione" },
} as const;

const paymentCopy = {
  en: {
    label: "Payment structure", heading: "A clear plan. At every stage.",
    note: "Indicative payment schedules for professional fees. Final amounts, milestones and terms are confirmed in the signed proposal or contract.",
    stageLabels: ["Upon appointment", "Design approval", "Final delivery"],
    schedules: [
      { amounts: [40, 30, 30], labels: ["Upon appointment", "Concept approval", "Final design delivery"] },
      { amounts: [50, 30, 20], labels: ["Upon appointment", "Identity approval", "Final delivery"] },
      { amounts: [50, 50], labels: ["Upon appointment", "Final delivery"] },
      { amounts: [40, 30, 30], labels: ["Upon appointment", "Design approval", "Website launch / digital delivery"] },
    ],
    execution: [
      ["Execution only", "Payments linked to agreed construction stages and verified progress."],
      ["Design & execution", "A project-specific payment schedule covering design, procurement and construction, agreed in the contract."],
      ["Site supervision", "Monthly professional fees, agreed according to the supervision scope and duration."],
    ],
    executionLabel: "Additional delivery options",
  },
  ar: {
    label: "نظام الدفع", heading: "خطة واضحة في كل مرحلة.",
    note: "جداول دفع استرشادية للأتعاب المهنية. تُحدد القيم النهائية والمراحل والشروط في العرض أو العقد الموقّع.",
    stageLabels: ["عند التعاقد", "اعتماد التصميم", "التسليم النهائي"],
    schedules: [
      { amounts: [40, 30, 30], labels: ["عند التعاقد", "اعتماد التصميم المبدئي", "تسليم التصميم النهائي"] },
      { amounts: [50, 30, 20], labels: ["عند التعاقد", "اعتماد الهوية", "التسليم النهائي"] },
      { amounts: [50, 50], labels: ["عند التعاقد", "التسليم النهائي"] },
      { amounts: [40, 30, 30], labels: ["عند التعاقد", "اعتماد التصميم", "إطلاق الموقع / التسليم الرقمي"] },
    ],
    execution: [
      ["التنفيذ فقط", "دفعات مرتبطة بمراحل التنفيذ المتفق عليها ونسب الإنجاز المعتمدة."],
      ["التصميم والتنفيذ", "جدول دفع خاص بالمشروع يشمل التصميم والتوريدات والتنفيذ ويُعتمد في العقد."],
      ["الإشراف على التنفيذ", "أتعاب مهنية شهرية وفق نطاق الإشراف ومدته."],
    ],
    executionLabel: "خيارات إضافية لتنفيذ المشروع",
  },
  it: {
    label: "Modalità di pagamento", heading: "Un piano chiaro. In ogni fase.",
    note: "Piani di pagamento indicativi per gli onorari professionali. Importi, scadenze e condizioni definitive sono stabiliti nella proposta o nel contratto sottoscritto.",
    stageLabels: ["Al conferimento", "Approvazione del progetto", "Consegna finale"],
    schedules: [
      { amounts: [40, 30, 30], labels: ["Al conferimento", "Approvazione del concept", "Consegna del progetto finale"] },
      { amounts: [50, 30, 20], labels: ["Al conferimento", "Approvazione dell’identità", "Consegna finale"] },
      { amounts: [50, 50], labels: ["Al conferimento", "Consegna finale"] },
      { amounts: [40, 30, 30], labels: ["Al conferimento", "Approvazione del design", "Lancio del sito / consegna digitale"] },
    ],
    execution: [
      ["Solo realizzazione", "Pagamenti legati alle fasi concordate e allo stato di avanzamento verificato."],
      ["Progettazione e realizzazione", "Un piano specifico per progettazione, forniture e costruzione, definito nel contratto."],
      ["Supervisione in cantiere", "Onorari professionali mensili, concordati in base all’incarico e alla durata."],
    ],
    executionLabel: "Altre modalità di realizzazione",
  },
} as const;

function PaymentStructure({ index }: { index: number }) {
  const { locale } = useLocale();
  const t = paymentCopy[locale];
  const schedule = t.schedules[index];
  if (!schedule) return null;
  const colors = ["#4F6B7A", "#8C9FA9", "#C6CED2"];
  return (
    <section className="bg-[#f8f7f4] px-6 py-16 sm:px-8 md:px-10 md:py-24 lg:px-16">
      <div className="mx-auto grid max-w-[1600px] gap-8 border-t border-neutral-300 pt-7 lg:grid-cols-[120px_minmax(0,1fr)] lg:gap-10">
        <h2 className="text-[10px] font-medium tracking-wide text-neutral-500">{t.label}</h2>
        <div className="max-w-5xl">
          <p className="text-[clamp(2rem,4.5vw,4rem)] font-light leading-[1.15] tracking-[-.03em]">{t.heading}</p>
          <div aria-hidden="true" className="mt-9 flex h-[3px] w-full gap-1 md:mt-12">
            {schedule.amounts.map((amount, i) => <span key={i} style={{ flex: amount, backgroundColor: colors[i] }} />)}
          </div>
          <div className={"mt-6 grid gap-5 " + (schedule.amounts.length === 3 ? "grid-cols-3" : "grid-cols-2")}>
            {schedule.amounts.map((amount, i) => (
              <div key={i}>
                <p dir="ltr" className="text-start text-[clamp(2rem,5vw,4rem)] font-light leading-none tabular-nums tracking-[-.04em] text-[#4F6B7A]">{amount}%</p>
                <p className="mt-3 text-xs leading-5 text-neutral-600 md:text-sm md:leading-6">{schedule.labels[i]}</p>
              </div>
            ))}
          </div>
          {index === 0 && (
            <div className="mt-10 border-t border-neutral-300 pt-6 md:mt-14">
              <h3 className="mb-5 text-xs font-medium text-neutral-500">{t.executionLabel}</h3>
              <div className="divide-y divide-neutral-300 border-y border-neutral-300">
                {t.execution.map(([name, description]) => (
                  <div key={name} className="grid gap-2 py-4 sm:grid-cols-[minmax(0,.65fr)_minmax(0,1.35fr)] sm:gap-6">
                    <h4 className="text-lg font-light leading-snug">{name}</h4>
                    <p className="text-sm leading-6 text-neutral-600">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          <p className="mt-7 max-w-2xl text-xs leading-6 text-neutral-500">{t.note}</p>
        </div>
      </div>
    </section>
  );
}

export default function ServiceDetail({ slug }: { slug: ServiceSlug }) {
  const { locale } = useLocale();
  const index = serviceSlugs.indexOf(slug);
  const service = servicesContent[locale].services[index];
  const copy = navigationCopy[locale];

  return (
    <main className="bg-[#f8f7f4] text-neutral-900">
      <section className="px-6 pb-20 pt-32 sm:px-8 md:px-10 md:pb-28 lg:px-16 lg:pt-40">
        <div className="mx-auto max-w-[1600px]">
          <Link href="/services" className="inline-flex text-[9px] uppercase tracking-[.3em] text-neutral-500 transition hover:text-black">← {copy.back}</Link>
          <div className="mt-16 grid gap-10 lg:grid-cols-[120px_minmax(0,1fr)] lg:gap-10">
            <p className="text-[10px] tracking-[.25em] text-[#4F6B7A]">0{index + 1}</p>
            <div>
              <Reveal>
                <h1 className={`${locale === "ar" ? "text-[clamp(3.3rem,8vw,7rem)]" : "text-[clamp(3.8rem,8vw,7.8rem)]"} max-w-6xl font-extralight leading-[.88] tracking-[-.06em]`}>{service.title}</h1>
              </Reveal>
              <p className="mt-10 max-w-3xl text-xl font-light leading-9 text-neutral-600 md:text-2xl md:leading-10">{service.intro}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-300 px-6 py-20 sm:px-8 md:px-10 md:py-28 lg:px-16">
        <div className="mx-auto grid max-w-[1600px] gap-14 lg:grid-cols-[120px_minmax(0,1fr)] lg:gap-10">
          <p className="text-[9px] uppercase tracking-[.3em] text-neutral-400">{copy.capabilities}</p>
          <ul className="grid gap-x-12 gap-y-5 text-xl font-light leading-8 sm:grid-cols-2 lg:text-2xl">
            {service.capabilities.map((item) => <li key={item} className="border-b border-neutral-300 pb-5">{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="bg-neutral-900 px-6 py-20 text-white sm:px-8 md:px-10 md:py-28 lg:px-16">
        <div className="mx-auto grid max-w-[1600px] gap-px bg-white/15 md:grid-cols-3">
          <DetailBlock label={copy.for} text={service.for} />
          <DetailBlock label={copy.deliverables} text={service.deliverables} />
          <DetailBlock label={copy.examples} text={service.examples} />
        </div>
        <div className="mx-auto mt-16 grid max-w-[1600px] gap-8 border-t border-white/20 pt-10 lg:grid-cols-[120px_minmax(0,1fr)]">
          <p className="text-[9px] uppercase tracking-[.3em] text-white/45">{copy.specialist}</p>
          <p className="max-w-4xl text-2xl font-light leading-9 text-white/80 md:text-4xl md:leading-[1.25]">{service.specialist}</p>
        </div>
      </section>

      <PaymentStructure index={index} />

      <LetsCreateCTA href={`/contact?service=discipline-${index + 1}`} />
    </main>
  );
}

function DetailBlock({ label, text }: { label: string; text: string }) {
  return <div className="bg-neutral-900 p-8 md:p-10"><p className="text-[9px] uppercase tracking-[.3em] text-white/40">{label}</p><p className="mt-8 text-base font-light leading-8 text-white/70">{text}</p></div>;
}
