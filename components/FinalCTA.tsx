"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/constants";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-rose py-24 sm:py-28">
      <Image
        src="/hero/hero.png"
        alt=""
        fill
        aria-hidden="true"
        sizes="100vw"
        className="object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-rose-dark/90 via-rose/85 to-rose-dark/90" />
      <div className="grain-overlay" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-2xl px-6 text-center"
      >
        <h2 className="font-serif text-4xl font-medium leading-tight text-cream text-balance sm:text-5xl">
          ¿Listos para hacer de su boda un evento inolvidable?
        </h2>
        <p className="mt-5 text-cream/85">
          Escríbenos y cotiza tu fecha en Acrofest Salón, San Pedro Cholula, Puebla.
        </p>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-blush px-9 py-4 text-base font-medium text-black transition-transform hover:scale-[1.03] hover:bg-cream"
        >
          <MessageCircle size={20} aria-hidden="true" />
          Escríbenos por WhatsApp
        </a>
      </motion.div>
    </section>
  );
}
