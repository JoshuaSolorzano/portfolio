"use client";

import { useState, useEffect } from "react";

const links = [
  { label: "Sobre mí", href: "#about" },
  { label: "Habilidades", href: "#skills" },
  { label: "Experiencia", href: "#experience" },
  { label: "Proyectos", href: "#projects" },
  { label: "Formación", href: "#education" },
  { label: "Contacto", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-sm shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <span
          className="text-sm font-semibold tracking-widest uppercase transition-colors duration-300"
          style={{ color: scrolled ? "#0D2B55" : "#FFFFFF" }}
        >
          JS
        </span>
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-gray-500 hover:text-[#D95F20] transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden md:flex items-center gap-3">
          <a
            href="/cv-joshua-solorzano.pdf"
            download
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded border text-sm font-medium transition-colors"
            style={{
              borderColor: scrolled ? "#0D2B55" : "rgba(168,196,224,0.5)",
              color: scrolled ? "#0D2B55" : "#A8C4E0",
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            CV
          </a>
          <a
            href="mailto:joshuaeliazarsolorzanoduarte@gmail.com"
            className="inline-flex items-center px-4 py-2 rounded text-sm font-medium text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#D95F20" }}
          >
            Contactar
          </a>
        </div>
      </nav>
    </header>
  );
}
