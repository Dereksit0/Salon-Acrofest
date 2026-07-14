"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Building2,
  Music,
  ChefHat,
  Car,
  Users,
  type LucideIcon,
} from "lucide-react";
import { SPACES, ABOUT_COPY, type SpaceItem } from "@/lib/constants";

const ICONS: Record<SpaceItem["icon"], LucideIcon> = {
  building: Building2,
  music: Music,
  chef: ChefHat,
  car: Car,
};

export default function Spaces() {
  return (
    <section id="espacios" className="relative overflow-hidden bg-surface py-24 sm:py-32">
      <div
        className="glow-blob bottom-0 right-1/4 h-72 w-72 bg-rose/10"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
            <Image
              src="/gallery/img2.png"
              alt="Salón Acrofest a máxima capacidad durante una celebración"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-4 border border-blush/30" />
          </div>
        </motion.div>

        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-blush">
              Espacios
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium text-cream sm:text-5xl">
              Instalaciones pensadas para cada detalle
            </h2>
            <p className="mt-4 max-w-md text-cream/65 lg:max-w-none">
              Cada área de Acrofest está diseñada para que tu evento fluya sin
              contratiempos, desde la llegada de tus invitados hasta el
              último baile de la noche.
            </p>
          </motion.div>

          <div className="mt-8 flex w-full flex-col divide-y divide-border border-y border-border">
            {SPACES.map((space, i) => {
              const Icon = ICONS[space.icon];
              return (
                <motion.div
                  key={space.title}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group flex flex-col items-center gap-3 py-5 text-center lg:flex-row lg:items-center lg:gap-5 lg:text-left"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rose/10 text-rose transition-colors group-hover:bg-rose group-hover:text-cream">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-medium text-cream">
                      {space.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-cream/60">
                      {space.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex w-full flex-col items-center gap-3 rounded-sm border border-rose/25 bg-rose/10 px-6 py-5 text-center lg:flex-row lg:items-center lg:gap-4 lg:text-left"
          >
            <Users size={28} className="shrink-0 text-blush" aria-hidden="true" />
            <p className="font-serif text-lg italic text-blush">
              {ABOUT_COPY.capacity}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
