import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type FooterProps = {
  lang: Locale;
  dict: Dictionary["footer"];
  nav: Dictionary["nav"];
};

const Footer = ({ lang, dict, nav }: FooterProps) => {
  const homePath = `/${lang}`;

  return (
    <footer className="bg-[#1E2B3E] text-white pt-12 md:pt-20 pb-8 md:pb-10 transition-all duration-300">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 w-full">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 md:gap-10 mb-12 md:mb-20">
          <div className="flex items-center gap-4 md:gap-6 w-full md:w-1/3">
            <div className="flex-shrink-0">
              <Image
                src="/images/secondlogo.png"
                alt={dict.logoAlt}
                width={192}
                height={148}
                className="h-20 sm:h-24 md:h-36 w-auto object-contain transition-all"
              />
            </div>
            <div className="flex flex-col">
              <p className="text-lg sm:text-xl font-bold mb-1 tracking-wide uppercase">{dict.companyName}</p>
              <p className="text-xs sm:text-sm md:text-base font-light text-slate-300 max-w-[250px]">{dict.tagline}</p>
            </div>
          </div>

          <div className="flex flex-col w-full md:w-1/4">
            <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 border-b border-orange-500/30 pb-2 md:border-none">
              {dict.contact}
            </h2>
            <div className="space-y-2 md:space-y-3 text-sm md:text-base text-slate-300">
              <p>{dict.address}</p>
              <p className="font-semibold text-white">
                <a href="tel:+251908400022" className="hover:text-orange-400 transition-colors">
                  +251 908 400 022
                </a>
              </p>

              <a
                href="mailto:bridgecmt2017@gmail.com"
                className="italic hover:text-orange-400 transition-colors block break-all underline underline-offset-4 decoration-slate-600 hover:decoration-orange-400"
              >
                bridgecmt2017@gmail.com
              </a>
            </div>

            <div className="flex space-x-5 mt-6 md:mt-8">
              <a
                href="https://web.facebook.com/profile.php?id=61585804140539"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-orange-400 transition-transform hover:-translate-y-1"
              >
                <FaFacebook size={22} className="md:w-7 md:h-7" />
              </a>
              <a
                href="https://x.com/BridgeE2009"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="hover:text-orange-400 transition-transform hover:-translate-y-1"
              >
                <FaTwitter size={22} className="md:w-7 md:h-7" />
              </a>
              <a href="https://www.linkedin.com/company/bridge-general-engineering-consultant/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-orange-400 transition-transform hover:-translate-y-1">
                <FaLinkedin size={22} className="md:w-7 md:h-7" />
              </a>
            </div>
          </div>

          <div className="flex flex-col w-full md:w-1/5">
            <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 border-b border-orange-500/30 pb-2 md:border-none">
              {dict.quickLinks}
            </h2>
            <nav className="flex flex-col space-y-3 md:space-y-4 text-sm md:text-base text-slate-300">
              <Link href={homePath} className="hover:text-orange-400 transition-all hover:pl-2">{nav.home}</Link>
              <Link href={`${homePath}#services`} className="hover:text-orange-400 transition-all hover:pl-2">{nav.services}</Link>
              <Link href={`${homePath}#about`} className="hover:text-orange-400 transition-all hover:pl-2">{nav.about}</Link>
              <Link href={`${homePath}#contact`} className="hover:text-orange-400 transition-all hover:pl-2">{nav.contact}</Link>
            </nav>
          </div>
        </div>

        <div className="border-t border-slate-700/50 pt-6 text-center">
          <p className="text-[10px] sm:text-xs md:text-sm text-slate-400 font-light tracking-widest uppercase">
            © {new Date().getFullYear()} {dict.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
