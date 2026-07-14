"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, MessageCircle, MapPin } from "lucide-react";
import { NAV_LINKS, SITE, WHATSAPP_LINK } from "@/lib/constants";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || isOpen
            ? "bg-black/85 backdrop-blur-md shadow-[0_1px_0_0_var(--color-border)]"
            : "bg-gradient-to-b from-black/60 to-transparent"
        }`}
      >
        <nav className="mx-auto max-w-7xl px-6 lg:px-10 flex items-center justify-between h-20">
          <a
            href="#inicio"
            onClick={() => setIsOpen(false)}
            className="relative z-10 rounded-lg bg-cream px-3.5 py-2 transition-transform hover:scale-[1.02]"
          >
            <Image
              src={SITE.logo}
              alt="Acrofest Salón & Eventos"
              width={220}
              height={107}
              className="h-9 w-auto sm:h-10"
              priority
            />
          </a>

          <ul className="hidden xl:flex items-center gap-6 2xl:gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium tracking-wide text-cream/75 hover:text-blush transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden xl:block">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-rose px-6 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-rose-dark"
            >
              <MessageCircle size={16} aria-hidden="true" />
              Cotiza por WhatsApp
            </a>
          </div>

          <button
            type="button"
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isOpen}
            className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-cream transition-colors hover:bg-cream/10 xl:hidden"
            onClick={() => setIsOpen((v) => !v)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-black xl:hidden"
          >
            <div
              className="glow-blob top-0 left-1/2 h-80 w-80 -translate-x-1/2 bg-rose/20"
              aria-hidden="true"
            />
            <div
              className="glow-blob bottom-0 right-0 h-72 w-72 bg-blush/10"
              aria-hidden="true"
            />
            <div className="grain-overlay" />

            <div className="relative flex h-full flex-col items-center justify-center gap-10 px-6">
              <ul className="flex flex-col items-center gap-2 text-center">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.08 + i * 0.05 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block px-2 py-2.5 font-serif text-3xl text-cream/90 transition-colors hover:text-blush"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08 + NAV_LINKS.length * 0.05 }}
                className="flex w-full max-w-xs flex-col items-center gap-5"
              >
                <div className="h-px w-16 bg-rose/40" aria-hidden="true" />
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-rose px-6 py-3.5 text-sm font-medium text-cream shadow-lg shadow-rose/20 transition-transform hover:scale-[1.02] hover:bg-rose-dark"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  Cotiza por WhatsApp
                </a>
                <p className="flex items-center gap-1.5 text-xs text-cream/50">
                  <MapPin size={13} aria-hidden="true" />
                  {SITE.location}
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
