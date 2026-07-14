"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, Car, ShieldCheck, Signpost, Star } from "lucide-react";
import { SITE } from "@/lib/constants";

const HIGHLIGHTS = [
  { icon: Car, label: "Estacionamiento amplio" },
  { icon: Signpost, label: "Fácil acceso desde la ciudad" },
  { icon: ShieldCheck, label: "Zona segura y bien iluminada" },
];

export default function LocationMap() {
  return (
    <section id="ubicacion" className="relative overflow-hidden bg-black py-24 sm:py-32">
      <div
        className="glow-blob bottom-0 left-0 h-72 w-72 bg-rose/10"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-blush">
            Ubicación
          </p>
          <h2 className="mt-4 font-serif text-4xl font-medium text-cream sm:text-5xl">
            Fácil de llegar, fácil de disfrutar
          </h2>
          <div className="mt-6 flex items-start gap-3">
            <MapPin className="mt-1 shrink-0 text-rose" size={22} aria-hidden="true" />
            <p className="text-lg text-cream/75">{SITE.location}, México</p>
          </div>

          <ul className="mt-6 flex flex-col items-center gap-3 lg:items-start">
            {HIGHLIGHTS.map((item) => (
              <li key={item.label} className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose/10 text-rose">
                  <item.icon size={16} aria-hidden="true" />
                </span>
                <span className="text-sm text-cream/70">{item.label}</span>
              </li>
            ))}
          </ul>

          <a
            href={SITE.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-rose px-8 py-3.5 text-sm font-medium text-cream shadow-lg shadow-rose/20 transition-transform hover:scale-[1.03] hover:bg-rose-dark"
          >
            <Navigation size={17} aria-hidden="true" />
            Cómo llegar
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="aspect-4/3 w-full overflow-hidden rounded-sm border border-border p-1.5">
            <iframe
              src={SITE.googleMapsEmbedUrl}
              title="Ubicación de Acrofest Salón en San Pedro Cholula, Puebla"
              className="map-dark h-full w-full rounded-[2px]"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="absolute -bottom-5 left-5 flex items-center gap-2 rounded-sm border border-rose/25 bg-black px-4 py-3 shadow-xl shadow-black/40">
            <Star size={16} className="fill-blush text-blush" aria-hidden="true" />
            <span className="font-serif text-lg font-medium text-cream">
              {SITE.rating}
            </span>
            <span className="text-xs text-cream/55">en Google Maps</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
