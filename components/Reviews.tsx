"use client";

import { motion } from "framer-motion";
import { Star, ExternalLink, BadgeCheck, Quote } from "lucide-react";
import { REVIEWS, SITE } from "@/lib/constants";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} de 5 estrellas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={15}
          className={i < rating ? "fill-blush text-blush" : "text-border"}
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="resenas" className="relative overflow-hidden bg-surface py-24 sm:py-32">
      <div
        className="glow-blob top-0 right-1/3 h-72 w-72 bg-rose/10"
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
            Reseñas de Google
          </p>
          <h2 className="mt-4 font-serif text-4xl font-medium text-cream sm:text-5xl">
            Lo que dicen quienes ya celebraron con nosotros
          </h2>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-8">
            <div className="flex items-center gap-2">
              <span className="font-serif text-3xl font-medium text-rose">
                {SITE.rating}
              </span>
              <Stars rating={5} />
            </div>
            <p className="text-sm font-medium text-cream/70">
              {SITE.recommendPercentage} de las parejas recomiendan Acrofest Salón
            </p>
          </div>
        </motion.div>

        <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="break-inside-avoid rounded-sm border border-border bg-black p-6"
            >
              <Quote
                size={26}
                className="mb-3 text-rose/40"
                aria-hidden="true"
                fill="currentColor"
              />
              <p className="text-sm leading-relaxed text-cream/75">
                {review.comment}
              </p>

              <div className="mt-5 border-t border-border pt-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose/15 font-serif text-lg font-medium text-rose">
                    {review.name.charAt(0)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-sm font-medium text-cream">
                        {review.name}
                      </p>
                      {review.localGuide && (
                        <BadgeCheck
                          size={14}
                          className="shrink-0 text-blush"
                          aria-label="Local Guide de Google"
                        />
                      )}
                    </div>
                    <p className="truncate text-xs text-cream/45">
                      {review.meta ? `${review.meta} · ` : ""}
                      {review.date}
                    </p>
                  </div>
                </div>
                <div className="mt-3">
                  <Stars rating={review.rating} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 text-center">
          <a
            href={SITE.googleMapsReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-blush underline decoration-rose decoration-2 underline-offset-4 hover:text-cream"
          >
            Ver todas las reseñas en Google Maps
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
