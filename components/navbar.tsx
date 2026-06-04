"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { DOMAIN, NAV_LINKS, WHATSAPP_URL } from "@/lib/constants";
import { Button, WhatsAppIcon } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-teal-900/10 bg-cream-50/90 shadow-sm backdrop-blur-md dark:border-sage-400/20 dark:bg-background/85"
          : "bg-transparent"
      }`}
    >
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8"
        aria-label="Principal"
      >
        <Link
          href="#inicio"
          className="group flex items-center gap-2 font-display text-xl tracking-tight text-teal-800 dark:text-foreground"
        >
          <span className="relative">
            <span className="absolute -inset-2 rounded-full bg-teal-500/20 blur-md transition group-hover:bg-teal-400/30" />
            <span className="relative bg-gradient-to-r from-teal-700 via-teal-600 to-amber-600/80 bg-clip-text font-semibold text-transparent dark:from-teal-300 dark:via-sage-300 dark:to-amber-300">
              {DOMAIN}
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-neutral-700 transition hover:text-teal-700 dark:text-muted dark:hover:text-sage-300"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <Button variant="whatsapp" ariaLabel="Contactar por WhatsApp">
            <WhatsAppIcon />
            WhatsApp
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="rounded-lg p-2 text-teal-800 dark:text-foreground"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="border-t border-teal-900/10 bg-cream-50 px-5 pb-6 md:hidden dark:border-sage-400/20 dark:bg-surface"
        >
          <ul className="flex flex-col gap-4 pt-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block text-base font-medium text-neutral-800 dark:text-foreground"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white"
              >
                <WhatsAppIcon />
                WhatsApp
              </a>
            </li>
          </ul>
        </motion.div>
      )}
    </header>
  );
}
