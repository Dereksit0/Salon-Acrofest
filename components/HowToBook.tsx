"use client";

import { motion } from "framer-motion";
import { MessageCircle, CalendarCheck, PartyPopper } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/constants";

const STEPS = [
  {
    icon: MessageCircle,
    title: "Cotiza por WhatsApp",
    description:
      "Cuéntanos la fecha y el tipo de evento que tienes en mente. Te respondemos rápido con toda la información.",
  },
  {
    icon: CalendarCheck,
    title: "Agenda una visita",
    description:
      "Conoce el salón en persona, resuelve tus dudas y define los detalles de tu evento con nuestro equipo.",
  },
  {
    icon: PartyPopper,
    title: "Aparta tu fecha y celebra",
    description:
      "Confirma tu reserva y deja que nosotros nos encarguemos de que tu celebración sea inolvidable.",
  },
];

export default function HowToBook() {
  return (
    <section className="relative overflow-hidden bg-black py-24 sm:py-32">
      <div
        className="glow-blob bottom-0 right-1/4 h-72 w-72 bg-rose/10"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-blush">
            Cómo reservar
          </p>
          <h2 className="mt-4 font-serif text-4xl font-medium text-cream sm:text-5xl">
            Tres pasos para asegurar tu fecha
          </h2>
        </motion.div>

        <div className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6">
          <div
            className="absolute top-8 right-[16.5%] left-[16.5%] hidden h-px bg-border sm:block"
            aria-hidden="true"
          />
          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative flex flex-col items-center text-center"
            >
              <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-rose to-rose-dark text-cream shadow-lg shadow-rose/20">
                <step.icon size={26} aria-hidden="true" />
              </span>
              <span className="mt-4 font-serif text-sm text-rose">
                Paso {i + 1}
              </span>
              <h3 className="mt-1 font-serif text-xl font-medium text-cream">
                {step.title}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-cream/60">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-rose px-8 py-3.5 text-sm font-medium text-cream shadow-lg shadow-rose/20 transition-transform hover:scale-[1.03] hover:bg-rose-dark"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Empezar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
