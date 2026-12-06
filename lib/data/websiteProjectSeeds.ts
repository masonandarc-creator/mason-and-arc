import type { WebsiteProject, WebsiteProjectSection, LocalizedText, WebsiteCMS } from "@/lib/server/websiteProjects";
import { douglasProject } from "./douglasProject";
import { norwegianPrimaProject, primaGroups, primaPhotos } from "./norwegianPrimaProject";
import { rinascenteProject, rinascentePhotos } from "./rinascenteProject";
const douglas = {
  en: {
    archive: "From our project archives.",
    heritage: "Italian execution heritage · OMAR GROUP S.r.l.",
    back: "All projects",
    location: "Location", sector: "Sector", area: "Area", scope: "Scope", timeline: "Project timeline",
    locationValue: "Via Torino 36, Milan, Italy", sectorValue: "Luxury Retail", areaValue: "600 m²",
    scopeValue: "Complete interior fit-out, partitions, ceilings, flooring, finishes & furniture installation support.",
    timelineValue: "May–September 2023",
    interior: "The completed interiors.", details: "Attention to detail.", execution: "During execution.",
    executionIntro: "Execution progress documenting partition works, ceiling systems, MEP coordination, gypsum board installation, and storefront preparation during the Douglas fit-out in Milan.",
    captions: ["Retail interior", "Beauty retail floor", "Staircase and finishes", "Flooring and partition works", "On-site installation", "Metal stud partition framing", "Suspended ceiling framework", "Retail floor and ceiling works", "Gypsum board joint finishing", "Corridor lining and ceiling works", "Column cladding and service coordination", "Entrance preparation", "Storefront from inside during fit-out"],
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
    executionIntro: "توثيق مراحل التنفيذ بالموقع، بما يشمل أعمال القواطع، وأنظمة الأسقف، وتنسيق الأعمال الكهروميكانيكية، وتركيب ألواح الجبس، وتجهيز واجهة المحل من الداخل.",
    captions: ["المساحة الداخلية للمحل", "منطقة عرض منتجات التجميل", "السلم والتشطيبات", "أعمال الأرضيات والقواطع", "أعمال التركيب بالموقع", "الهيكل المعدني للقواطع", "الهيكل المعدني للأسقف المعلقة", "أعمال الأسقف ومساحة العرض", "معالجة فواصل ألواح الجبس", "أعمال تكسية الممر والأسقف", "تكسية الأعمدة وتنسيق التمديدات", "تجهيز منطقة المدخل", "واجهة المحل من الداخل أثناء التنفيذ"],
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
    executionIntro: "Documentazione delle fasi di realizzazione del negozio Douglas a Milano: partizioni, controsoffitti, coordinamento impiantistico, posa del cartongesso e preparazione della vetrina.",
    captions: ["Interni del negozio", "Area espositiva beauty", "Scala e finiture", "Pavimenti e partizioni", "Posa in cantiere", "Orditura metallica delle partizioni", "Struttura dei controsoffitti", "Area vendita e lavori a soffitto", "Stuccatura dei giunti del cartongesso", "Rivestimenti del corridoio e controsoffitti", "Rivestimento dei pilastri e coordinamento impiantistico", "Preparazione dell’ingresso", "Vetrina dall’interno durante i lavori"],
  },
} as const;
const prima = {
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
      "reference": "Project context",
      "editorial": "Interior studies"
    },
    "descs": {
      "hospitality": "Archive photographs of selected dining and hospitality spaces during fit-out.",
      "public": "On-site views of architectural details, ceiling systems, lighting and finishing works.",
      "retail": "Selected site photographs documenting retail fit-out and material detailing.",
      "reference": "Selected views of the spaces aboard Norwegian Prima.",
      "editorial": ""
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
      "reference": "مساحات السفينة",
      "editorial": "تصورات المساحات الداخلية"
    },
    "descs": {
      "hospitality": "صور أرشيفية لمساحات مختارة من المطاعم والضيافة أثناء التنفيذ.",
      "public": "صور الموقع والتفاصيل المعمارية وأنظمة الأسقف والإضاءة والتشطيبات.",
      "retail": "صور مختارة من الموقع توثّق تجهيز المحلات وتفاصيل الخامات.",
      "reference": "مشاهد مختارة من المساحات على متن Norwegian Prima.",
      "editorial": ""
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
      "reference": "Spazi della nave",
      "editorial": "Studi degli interni"
    },
    "descs": {
      "hospitality": "Fotografie d’archivio di spazi selezionati della ristorazione durante l’allestimento.",
      "public": "Viste di cantiere di dettagli architettonici, soffitti, illuminazione e finiture.",
      "retail": "Fotografie selezionate di cantiere dell’allestimento retail e dei materiali.",
      "reference": "Viste selezionate degli spazi a bordo di Norwegian Prima.",
      "editorial": ""
    }
  }
} as const;
const rina = {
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
const nova = {
  en: {
    index: "Case study / 001",
    collaboration: "Integrated collaboration",
    discipline: "Identity · Digital · Architecture · Interiors · Delivery",
    status: "Collaboration in progress",
    subtitle: "A company identity, a digital presence and a wider design-to-delivery partnership — developed through one coordinated point of view.",
    locationLabel: "Location",
    sectorLabel: "Sector",
    location: "Egypt",
    sector: "Construction & real estate",
    overviewLabel: "01 / The collaboration",
    overviewTitle: "One partner. Across disciplines.",
    overview: "NOVA HILLS PRIME is a construction and real estate development business in Egypt. Mason&Arc’s collaboration spans brand identity, website design and development, architectural design, interiors and execution. The identity and website shown here are completed design work; architectural and on-site delivery will be documented as verified material becomes available.",
    scopeLabel: "02 / Our role",
    scopeTitle: "One connected scope.",
    stages: [
      ["01", "Brand identity", "Identity direction and consistent brand applications.", "Identity direction"],
      ["02", "Website & digital", "Bilingual experience, responsive design and implementation.", "Live website"],
      ["03", "Architecture", "Architectural concept, planning and design development.", "In progress"],
      ["04", "Interiors", "Interior architecture, material thinking and detailing.", "In progress"],
      ["05", "Execution", "Delivery coordination, construction and site execution.", "In progress"],
    ],
    proof: "The scope describes the collaboration, not unverified completion. Built-work photography and construction results will only be published after documentation and approval.",
    viewSite: "Visit the NOVA HILLS PRIME website",
    back: "All projects",
    nextLabel: "Have a project in mind?",
    nextTitle: "Let’s create.",
    nextAction: "Start a conversation",
    visualCaption: "NOVA HILLS PRIME — identity system and digital experience."
  },
  ar: {
    index: "دراسة حالة / ٠٠١",
    collaboration: "تعاون متكامل",
    discipline: "الهوية · الموقع · العمارة · التصميم الداخلي · التنفيذ",
    status: "التعاون مستمر",
    subtitle: "هوية شركة وحضور رقمي وشراكة أوسع من التصميم إلى التنفيذ، برؤية واحدة وتنسيق متكامل.",
    locationLabel: "الموقع",
    sectorLabel: "القطاع",
    location: "مصر",
    sector: "المقاولات والتطوير العقاري",
    overviewLabel: "٠١ / التعاون",
    overviewTitle: "شريك واحد. تخصصات متكاملة.",
    overview: "NOVA HILLS PRIME شركة مقاولات وتطوير عقاري في مصر. يشمل تعاون Mason&Arc تطوير الهوية البصرية وتصميم الموقع وتطويره، والتصميم المعماري والداخلي وأعمال التنفيذ. الأعمال المعروضة توثّق الهوية والتجربة الرقمية المكتملة، وستُضاف الأعمال المعمارية والمنفذة عند توفر توثيق حقيقي معتمد.",
    scopeLabel: "٠٢ / نطاق عملنا",
    scopeTitle: "نطاق واحد مترابط.",
    stages: [
      ["٠١", "الهوية البصرية", "توجيه الهوية وتطبيقاتها المتسقة.", "تطوير الهوية"],
      ["٠٢", "الموقع والتجربة الرقمية", "تجربة ثنائية اللغة وتصميم متجاوب وتنفيذ كامل.", "الموقع متاح"],
      ["٠٣", "التصميم المعماري", "المفاهيم المعمارية والتخطيط وتطوير التصميم.", "قيد التطوير"],
      ["٠٤", "التصميم الداخلي", "تطوير الفراغات والخامات والتفاصيل.", "قيد التطوير"],
      ["٠٥", "التنفيذ", "تنسيق أعمال التسليم والمقاولات والتنفيذ بالموقع.", "قيد التطوير"],
    ],
    proof: "النطاق يصف التعاون ولا يعني اكتمال أعمال غير موثقة. لن تُنشر صور التنفيذ أو نتائج الموقع إلا بعد توثيقها واعتمادها.",
    viewSite: "زيارة موقع NOVA HILLS PRIME",
    back: "كل المشروعات",
    nextLabel: "عندك مشروع؟",
    nextTitle: "خلّينا نبدأ.",
    nextAction: "تواصل معنا",
    visualCaption: "NOVA HILLS PRIME — نظام الهوية والتجربة الرقمية."
  },
  it: {
    index: "Case study / 001",
    collaboration: "Collaborazione integrata",
    discipline: "Identità · Digitale · Architettura · Interni · Realizzazione",
    status: "Collaborazione in corso",
    subtitle: "Identità aziendale, presenza digitale e collaborazione dal progetto alla realizzazione, con una visione coordinata.",
    locationLabel: "Luogo",
    sectorLabel: "Settore",
    location: "Egitto",
    sector: "Costruzioni e sviluppo immobiliare",
    overviewLabel: "01 / La collaborazione",
    overviewTitle: "Un partner. Più discipline.",
    overview: "NOVA HILLS PRIME opera nelle costruzioni e nello sviluppo immobiliare in Egitto. La collaborazione con Mason&Arc comprende identità visiva, sito web, progettazione architettonica e d’interni e realizzazione. Qui sono presentati l’identità e il lavoro digitale completato; le fasi architettoniche e di cantiere saranno documentate con materiali verificati.",
    scopeLabel: "02 / Il nostro ruolo",
    scopeTitle: "Un incarico coordinato.",
    stages: [
      ["01", "Identità visiva", "Direzione e applicazioni coordinate del marchio.", "Direzione visiva"],
      ["02", "Sito web", "Esperienza bilingue, design responsive e sviluppo.", "Sito online"],
      ["03", "Architettura", "Concept, pianificazione e sviluppo progettuale.", "In corso"],
      ["04", "Interni", "Spazi, materiali e dettagli.", "In corso"],
      ["05", "Realizzazione", "Coordinamento, costruzione e attività in cantiere.", "In corso"],
    ],
    proof: "L’incarico descrive la collaborazione, non opere non verificate. Fotografie e risultati di cantiere saranno pubblicati solo dopo documentazione e approvazione.",
    viewSite: "Visita il sito NOVA HILLS PRIME",
    back: "Tutti i progetti",
    nextLabel: "Hai un progetto?",
    nextTitle: "Creiamo insieme.",
    nextAction: "Contattaci",
    visualCaption: "NOVA HILLS PRIME — sistema d’identità ed esperienza digitale."
  }
} as const;
const lt=(fn:(lang:"en"|"ar"|"it")=>string):LocalizedText=>({en:fn("en"),ar:fn("ar"),it:fn("it")});
const empty=lt(()=> "");
const fact=(label:string,value:string)=>label+" | "+value;
const section=(id:string,title:LocalizedText,body:LocalizedText,photos:{url:string;caption:LocalizedText;layout?:WebsiteProjectSection["images"][number]["layout"]}[],layout:WebsiteProjectSection["layout"]="gallery"):WebsiteProjectSection=>({id,eyebrow:empty,title,body,hero_statement:empty,is_visible:true,layout,images:photos.map((p,i)=>({id:id+"-img-"+i,image_url:p.url,caption:p.caption,alt_text:p.caption,layout:p.layout||"auto"}))});
export function defaultCMS(slug:string):WebsiteCMS {
 const services:Record<string,string[]>={"nova-hills-prime":["branding-creative-direction","digital-experiences"],"city-edge":["architecture-interiors","visualization-communication"],"douglas-via-torino":["architecture-interiors"],"norwegian-prima":["architecture-interiors"],"rinascente-rooftop-terrazza":["architecture-interiors"]};
 return {managed:false,services:services[slug]||[],featured:["douglas-via-torino","norwegian-prima"].includes(slug),card_title:slug==="rinascente-rooftop-terrazza"?{en:"Rooftop Terrazza",ar:"روفتوب تيرازا",it:"Rooftop Terrazza"}:empty,heritage:empty,facts:empty};
}
const dSections=[section("douglas-interiors",lt(l=>douglas[l].interior),empty,[0,1].map(i=>({url:douglasProject.gallery[i],caption:lt(l=>douglas[l].captions[i])}))),section("douglas-details",lt(l=>douglas[l].details),empty,[2].map(i=>({url:douglasProject.gallery[i],caption:lt(l=>douglas[l].captions[i])}))),section("douglas-execution",lt(l=>douglas[l].execution),lt(l=>douglas[l].executionIntro),[5,6,7,9,8,10,11,12,3,4].map(i=>({url:douglasProject.gallery[i],caption:lt(l=>douglas[l].captions[i]),layout:([7,9].includes(i)?"portrait":"landscape") as "portrait"|"landscape"})))];
const pSections=primaGroups.map(g=>section("prima-"+g.key,lt(l=>prima[l].titles[g.key]),lt(l=>prima[l].descs[g.key]),g.numbers.map(n=>({url:primaPhotos[n-1].url,caption:primaPhotos[n-1].caption}))));
const rSections=[{key:"interiors",ns:[3,4,1]},{key:"execution",ns:[5,9,10,11,6]},{key:"design",ns:[7,8,12,14]},{key:"context",ns:[13]}].map(g=>section("rina-"+g.key,lt(l=>rina[l][g.key as "interiors"|"execution"|"design"|"context"]),empty,g.ns.map(n=>({url:rinascentePhotos[n-1].url,caption:rinascentePhotos[n-1].caption,layout:rinascentePhotos[n-1].rotate?"drawing":"auto"})),g.key==="design"?"drawings":"gallery"));
export const archiveSeeds: WebsiteProject[] = [
 {id:"nova-hills-prime-archive",slug:"nova-hills-prime",title:"NOVA HILLS PRIME",location:nova.en.location,year:"Ongoing",category:nova.en.discipline,description:nova.en.subtitle,image_url:"/images/projects/nova-hills/nova-hills-brand-experience.png",gallery:[],translations:{ar:{title:"NOVA HILLS PRIME",location:nova.ar.location,category:nova.ar.discipline,description:nova.ar.subtitle},it:{title:"NOVA HILLS PRIME",location:nova.it.location,category:nova.it.discipline,description:nova.it.subtitle}},published:true,content_sections:[section("nova-overview",lt(l=>nova[l].overviewTitle),lt(l=>nova[l].overview),[],"editorial"),section("nova-scope",lt(l=>nova[l].scopeTitle),lt(l=>nova[l].stages.map(stage=>stage[1]+" — "+stage[2]+" ("+stage[3]+")").join("\n\n")+"\n\n"+nova[l].proof),[],"editorial")],cms:{...defaultCMS("nova-hills-prime"),heritage:lt(l=>nova[l].collaboration),facts:lt(l=>fact(nova[l].sectorLabel,nova[l].sector))}},
 {...douglasProject,gallery:[],content_sections:dSections,cms:{...defaultCMS(douglasProject.slug),heritage:lt(l=>douglas[l].heritage),facts:lt(l=>[fact(douglas[l].area,douglas[l].areaValue),fact(douglas[l].scope,douglas[l].scopeValue),fact(douglas[l].timeline,douglas[l].timelineValue)].join("\n"))}},
 {...norwegianPrimaProject,gallery:[],content_sections:pSections,cms:{...defaultCMS(norwegianPrimaProject.slug),heritage:lt(l=>prima[l].heritage),facts:lt(l=>[fact(prima[l].shipbuilder,"Fincantieri"),fact(prima[l].scope,prima[l].scopeValue),fact(prima[l].execution,prima[l].date)].join("\n"))}},
 {...rinascenteProject,gallery:[],content_sections:rSections,cms:{...defaultCMS(rinascenteProject.slug),heritage:lt(l=>rina[l].heritage),facts:lt(l=>[fact(rina[l].scope,rina[l].scopeValue),fact(rina[l].date,rina[l].dateValue)].join("\n"))}}
];
