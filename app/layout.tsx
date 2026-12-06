import type { Metadata } from "next";
import { Inter, Bebas_Neue, Noto_Sans_Arabic } from "next/font/google";

import "./globals.css";

import RouteChrome from "@/components/layout/RouteChrome";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.masonandarc.com"),
  title: { default: "Mason & Arc — Multidisciplinary Design Studio", template: "%s | Mason & Arc" },
  description: "Mason & Arc is a multidisciplinary design studio working across Architecture & Interiors, Branding & Creative Direction, Visualization & Communication, and Digital Experiences.",
  applicationName: "Mason & Arc",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Mason & Arc",
    title: "Mason & Arc — Multidisciplinary Design Studio",
    description: "Architecture & Interiors, Branding & Creative Direction, Visualization & Communication, and Digital Experiences by Mason & Arc.",
    images: [{ url: "https://d2ol7oe51mr4n9.cloudfront.net/user_3HDVjjdApfFlxvKkHr2XjkIPjln/a038160e-176f-4621-996a-29acbc8cbf46.png", alt: "Mason & Arc — Multidisciplinary Design Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mason & Arc — Multidisciplinary Design Studio",
    description: "Architecture & Interiors, Branding & Creative Direction, Visualization & Communication, and Digital Experiences by Mason & Arc.",
    images: ["https://d2ol7oe51mr4n9.cloudfront.net/user_3HDVjjdApfFlxvKkHr2XjkIPjln/a038160e-176f-4621-996a-29acbc8cbf46.png"],
  },

  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },

  verification: {
    google: "QzUt6qN9m0LhOjmUVnxItudzs6V1hJMrs1psWxLLJaU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${bebas.variable} ${notoArabic.variable} antialiased`}
      >
        <LocaleProvider><RouteChrome>{children}</RouteChrome></LocaleProvider>
      </body>
    </html>
  );
}
