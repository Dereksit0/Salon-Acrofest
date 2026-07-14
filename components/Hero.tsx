"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, ChevronDown, Star, Users } from "lucide-react";
import { SITE, WHATSAPP_LINK } from "@/lib/constants";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex h-[100svh] min-h-[640px] w-full items-center justify-center overflow-hidden bg-black"
    >
      <Image
        src="/hero/hero.png"
        alt="Salón Acrofest decorado para una boda en San Pedro Cholula, Puebla"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/50" />
      <div
        className="glow-blob -top-32 -left-20 h-96 w-96 bg-rose/25"
        aria-hidden="true"
      />
      <div
        className="glow-blob -bottom-40 -right-24 h-[28rem] w-[28rem] bg-blush/10"
        aria-hidden="true"
      />
      <div className="grain-overlay" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-5 text-sm font-medium tracking-[0.35em] text-blush uppercase"
        >
          {SITE.location}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-5xl font-medium leading-[1.05] text-cream text-balance sm:text-6xl md:text-7xl"
        >
          Acrofest Salón
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22 }}
          className="mt-6 max-w-xl font-serif text-xl italic text-cream/90 sm:text-2xl"
        >
          El escenario perfecto para el día más especial de tu vida
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.32 }}
          className="mt-4 max-w-md text-sm text-cream/70 sm:text-base"
        >
          Un salón de bodas y eventos en San Pedro Cholula, Puebla, con
          capacidad para 100 a 550 invitados.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-rose px-8 py-3.5 text-sm font-medium tracking-wide text-cream shadow-lg shadow-rose/20 transition-transform hover:scale-[1.03] hover:bg-rose-dark"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Cotiza tu evento
          </a>
          <a
            href="#conoce"
            className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-8 py-3.5 text-sm font-medium tracking-wide text-cream transition-colors hover:bg-cream/10"
          >
            Conoce el lugar
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-black/30 px-4 py-2 text-xs text-cream/80 backdrop-blur-sm">
            <Star size={13} className="fill-blush text-blush" aria-hidden="true" />
            {SITE.rating} en Google
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-black/30 px-4 py-2 text-xs text-cream/80 backdrop-blur-sm">
            <Users size={13} className="text-blush" aria-hidden="true" />
            100–550 invitados
          </span>
        </motion.div>
      </div>

      <motion.a
        href="#conoce"
        aria-label="Desplazarse a la siguiente sección"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { duration: 1, delay: 1 }, y: { duration: 1.8, repeat: Infinity, ease: "easeInOut" } }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-cream/80"
      >
        <ChevronDown size={28} />
      </motion.a>
    </section>
  );
}
