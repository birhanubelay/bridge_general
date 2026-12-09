"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Globe } from "lucide-react";
import { localeCookie, localeLabels, localeNames, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type ActivePage = "home" | "services" | "about" | "contact";

type NavbarProps = {
  lang: Locale;
  dict: Dictionary["nav"];
};

const Navbar = ({ lang, dict }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const pathname = usePathname();
  const router = useRouter();
  const homePath = `/${lang}`;

  const navItems: { name: string; id: ActivePage; href: string }[] = [
    { name: dict.home, id: "home", href: homePath },
    { name: dict.services, id: "services", href: `${homePath}#services` },
    { name: dict.about, id: "about", href: `${homePath}#about` },
    { name: dict.contact, id: "contact", href: `${homePath}#contact` },
  ];

  useEffect(() => {
    if (pathname === `${homePath}/about`) {
      setActiveSection("about");
      return;
    }

    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -60% 0px",
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    ["home", "services", "about", "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const handleScroll = () => {
      if (window.scrollY < 50 && pathname === homePath) {
        setActiveSection("home");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname, homePath]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const changeLanguage = (next: string) => {
    document.cookie = `${localeCookie}=${next}; path=/; max-age=31536000; samesite=lax`;
    const rest = pathname.slice(homePath.length);
    router.push(`/${next}${rest}${window.location.hash}`);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white z-[100] shadow-sm transition-all duration-300">
      <nav className="max-w-[1600px] mx-auto flex items-center justify-between py-2 px-6 md:px-12">
        <Link href={homePath} onClick={() => setIsOpen(false)}>
          <Image
            src="/images/logo.png"
            alt={dict.logoAlt}
            width={383}
            height={303}
            loading="eager"
            className="h-12 md:h-14 lg:h-18 w-auto object-contain"
          />
        </Link>

        <ul className="hidden md:flex space-x-8 lg:space-x-14 text-sm lg:text-xl font-semibold">
          {navItems.map((item) => (
            <li key={item.id} className="relative py-2">
              <Link
                href={item.href}
                aria-current={activeSection === item.id ? "page" : undefined}
                className={`${
                  activeSection === item.id ? "text-orange-500" : "text-gray-700 hover:text-orange-500"
                } transition-colors duration-300`}
              >
                {item.name}
              </Link>
              <span
                className={`absolute bottom-0 left-0 h-0.5 bg-orange-500 transition-all duration-300 ${
                  activeSection === item.id ? "w-full" : "w-0"
                }`}
              />
            </li>
          ))}
        </ul>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 border rounded-full px-3 sm:px-4 py-1.5 text-xs lg:text-lg bg-gray-50">
            <Globe className="w-3 h-3 lg:w-5 lg:h-5 text-gray-500" aria-hidden="true" />
            <select
              value={lang}
              onChange={(e) => changeLanguage(e.target.value)}
              aria-label={dict.language}
              className="bg-transparent focus:outline-none cursor-pointer font-semibold uppercase"
            >
              {locales.map((l) => (
                <option key={l} value={l} lang={l} title={localeNames[l]}>
                  {localeLabels[l]}
                </option>
              ))}
            </select>
          </div>

          {!isOpen && (
            <button
              onClick={toggleMenu}
              aria-label={dict.openMenu}
              aria-expanded={isOpen}
              className="md:hidden p-2 text-gray-800"
            >
              <Menu size={28} />
            </button>
          )}
        </div>
      </nav>

      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={toggleMenu}
        aria-hidden="true"
      />
      <div
        className={`fixed top-0 right-0 h-screen w-[75%] bg-white shadow-2xl transform transition-transform duration-300 md:hidden flex flex-col z-[105] ${
          isOpen ? "translate-x-0" : "translate-x-full invisible"
        }`}
      >
        <div className="flex justify-end p-6">
          <button
            onClick={toggleMenu}
            aria-label={dict.closeMenu}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-full"
          >
            <X size={32} />
          </button>
        </div>
        <ul className="flex flex-col space-y-6 w-full px-10 pt-4">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`text-lg font-semibold transition-all ${
                  activeSection === item.id ? "text-orange-500 border-l-4 border-orange-500 pl-4" : "text-gray-700 pl-4"
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
