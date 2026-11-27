"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/components/i18n/LocaleProvider";
import SecondaryLogo from "@/components/shared/SecondaryLogo";

export default function Footer() {
  const { locale, copy } = useLocale();
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";
  const isHomePage = pathname === "/";
  if (isHomePage) return (
    <footer className="bg-[#f8f7f4] px-6 py-7 text-neutral-900 sm:px-8 md:px-10 md:py-9 lg:px-16">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
        <Link href="/" aria-label="Mason & Arc" className="block h-9 w-9 shrink-0 transition-opacity hover:opacity-60">
          <SecondaryLogo className="h-full w-full text-neutral-900" />
        </Link>
        <nav aria-label={copy.navigate} className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-normal text-neutral-600">
          <Link href="/projects" className="hover:opacity-60">{copy.projects}</Link>
          <Link href="/services" className="hover:opacity-60">{copy.services}</Link>
          <Link href="/about" className="hover:opacity-60">{copy.about}</Link>
          <Link href="/contact" className="hover:opacity-60">{copy.contact}</Link>
          <a href="https://www.instagram.com/masonandarc/" target="_blank" rel="noopener noreferrer" className="hover:opacity-60">Instagram ↗</a>
          <Link href="/app/login" className="hover:opacity-60">{copy.clientPortal} ↗</Link>
        </nav>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-300 pt-4 text-[11px] font-normal leading-5 tracking-[-0.01em] text-neutral-500">
        <p dir="ltr">© 2026{" "}<Link href="/" className="font-normal text-inherit">Mason&Arc</Link>{" "}<span lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>{copy.rights}</span></p>
        <Link href="/privacy" className="hover:opacity-60">{copy.privacy}</Link>
      </div>
    </footer>
  );
  return (
    <footer className="bg-[#f8f7f4] text-neutral-900">
      <div className="px-6 pb-6 pt-12 sm:px-8 md:px-10 md:pb-7 md:pt-16 lg:px-16">

        {/* Top */}
        <div className={`grid grid-cols-1 gap-x-12 gap-y-12 border-t border-neutral-300 pt-9 md:grid-cols-2 md:gap-y-16 lg:gap-x-16 ${isContactPage ? "lg:grid-cols-[1.5fr_1fr]" : "lg:grid-cols-[1.25fr_0.75fr_1fr]"}`}>

          {/* Brand */}
          <div>
            <Link
              href="/"
              aria-label="Mason & Arc"
              className="block h-12 w-12 transition-opacity hover:opacity-60"
            >
              <SecondaryLogo className="h-full w-full text-neutral-900" />
            </Link>

            <p className="mt-5 max-w-[375px] text-[14px] font-normal leading-[1.7] text-neutral-600">
              {copy.footerTagline}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-500">
              {copy.navigate}
            </p>

            <div className="flex flex-col gap-3 text-[14px] font-normal text-neutral-700">
              <Link href="/" className="transition-opacity hover:opacity-50">
                {copy.home}
              </Link>

              <Link
                href="/projects"
                className="transition-opacity hover:opacity-50"
              >
                {copy.projects}
              </Link>

              <Link
                href="/about"
                className="transition-opacity hover:opacity-50"
              >
                {copy.about}
              </Link>

              <Link
                href="/services"
                className="transition-opacity hover:opacity-50"
              >
                {copy.services}
              </Link>

              <Link
                href="/contact"
                className="transition-opacity hover:opacity-50"
              >
                {copy.contact}
              </Link>

              <Link href="/app/login" className="mt-2 text-neutral-500 transition-opacity hover:opacity-50">
                {copy.clientPortal} ↗
              </Link>

              <Link
                href="/privacy"
                className="transition-opacity hover:opacity-50"
              >
                {copy.privacy}
              </Link>
            </div>
          </div>

          {/* Contact details already appear in the hero on the contact page. */}
          <div hidden={isContactPage}>
            <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-500">
              {copy.contact}
            </p>

            <div className="flex flex-col gap-3 text-[14px] font-normal text-neutral-700">

              <a
                href="mailto:Masonandarc@gmail.com"
                className="transition-opacity hover:opacity-50"
              >
                Masonandarc@gmail.com
              </a>

              <a
                href="tel:+201044007555"
                className="transition-opacity hover:opacity-50"
              >
                <span dir="ltr" className="inline-block">+20 10 440 07555</span>
              </a>

              <a
                href="tel:+393200534654"
                className="transition-opacity hover:opacity-50"
              >
                <span dir="ltr" className="inline-block">+39 320 053 4654</span>
              </a>

              <a href="https://wa.me/201044007555" target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-50">
                WhatsApp ↗
              </a>

              <a
                href="https://www.instagram.com/masonandarc/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-50"
              >
                Instagram ↗
              </a>

            </div>
          </div>

        </div>

        {/* Copyright: separate left/right alignment with consistent optical weight */}
        <div className="mt-12 flex flex-col items-start gap-3 border-t border-neutral-300 pt-4 text-[11px] font-normal leading-5 tracking-[-0.01em] text-neutral-500 md:mt-14 md:flex-row md:items-center md:justify-between md:gap-6">
          <p dir="ltr" className="text-[11px] font-normal leading-5 tracking-[-0.01em] text-neutral-500">
            © 2026{" "}
            <Link
              href="/"
              aria-label="Mason&Arc home"
              className="font-normal text-inherit transition-opacity hover:opacity-70"
            >
              Mason&Arc
            </Link>{" "}
            <span lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>{copy.rights}</span>
          </p>
          <span lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className="text-neutral-500 text-start md:text-end">
            {copy.heroBuild} {copy.heroExperience}
          </span>
        </div>

      </div>
    </footer>
  );
}
