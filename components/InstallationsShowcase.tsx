"use client";

import { motion } from "framer-motion";
import { FEATURED_VIDEOS } from "@/lib/constants";
import BrandedVideo from "@/components/BrandedVideo";

export default function InstallationsShowcase() {
  return (
    <section id="conoce" className="relative overflow-hidden bg-black py-24 sm:py-32">
      <div
        className="glow-blob top-1/3 right-0 h-80 w-80 bg-rose/10"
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
            Descubre Acrofest
          </p>
          <h2 className="mt-4 font-serif text-4xl font-medium text-cream sm:text-5xl">
            Conoce el mejor salón de eventos en Puebla
          </h2>
          <p className="mt-4 text-cream/65">
            Recorre nuestras instalaciones y los detalles que hacen de cada
            celebración una experiencia inolvidable.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {FEATURED_VIDEOS.map((video, i) => (
            <motion.div
              key={video.src}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="overflow-hidden rounded-sm border border-border bg-surface"
            >
              <BrandedVideo
                src={video.src}
                poster={video.poster}
                title={video.title}
                aspectClassName="aspect-video"
                autoPlayMuted
                startAt={video.startAt}
                bare
              />
              <div className="p-6">
                <h3 className="font-serif text-2xl font-medium text-cream">
                  {video.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/65">
                  {video.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
