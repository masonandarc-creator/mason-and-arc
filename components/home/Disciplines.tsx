"use client";

import Link from "next/link";
import Reveal from "@/components/animations/Reveal";
import { useLocale } from "@/components/i18n/LocaleProvider";

const content = {
  en: {
    label: "What we do",
    title: ["Four practices.", "One point of view."],
    items: [
      ["Architecture & Interiors", "Space / Proportion / Detail"],
      ["Branding & Creative Direction", "Identity / Voice / Character"],
      ["Visualization & Communication", "Image / Motion / Story"],
      ["Digital Experiences", "Interface / Interaction / Craft"],
    ],
  },
  ar: {
    label: "ما نعمل عليه",
    title: ["أربع ممارسات.", "ورؤية واحدة."],
    items: [
      ["العمارة والتصميم الداخلي", "المكان / النِسب / التفاصيل"],
      ["الهوية والتوجيه الإبداعي", "الهوية / الصوت / الشخصية"],
      ["التصور والتواصل", "الصورة / الحركة / الحكاية"],
      ["التجارب الرقمية", "الواجهة / التفاعل / الإتقان"],
    ],
  },
  it: {
    label: "Cosa facciamo",
    title: ["Quattro pratiche.", "Un solo punto di vista."],
    items: [
      ["Architettura & Interni", "Spazio / Proporzione / Dettaglio"],
      ["Branding & Direzione Creativa", "Identità / Voce / Carattere"],
      ["Visualizzazione & Comunicazione", "Immagine / Movimento / Narrazione"],
      ["Esperienze Digitali", "Interfaccia / Interazione / Cura"],
    ],
  },
} as const;

export default function Disciplines() {
  const { locale } = useLocale();
  const copy = content[locale];

  return (
    <section dir={locale === "ar" ? "rtl" : "ltr"} className="bg-[#f8f7f4] px-6 py-14 text-neutral-900 sm:px-8 md:px-10 md:py-20 lg:px-16">
      <div className="grid gap-6 border-t border-neutral-300 pt-6 lg:grid-cols-[.35fr_1.65fr] lg:gap-12">
        <h2 className="text-xs font-normal uppercase tracking-[.25em] text-neutral-500">{copy.label}</h2>
        <div className="border-t border-neutral-300">
          {copy.items.map(([name], index) => (
            <Reveal key={name}>
              <Link href={"/services#discipline-" + (index + 1)} className="group flex min-h-14 items-center justify-between gap-4 border-b border-neutral-300 py-4 transition-opacity hover:opacity-60 md:py-5">
                <h3 className="text-[clamp(1.15rem,2.1vw,1.8rem)] font-light leading-snug">{name}</h3>
                <span aria-hidden="true" className="shrink-0 text-lg text-neutral-500">↗</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
