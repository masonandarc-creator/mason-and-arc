"use client";

import LetsCreateCTA from "@/components/shared/LetsCreateCTA";
import { useLocale } from "@/components/i18n/LocaleProvider";

const content = {
  en: {
    eyebrow: "About the studio",
    hero1: "One vision.",
    hero2: "Many disciplines.",
    intro: "Mason&Arc is a multidisciplinary design studio in Egypt and an extension of OMAR GROUP S.r.l. in Italy. We bring architecture, interiors, visual identity, visualization and digital experiences together around one clear design vision.",
    storyLabel: "Our story",
    storyTitle: "From Italy to Egypt. A continuing story.",
    story: "Our professional roots were shaped in Italy, with experience developing from 2015 and an enduring attention to proportion, material, craft and detail. Mason&Arc grew as an extension of OMAR GROUP S.r.l., carrying that experience and perspective into a new chapter in Egypt in 2024. We have continued our work here ever since, building on our Italian roots while bringing design, communication and execution closer together. The story is still unfolding, and we continue to move it forward.",
    timeline: [
      { year: "2015", title: "Italy — Professional roots", description: "The experience behind our approach develops in Italy, grounded in craft and attention to detail." },
      { year: "2024", title: "Egypt — Mason&Arc", description: "Mason&Arc brings the experience of OMAR GROUP S.r.l. to Egypt as a continuation of the journey." },
      { year: "NOW", title: "Continuing the journey", description: "We keep developing our work in Egypt, connected to our Italian roots and focused on what comes next." },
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
    storyTitle: "من إيطاليا إلى مصر. حكاية مستمرة.",
    story: "بدأت جذور خبرتنا المهنية في إيطاليا، وتطوّرت منذ عام ٢٠١٥ مع اهتمام بالنسب والخامات وجودة التنفيذ ودقة التفاصيل. وجاء Mason&Arc امتدادًا لـ OMAR GROUP S.r.l.، لينقل هذه الخبرات والرؤية إلى مرحلة جديدة في مصر بدأت عام ٢٠٢٤. ومن وقتها وإحنا مكملين شغلنا وتطويره في مصر، مع الحفاظ على ارتباطنا بجذورنا الإيطالية، والعمل على ربط التصميم والتواصل البصري ومتطلبات التنفيذ في مسار واحد. رحلتنا مستمرة، وكل مشروع جديد هو خطوة فيها.",
    timeline: [
      { year: "٢٠١٥", title: "إيطاليا — الجذور المهنية", description: "تكوّنت الخبرة التي يستند إليها منهجنا، مع اهتمام بالحرفة والتفاصيل." },
      { year: "٢٠٢٤", title: "مصر — Mason&Arc", description: "امتداد خبرات OMAR GROUP S.r.l. من إيطاليا إلى مصر من خلال Mason&Arc." },
      { year: "الآن", title: "رحلتنا مستمرة", description: "نواصل تطوير أعمالنا في مصر، مع الحفاظ على ارتباطنا بجذورنا في إيطاليا." },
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
    storyTitle: "Dall’Italia all’Egitto. Una storia che continua.",
    story: "Le nostre radici professionali si sono sviluppate in Italia a partire dal 2015, con attenzione alle proporzioni, ai materiali, all’artigianalità e ai dettagli. Mason&Arc nasce come estensione di OMAR GROUP S.r.l., portando questa esperienza e questa visione in un nuovo capitolo in Egitto, iniziato nel 2024. Da allora continuiamo a lavorare e a crescere in Egitto, mantenendo vivo il legame con le nostre origini italiane e avvicinando progettazione, comunicazione e realizzazione. È un percorso che continua, progetto dopo progetto.",
    timeline: [
      { year: "2015", title: "Italia — Le radici professionali", description: "Si sviluppa l’esperienza alla base del nostro approccio, con attenzione alla qualità e ai dettagli." },
      { year: "2024", title: "Egitto — Mason&Arc", description: "L’esperienza di OMAR GROUP S.r.l. arriva in Egitto attraverso Mason&Arc." },
      { year: "OGGI", title: "Il percorso continua", description: "Continuiamo a sviluppare il nostro lavoro in Egitto, mantenendo il legame con le nostre radici italiane." },
    ],
    approachLabel: "Il nostro punto di vista",
    approachTitle: "Un'idea, portata fino in fondo.",
    approach: "Partiamo dal luogo, dalle persone e dallo scopo del progetto. Architettura, interni, identità e comunicazione crescono come decisioni connesse, non come livelli separati. Colleghiamo direzione creativa, sviluppo tecnico e pianificazione della realizzazione per mantenere il progetto coerente a ogni scala — progettato come un insieme, realizzato come previsto.",
  },
} as const;

export default function AboutPage() {
  const { locale } = useLocale();
  const copy = content[locale];

  return (
    <main className="bg-[#f8f7f4] text-neutral-900">
      <section className="px-6 pb-24 pt-36 sm:px-8 md:px-10 md:pb-36 md:pt-44 lg:px-16">
        <div className="grid gap-10 border-t border-neutral-300 pt-7 lg:grid-cols-[.35fr_1.65fr]">
          <p className="text-[9px] uppercase tracking-[.3em] text-neutral-500">{copy.eyebrow}</p>
          <div>
            <h1 className="max-w-6xl text-[clamp(3.8rem,9vw,9rem)] font-light leading-[.91] tracking-[-.055em]">
              <span className="block">{copy.hero1}</span>
              <span className="block">{copy.hero2}</span>
            </h1>
            <p className="mt-12 max-w-2xl text-base font-light leading-8 text-neutral-600 md:mt-16 md:text-lg">
              {copy.intro}
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:px-8 md:px-10 md:py-28 lg:px-16">
        <div className="grid gap-10 border-t border-neutral-300 pt-7 lg:grid-cols-[.35fr_1.65fr]">
          <p className="text-[9px] uppercase tracking-[.3em] text-neutral-500">{copy.storyLabel}</p>
          <div>
            <h2 className="max-w-5xl text-[clamp(2.8rem,6vw,6rem)] font-light leading-[.96] tracking-[-.05em]">
              {copy.storyTitle}
            </h2>
            <p className="mt-9 max-w-2xl text-base font-light leading-8 text-neutral-600">{copy.story}</p>
            <div className="mt-14 grid gap-0 border-t border-neutral-300 md:mt-20">
              {copy.timeline.map((item) => (
                <div key={item.year} className="grid grid-cols-[85px_minmax(0,1fr)] gap-x-5 gap-y-3 border-b border-neutral-300 py-7 sm:grid-cols-[110px_minmax(0,1fr)] md:gap-x-8 md:py-9">
                  <span className="text-xl font-light tracking-[-.03em] text-[#4F6B7A] md:text-2xl" dir={locale === "ar" ? "rtl" : "ltr"}>{item.year}</span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-light leading-snug text-neutral-800 md:text-2xl">{item.title}</h3>
                    <p className="mt-3 max-w-2xl text-sm font-light leading-7 text-neutral-500 md:text-base md:leading-8">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:px-8 md:px-10 md:py-28 lg:px-16">
        <div className="grid gap-10 border-t border-neutral-300 pt-7 lg:grid-cols-[.35fr_1.65fr]">
          <p className="text-[9px] uppercase tracking-[.3em] text-neutral-500">{copy.approachLabel}</p>
          <div>
            <h2 className="max-w-5xl text-[clamp(2.8rem,6vw,6rem)] font-light leading-[.96] tracking-[-.05em]">
              {copy.approachTitle}
            </h2>
            <p className="mt-9 max-w-2xl text-base font-light leading-8 text-neutral-600">{copy.approach}</p>
          </div>
        </div>
      </section>

      <LetsCreateCTA />
    </main>
  );
}
