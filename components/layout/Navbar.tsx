"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { locale, setLocale, copy } = useLocale();
  // Light editorial case studies use black chrome; image/dark heroes and the menu use white.
  const route = pathname.replace(/\/$/, "") || "/";
  const lightCaseStudies = ["/projects/city-edge", "/projects/douglas-via-torino", "/projects/norwegian-prima", "/projects/rinascente-rooftop-terrazza"];
  const whiteChrome = open || route === "/" || (route.startsWith("/projects/") && !lightCaseStudies.includes(route));

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <style>{`body:has(main[data-portfolio-light]) header[data-portfolio-nav="closed"] img[data-portfolio-logo]{filter:brightness(0)} body:has(main[data-portfolio-light]) header[data-portfolio-nav="closed"] [data-portfolio-menu-line]{background:#000}`}</style>
      <header data-portfolio-nav={open?"open":"closed"}
        className="
          absolute
          inset-x-0
          top-0
          z-[999]
          pointer-events-none
        "
      >
        <div dir="ltr" className="flex items-start justify-between px-6 pt-6 sm:px-8 md:px-10 md:pt-7 lg:px-16">
          <Link
            href="/"
            aria-label="Mason & Arc"
            className="
              pointer-events-auto
              relative
              z-[1000]
              block
              w-[118px]
              md:w-[128px]
              transition-opacity
              duration-300
              hover:opacity-65
            "
          >
            <Image
              data-portfolio-logo=""
              src="/images/logo-mason-arc.png"
              alt="Mason & Arc"
              width={500}
              height={160}
              priority
              className={`block h-auto w-full object-contain object-left ${whiteChrome ? "brightness-0 invert" : "brightness-0"}`}
            />
          </Link>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="
              pointer-events-auto
              relative
              z-[1000]
              flex
              h-11
              w-11
              items-center
              justify-center
            "
          >
            <span data-portfolio-menu-line=""
              className={`
                absolute
                block
                h-[2px]
                w-full
                ${whiteChrome ? "bg-white" : "bg-black"}
                transition-transform
                duration-500
                ease-out
                ${open ? "rotate-45" : "-translate-y-[5px]"}
              `}
            />
            <span data-portfolio-menu-line=""
              className={`
                absolute
                block
                h-[2px]
                w-full
                ${whiteChrome ? "bg-white" : "bg-black"}
                transition-transform
                duration-500
                ease-out
                ${open ? "-rotate-45" : "translate-y-[5px]"}
              `}
            />
          </button>
        </div>
      </header>

      <div
        className={`
          fixed
          inset-0
          overflow-y-auto
          z-[900]
          bg-black
          text-white
          transition-all
          duration-700
          ${open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}
        `}
      >
        <div className="flex min-h-full flex-col px-6 pb-8 pt-24 sm:px-8 md:px-16 md:pb-10 md:pt-28 lg:px-20">
          <nav className={`flex flex-1 flex-col justify-center ${locale === "ar" ? "items-start" : ""}`}>
            {[
              [copy.home, "/"],
              [copy.projects, "/projects"],
              [copy.services, "/services"],
              [copy.about, "/about"],
              [copy.contact, "/contact"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`
                  ${locale === "ar" ? "font-[var(--font-arabic)] text-[48px] font-light leading-[1.08] tracking-[-0.035em] sm:text-[62px] md:text-[clamp(64px,9vh,78px)]" : "font-[var(--font-display)] text-[54px] uppercase leading-[0.8] tracking-[-0.02em] sm:text-[68px] md:text-[clamp(72px,10vh,110px)]"}
                  transition-transform
                  duration-500
                  hover:translate-x-3
                `}
              >
                {label}
              </Link>
            ))}
            <div className="mt-8 w-full max-w-[260px] border-t border-white/25 pt-5 md:mt-10 md:pt-6">
              <Link
                href="/app/login"
                onClick={() => setOpen(false)}
                className={`group flex min-h-14 w-full items-center justify-between gap-5 border border-white/60 px-5 py-3.5 text-[11px] font-medium text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${locale === "ar" ? "font-[var(--font-arabic)] tracking-normal" : "uppercase tracking-[.16em]"}`}
              >
                <span>{copy.workspace}</span>
                <span aria-hidden="true" className="text-base leading-none transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
              </Link>
            </div>
          </nav>
          <div className="mt-8 flex flex-col gap-5 border-t border-white/20 pt-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-[9px] uppercase tracking-[0.24em] text-white/45">{copy.language}</p>
              <div className="flex items-center gap-2" dir="ltr" aria-label="Choose language">
                {([['en','EN'],['ar','عربي'],['it','IT']] as const).map(([code,label]) => <button key={code} type="button" onClick={() => setLocale(code)} aria-pressed={locale === code} className={`min-h-10 rounded-full border px-4 text-xs transition ${locale === code ? "border-white bg-white text-black" : "border-white/25 text-white hover:border-white/70"}`}>{label}</button>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
