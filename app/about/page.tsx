"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LetsCreateCTA from "@/components/shared/LetsCreateCTA";
import { useLocale } from "@/components/i18n/LocaleProvider";

gsap.registerPlugin(ScrollTrigger);

const content = {
  en: {
    eyebrow: "About the studio",
    hero1: "One vision.",
    hero2: "Many disciplines.",
    intro: "Mason&Arc is a multidisciplinary design studio in Egypt and an extension of OMAR GROUP S.r.l. in Italy. We bring architecture, interiors, visual identity, visualization and digital experiences together around one clear design vision.",
    storyLabel: "Our story",
    storyTitle: "European roots. A new chapter in Egypt.",
    story: "Our story is rooted in OMAR GROUP S.r.l., an Italian company whose experience dates back to the 2000s. Its European portfolio spans Italy, France, Switzerland, Germany and Monaco, including work on projects involving leading names such as Rinascente, Fincantieri, Zara and Burger King, among others. In 2024, Mason&Arc brought that experience to Egypt, combining European know-how with a contemporary, multidisciplinary approach to design and execution. We continue to build on that foundation today, project by project.",
    heritageTitle: "Rooted in Italy. Continuing in Egypt.",
    heritageCaption: "Our Italian heritage extends beyond design, grounded in years of on-site experience, craftsmanship and execution through OMAR GROUP S.r.l.",
    heritageAlt: "Four OMAR GROUP S.r.l. company vehicles parked along a street.",
    timeline: [
      { year: "2000s", title: "Italy — European roots", description: "The Italian experience behind Mason&Arc takes shape and develops across Europe." },
      { year: "2024", title: "Egypt — Mason&Arc", description: "A new chapter in Egypt, building on the experience of OMAR GROUP S.r.l." },
      { year: "NOW", title: "Continuing the journey", description: "We continue to develop our work in Egypt, bringing design and execution together." },
    ],
    approachLabel: "Our point of view",
    approachTitle: "One idea. Carried through.",
    approach: "We begin with the place, the people and the purpose of a project. Architecture, interiors, identity and communication then develop as related decisions, not separate layers. By connecting creative direction with technical development and execution planning, we aim for work that feels coherent at every scale — designed as one, and built as intended.",
  },
  ar: {
    eyebrow: "عن الاستوديو",
    hero1: "رؤية واحدة.",
    hero2: "وتخصصات متعددة.",
    intro: "Mason&Arc استوديو تصميم متعدد التخصصات في مصر، وهو امتداد لـ OMAR GROUP S.r.l. في إيطاليا. نجمع بين العمارة والتصميم الداخلي والهوية البصرية والتصور المعماري والتجارب الرقمية تحت رؤية تصميمية واحدة متكاملة.",
    storyLabel: "قصتنا",
    storyTitle: "جذور أوروبية. وفصل جديد في مصر.",
    story: "تعود جذورنا إلى شركة OMAR GROUP S.r.l. الإيطالية، التي تمتد خبراتها إلى سنوات الألفينيات. وتشمل مسيرتها أعمالًا في إيطاليا وفرنسا وسويسرا وألمانيا وموناكو، من بينها المشاركة في مشروعات مرتبطة بأسماء عالمية بارزة مثل Rinascente وFincantieri وZara وBurger King، إلى جانب العديد من الأسماء الأخرى. وفي عام ٢٠٢٤، انتقلت هذه الخبرات إلى مصر من خلال Mason&Arc، لتجمع بين الخبرة الأوروبية ورؤية معاصرة متعددة التخصصات في التصميم والتنفيذ. ومنذ ذلك الحين، نواصل تطوير أعمالنا والبناء على هذه الخبرات، مشروعًا بعد آخر.",
    heritageTitle: "جذور في إيطاليا. ومسيرة مستمرة في مصر.",
    heritageCaption: "تمتد جذورنا الإيطالية إلى ما هو أبعد من التصميم، مستندةً إلى سنوات من الخبرة الميدانية والحرفية والتنفيذ من خلال OMAR GROUP S.r.l.",
    heritageAlt: "أربع سيارات تابعة لشركة OMAR GROUP S.r.l. مصطفة في أحد الشوارع.",
    timeline: [
      { year: "الألفينيات", title: "إيطاليا — الجذور الأوروبية", description: "تشكّلت الخبرات الإيطالية التي يستند إليها Mason&Arc وتطوّرت عبر أوروبا." },
      { year: "٢٠٢٤", title: "مصر — Mason&Arc", description: "فصل جديد في مصر يستند إلى خبرات OMAR GROUP S.r.l." },
      { year: "الآن", title: "رحلتنا مستمرة", description: "نواصل تطوير أعمالنا في مصر، مع الربط بين التصميم والتنفيذ." },
    ],
    approachLabel: "وجهة نظرنا",
    approachTitle: "فكرة واحدة. من البداية للنهاية.",
    approach: "نبدأ بفهم المكان واحتياجات مستخدميه والهدف من المشروع. ثم نطوّر العمارة والتصميم الداخلي والهوية وطريقة عرض المشروع باعتبارها قرارات مترابطة، لا مراحل منفصلة. ونسعى إلى وصل التوجّه الإبداعي بالتفاصيل الفنية والتخطيط للتنفيذ، حتى يظل المشروع متسقًا في كل مستوى — يُصمَّم برؤية واحدة ويُنفَّذ كما خُطِّط له.",
  },
  it: {
    eyebrow: "Lo studio",
    hero1: "Una visione.",
    hero2: "Molte discipline.",
    intro: "Mason&Arc è uno studio di progettazione multidisciplinare in Egitto, nato come estensione di OMAR GROUP S.r.l. in Italia. Uniamo architettura, interni, identità visiva, visualizzazione ed esperienze digitali in un’unica visione progettuale.",
    storyLabel: "La nostra storia",
    storyTitle: "Radici europee. Un nuovo capitolo in Egitto.",
    story: "La nostra storia affonda le radici in OMAR GROUP S.r.l., una società italiana con un’esperienza che risale agli anni Duemila. Il suo percorso europeo comprende attività in Italia, Francia, Svizzera, Germania e Monaco, con contributi a progetti legati a realtà di rilievo internazionale come Rinascente, Fincantieri, Zara e Burger King, tra le altre. Nel 2024, Mason&Arc ha portato questa esperienza in Egitto, unendo il know-how europeo a una visione contemporanea e multidisciplinare della progettazione e della realizzazione. Oggi continuiamo a costruire su queste basi, progetto dopo progetto.",
    heritageTitle: "Radici in Italia. Un percorso che continua in Egitto.",
    heritageCaption: "Le nostre radici italiane vanno oltre la progettazione, fondate su anni di esperienza in cantiere, maestria artigianale e realizzazione attraverso OMAR GROUP S.r.l.",
    heritageAlt: "Quattro veicoli aziendali OMAR GROUP S.r.l. parcheggiati lungo una strada.",
    timeline: [
      { year: "Anni 2000", title: "Italia — Radici europee", description: "L’esperienza italiana alla base di Mason&Arc prende forma e si sviluppa in Europa." },
      { year: "2024", title: "Egitto — Mason&Arc", description: "Un nuovo capitolo in Egitto, fondato sull’esperienza di OMAR GROUP S.r.l." },
      { year: "OGGI", title: "Il percorso continua", description: "Continuiamo a sviluppare il nostro lavoro in Egitto, unendo progettazione e realizzazione." },
    ],
    approachLabel: "Il nostro punto di vista",
    approachTitle: "Un'idea, portata fino in fondo.",
    approach: "Partiamo dal luogo, dalle persone e dallo scopo del progetto. Architettura, interni, identità e comunicazione crescono come decisioni connesse, non come livelli separati. Colleghiamo direzione creativa, sviluppo tecnico e pianificazione della realizzazione per mantenere il progetto coerente a ogni scala — progettato come un insieme, realizzato come previsto.",
  },
} as const;

