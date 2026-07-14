"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ABOUT_COPY } from "@/lib/constants";

export default function About() {
  return (
    <section id="sobre" className="relative overflow-hidden bg-black py-24 sm:py-32">
      <div
        className="glow-blob top-0 left-1/4 h-72 w-72 bg-rose/10"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left"
        >
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-blush">
            Sobre el salón
          </p>
          <h2 className="mt-4 font-serif text-4xl font-medium leading-tight text-cream sm:text-5xl">
            Un espacio diseñado para momentos inolvidables
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-cream/70 sm:text-lg lg:max-w-none">
            {ABOUT_COPY.paragraph}
          </p>
          <div className="mt-8 flex max-w-sm flex-col items-center border-t-2 border-rose pt-5 lg:max-w-none lg:items-start lg:border-l-2 lg:border-t-0 lg:pl-5 lg:pt-0">
            <p className="font-serif text-xl italic text-blush">
              {ABOUT_COPY.capacity}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="order-1 lg:order-2"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
            <Image
              src="/boda/boda.png"
              alt="Primer baile de los novios en Acrofest Salón"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-4 border border-blush/30" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
