"use client";

import { motion } from "framer-motion";
import { VIDEOS } from "@/lib/constants";
import BrandedVideo from "@/components/BrandedVideo";

export default function VideoTestimonials() {
  return (
    <section id="videos" className="bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-blush">
            Videos
          </p>
          <h2 className="mt-4 font-serif text-4xl font-medium text-cream sm:text-5xl">
            Momentos que se viven en Acrofest
          </h2>
          <p className="mt-4 text-cream/65">
            Mariachi en vivo, pista encendida y shows que sorprenden a todos
            los invitados.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {VIDEOS.map((video, i) => (
            <motion.div
              key={video.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <BrandedVideo
                src={video.src}
                poster={video.poster}
                title={video.title}
                aspectClassName="aspect-9/16"
              />
              <p className="mt-2 text-sm font-medium text-cream/70">
                {video.title}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
