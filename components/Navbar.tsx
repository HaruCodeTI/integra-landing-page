"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Funcionalidades", href: "#funcionalidades" },
  { label: "Módulos", href: "#modulos" },
  { label: "Depoimentos", href: "#depoimentos" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 50);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-0.5 font-[family-name:var(--font-heading)] text-xl font-extrabold">
          <span className="text-brand-primary">Integra</span>
          <span className="text-brand-secondary">ERP</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-text-muted transition-colors hover:text-brand-primary"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a
            href="#agendar"
            className="rounded-[var(--brand-radius)] bg-brand-secondary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-secondary-light"
          >
            Agendar Demo
          </a>
        </div>

        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
        >
          {mobileOpen ? (
            <X className="h-6 w-6 text-brand-primary" />
          ) : (
            <Menu className="h-6 w-6 text-brand-primary" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white/95 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-4 px-6 py-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-brand-text-muted transition-colors hover:text-brand-primary"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#agendar"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-block rounded-[var(--brand-radius)] bg-brand-secondary px-5 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-secondary-light"
            >
              Agendar Demo
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