export default function AboutPage() {
  const { locale } = useLocale();
  const copy = content[locale];
  const pageRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!pageRef.current) return;

    const mm = gsap.matchMedia();
    const root = pageRef.current;
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ease = "power3.out";
      const hero = root.querySelector("[data-about-hero]");
      const reveal = (el: Element, delay = 0) => {
        gsap.fromTo(el, { y: 20, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, delay, ease,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      };

      if (hero) {
        const tl = gsap.timeline({ defaults: { ease } });
        tl.fromTo(hero.querySelector("[data-about-line]"), { scaleX: 0 }, { scaleX: 1, duration: 0.85, clearProps: "transform" }, 0)
          .fromTo(hero.querySelector("[data-about-label]"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.55, clearProps: "transform,opacity" }, 0.12)
          .fromTo(hero.querySelectorAll("[data-about-hero-line]"), { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.95, stagger: 0.14, clearProps: "transform,opacity" }, 0.16)
          .fromTo(hero.querySelector("[data-about-intro]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.75, clearProps: "transform,opacity" }, 0.52);
      }

      root.querySelectorAll("[data-about-section]").forEach((section) => {
        const line = section.querySelector("[data-about-line]");
        if (line) gsap.fromTo(line, { scaleX: 0 }, {
          scaleX: 1, duration: 0.85, ease, clearProps: "transform",
          scrollTrigger: { trigger: section, start: "top 85%", once: true },
        });
        section.querySelectorAll("[data-about-reveal]").forEach((el) => reveal(el));
      });

      root.querySelectorAll("[data-about-milestone]").forEach((row) => {
        const items = row.querySelectorAll("[data-about-row-part]");
        const line = row.querySelector("[data-about-row-line]");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: row, start: "top 88%", once: true },
          defaults: { ease },
        });
        tl.fromTo(items, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.72, stagger: 0.1, clearProps: "transform,opacity" }, 0);
        if (line) tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.8, clearProps: "transform" }, 0.08);
      });
    });
    return () => mm.revert();
  }, { scope: pageRef, dependencies: [locale], revertOnUpdate: true });

  const lineOrigin = locale === "ar" ? "origin-right" : "origin-left";

  return (
    <main ref={pageRef} className="bg-[#f8f7f4] text-neutral-900">
      <section data-about-hero className="px-6 pb-24 pt-36 sm:px-8 md:px-10 md:pb-36 md:pt-44 lg:px-16">
        <div className="relative grid gap-10 border-t border-transparent pt-7 lg:grid-cols-[.35fr_1.65fr]">
          <span aria-hidden="true" data-about-line className={`pointer-events-none absolute -top-px inset-x-0 h-px bg-neutral-300 ${lineOrigin}`} />
          <p data-about-label className="text-[9px] uppercase tracking-[.3em] text-neutral-500">{copy.eyebrow}</p>
          <div>
            <h1 className="max-w-6xl text-[clamp(3.8rem,9vw,9rem)] font-light leading-[.91] tracking-[-.055em]">
              <span data-about-hero-line className="block">{copy.hero1}</span>
              <span data-about-hero-line className="block">{copy.hero2}</span>
            </h1>
            <p data-about-intro className="mt-12 max-w-2xl text-base font-light leading-8 text-neutral-600 md:mt-16 md:text-lg">
              {copy.intro}
            </p>
          </div>
        </div>
      </section>

      <section data-about-section className="px-6 py-20 sm:px-8 md:px-10 md:py-28 lg:px-16">
        <div className="relative grid gap-10 border-t border-transparent pt-7 lg:grid-cols-[.35fr_1.65fr]">
          <span aria-hidden="true" data-about-line className={`pointer-events-none absolute -top-px inset-x-0 h-px bg-neutral-300 ${lineOrigin}`} />
          <p data-about-reveal className="text-[9px] uppercase tracking-[.3em] text-neutral-500">{copy.storyLabel}</p>
          <div>
            <h2 data-about-reveal className="max-w-5xl text-[clamp(2.8rem,6vw,6rem)] font-light leading-[.96] tracking-[-.05em]">
              {copy.storyTitle}
            </h2>
            <p data-about-reveal className="mt-9 max-w-2xl text-base font-light leading-8 text-neutral-600">{copy.story}</p>
          </div>
          <figure data-about-reveal dir={locale === "ar" ? "rtl" : "ltr"} className="min-w-0 lg:col-span-2">
            <div className="relative aspect-[1.7/1] overflow-hidden bg-neutral-200 sm:aspect-[2.15/1]">
              <Image
                src="https://d2ol7oe51mr4n9.cloudfront.net/user_3HDVjjdApfFlxvKkHr2XjkIPjln/2dc23c94-a5c7-4913-ba1a-2b58b3637289.jpg"
                alt={copy.heritageAlt}
                fill
                unoptimized
                sizes="(min-width: 1024px) calc(100vw - 128px), calc(100vw - 48px)"
                className="object-cover object-[50%_35%]"
              />
            </div>
            <figcaption className="mt-5 grid gap-3 border-b border-neutral-300 pb-6 lg:grid-cols-[.35fr_1.65fr] lg:gap-10">
              <p className="text-sm font-medium leading-6 text-neutral-800">{copy.heritageTitle}</p>
              <p className="max-w-2xl text-sm font-light leading-7 text-neutral-600">{copy.heritageCaption}</p>
            </figcaption>
          </figure>
          <div className="min-w-0 lg:col-start-2">
            <div className="mt-2 grid gap-0 border-t border-neutral-300 md:mt-4">
              {copy.timeline.map((item) => (
                <div key={item.year} data-about-milestone className="relative grid grid-cols-[85px_minmax(0,1fr)] gap-x-5 gap-y-3 border-b border-transparent py-7 sm:grid-cols-[110px_minmax(0,1fr)] md:gap-x-8 md:py-9">
                  <span aria-hidden="true" data-about-row-line className={`pointer-events-none absolute -bottom-px inset-x-0 h-px bg-neutral-300 ${lineOrigin}`} />
                  <span data-about-row-part className="text-xl font-light tracking-[-.03em] text-[#4F6B7A] md:text-2xl" dir={locale === "ar" ? "rtl" : "ltr"}>{item.year}</span>
                  <div data-about-row-part className="min-w-0">
                    <h3 className="text-lg font-light leading-snug text-neutral-800 md:text-2xl">{item.title}</h3>
                    <p className="mt-3 max-w-2xl text-sm font-light leading-7 text-neutral-500 md:text-base md:leading-8">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section data-about-section className="px-6 py-20 sm:px-8 md:px-10 md:py-28 lg:px-16">
        <div className="relative grid gap-10 border-t border-transparent pt-7 lg:grid-cols-[.35fr_1.65fr]">
          <span aria-hidden="true" data-about-line className={`pointer-events-none absolute -top-px inset-x-0 h-px bg-neutral-300 ${lineOrigin}`} />
          <p data-about-reveal className="text-[9px] uppercase tracking-[.3em] text-neutral-500">{copy.approachLabel}</p>
          <div>
            <h2 data-about-reveal className="max-w-5xl text-[clamp(2.8rem,6vw,6rem)] font-light leading-[.96] tracking-[-.05em]">
              {copy.approachTitle}
            </h2>
            <p data-about-reveal className="mt-9 max-w-2xl text-base font-light leading-8 text-neutral-600">{copy.approach}</p>
          </div>
        </div>
      </section>

      <LetsCreateCTA />
    </main>
  );
}
