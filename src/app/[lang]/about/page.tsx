import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutHeader from "@/components/about/AboutHeader";
import AboutIntro from "@/components/about/AboutIntro";
import VisionMission from "@/components/about/VisionMission";
import CommitmentSection from "@/components/about/CommitmentSection";
import DetailedServices from "@/components/about/DetailedServices";
import { alternatesFor, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang);

  return {
    title: meta.aboutTitle,
    description: meta.aboutDescription,
    alternates: alternatesFor(lang, "/about"),
  };
}

export default async function AboutPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const about = dict.aboutPage;

  return (
    <>
      <Navbar lang={lang} dict={dict.nav} />
      <main className="min-h-screen">
        <AboutHeader dict={about.header} />
        <AboutIntro dict={about.intro} />
        <VisionMission dict={about.vision} />
        <CommitmentSection dict={about.commitment} />
        <DetailedServices dict={about.services} />
      </main>
      <Footer lang={lang} dict={dict.footer} nav={dict.nav} />
    </>
  );
}
