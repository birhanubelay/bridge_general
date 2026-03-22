"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe } from "lucide-react";

type ActivePage = "home" | "services" | "about" | "contact";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const pathname = usePathname();

  const navItems: { name: string; id: ActivePage; href: string }[] = [
    { name: "Home", id: "home", href: "/" },
    { name: "Services", id: "services", href: "/#services" },
    { name: "About Us", id: "about", href: "/#about" }, 
    { name: "Contact", id: "contact", href: "/#contact" },
  ];

  useEffect(() => {
    if (pathname === "/about") {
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
      if (window.scrollY < 50 && pathname === "/") {
        setActiveSection("home");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="fixed top-0 left-0 w-full bg-white z-[100] shadow-sm transition-all duration-300">
      <nav className="max-w-[1600px] mx-auto flex items-center justify-between py-2 px-6 md:px-12">
        
        <Link href="/" onClick={() => setIsOpen(false)}>
          <img 
            src="/images/logo.png" 
            alt="BGEC Logo" 
            className="h-12 md:h-14 lg:h-18 w-auto object-contain" 
          />
        </Link>

        <ul className="hidden md:flex space-x-8 lg:space-x-14 text-sm lg:text-xl font-semibold">
          {navItems.map((item) => (
            <li key={item.id} className="relative py-2">
              <Link
                href={item.href}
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
          <div className="hidden sm:flex items-center space-x-2 border rounded-full px-4 py-1.5 text-xs lg:text-lg bg-gray-50">
            <Globe className="w-3 h-3 lg:w-5 lg:h-5 text-gray-500" />
            <select className="bg-transparent focus:outline-none cursor-pointer font-semibold uppercase">
              <option>EN</option>
              <option>AM</option>
            </select>
          </div>

          {!isOpen && (
            <button onClick={toggleMenu} className="md:hidden p-2 text-gray-800">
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
      />
      <div
        className={`fixed top-0 right-0 h-screen w-[75%] bg-white shadow-2xl transform transition-transform duration-300 md:hidden flex flex-col z-[105] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end p-6">
          <button onClick={toggleMenu} className="p-2 text-gray-600 hover:bg-gray-100 rounded-full">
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