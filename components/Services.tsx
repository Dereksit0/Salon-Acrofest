"use client";

import { motion } from "framer-motion";
import {
  Utensils,
  Music2,
  Sparkles,
  CarFront,
  ClipboardCheck,
  MessageCircle,
  ArrowUpRight,
  Check,
  type LucideIcon,
} from "lucide-react";
import { SERVICES, WHATSAPP_LINK, type ServiceItem } from "@/lib/constants";

const ICONS: Record<ServiceItem["icon"], LucideIcon> = {
  utensils: Utensils,
  music2: Music2,
  sparkles: Sparkles,
  carFront: CarFront,
  clipboardCheck: ClipboardCheck,
};

export default function Services() {
  return (
    <section id="servicios" className="relative overflow-hidden bg-black py-24 sm:py-32">
      <div
        className="glow-blob top-10 left-0 h-72 w-72 bg-blush/10"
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
            Servicios
          </p>
          <h2 className="mt-4 font-serif text-4xl font-medium text-cream sm:text-5xl">
            Todo lo que necesitas, en un solo lugar
          </h2>
          <p className="mt-4 text-cream/65">
            Coordinamos cada servicio para que tú solo te preocupes de
            disfrutar tu evento.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="group relative flex flex-col gap-4 overflow-hidden rounded-sm border border-border bg-surface p-7 transition-all hover:-translate-y-1 hover:border-rose/40 hover:shadow-xl hover:shadow-rose/10"
              >
                <span className="pointer-events-none absolute -right-2 -top-4 font-serif text-7xl font-medium text-cream/[0.04] transition-colors group-hover:text-rose/10">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-rose to-rose-dark text-cream shadow-md shadow-rose/20">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <div className="relative">
                  <h3 className="font-serif text-xl font-medium text-cream">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-cream/60">
                    {service.description}
                  </p>
                </div>
                <ul className="relative mt-1 flex flex-col gap-2 border-t border-border pt-4">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-cream/70"
                    >
                      <Check
                        size={15}
                        className="mt-0.5 shrink-0 text-rose"
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}

          <motion.a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: SERVICES.length * 0.07 }}
            className="group flex flex-col justify-between gap-6 rounded-sm border border-rose/30 bg-gradient-to-br from-rose to-rose-dark p-7 transition-transform hover:-translate-y-1"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cream/15 text-cream">
              <MessageCircle size={22} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-serif text-xl font-medium text-cream">
                Arma tu paquete a medida
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/85">
                Cuéntanos tu idea y te ayudamos a combinar los servicios
                perfectos para tu evento.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-cream">
              Cotizar por WhatsApp
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
