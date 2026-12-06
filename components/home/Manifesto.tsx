"use client";

import Link from "next/link";
import Reveal from "../animations/Reveal";
import GoldenRatio from "./GoldenRatio";
import { useLocale } from "@/components/i18n/LocaleProvider";

const content = {
  en: {
    line1: "One idea.",
    line2: "Many expressions.",
    intro: "Space, identity, image and digital experience — brought together by one clear point of view.",
    link: "Explore the studio",
  },
  ar: {
    line1: "فكرة واحدة.",
    line2: "تعبيرات متعددة.",
    intro: "المكان والهوية والصورة والتجربة الرقمية، كلها تتكامل حول رؤية تصميمية واحدة.",
    link: "اكتشف الاستوديو",
  },
  it: {
    line1: "Un’idea.",
    line2: "Molte espressioni.",
    intro: "Spazi, identità, immagini ed esperienze digitali, uniti da una visione chiara.",
    link: "Scopri lo studio",
  },
} as const;

export default function Manifesto() {
  const { locale, copy } = useLocale();
  const text = content[locale];

  return (
    <>
    <GoldenRatio />
    <section dir={locale === "ar" ? "rtl" : "ltr"} className="bg-[#f8f7f4] px-6 py-14 text-neutral-900 sm:px-8 md:px-10 md:py-20 lg:px-16">
      <div className="grid gap-5 border-t border-neutral-300 pt-6 lg:grid-cols-[.35fr_1.65fr] lg:gap-12">
        <p className="text-[10px] uppercase tracking-[.25em] text-neutral-500">{copy.philosophyLabel}</p>
        <Reveal>
          <h2 className="max-w-4xl text-[clamp(2rem,4vw,4rem)] font-light leading-[1.08] tracking-[-.035em]">{text.line1} {text.line2}</h2>
          <p className="mt-5 max-w-xl text-sm font-light leading-7 text-neutral-600 md:text-base">{text.intro}</p>
          <Link href="/about" className="mt-5 inline-flex min-h-11 items-center gap-3 text-xs text-neutral-800 transition-opacity hover:opacity-60">{text.link} <span aria-hidden="true">↗</span></Link>
        </Reveal>
      </div>
    </section>
    </>
  );
}
