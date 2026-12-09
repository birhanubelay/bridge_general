import type { Metadata, Viewport } from "next";
import { Noto_Sans_Ethiopic, Nunito } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { alternatesFor, isLocale, locales, ogLocales, siteUrl } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

// Ge'ez script font for Amharic and Tigrinya. Not preloaded: the browser only
// downloads it when a page actually shows Ge'ez characters.
const notoEthiopic = Noto_Sans_Ethiopic({
  variable: "--font-ethiopic",
  subsets: ["ethiopic"],
  display: "swap",
  preload: false,
});

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#1E2B3E",
};

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang);

  return {
    metadataBase: new URL(siteUrl),
    title: { default: meta.title, template: `%s | ${meta.siteName}` },
    description: meta.description,
    alternates: alternatesFor(lang, ""),
    openGraph: {
      type: "website",
      siteName: meta.siteName,
      url: `/${lang}`,
      title: meta.title,
      description: meta.description,
      locale: ogLocales[lang],
      images: ["/images/bridge1.webp"],
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang}>
      <body className={`${nunito.variable} ${notoEthiopic.variable} antialiased`}>{children}</body>
    </html>
  );
}
