import { SITE, REVIEWS, FAQS } from "@/lib/constants";

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "BanquetHall",
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    description:
      "Salón de bodas y eventos en San Pedro Cholula, Puebla, con capacidad para 100 a 550 invitados.",
    url: SITE.url,
    telephone: SITE.phoneE164,
    image: [
      `${SITE.url}/hero/hero.png`,
      `${SITE.url}/gallery/img1.png`,
      `${SITE.url}/gallery/img2.png`,
    ],
    logo: `${SITE.url}${SITE.logo}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "San Pedro Cholula",
      addressRegion: "Puebla",
      addressCountry: "MX",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.lat,
      longitude: SITE.lng,
    },
    hasMap: SITE.googleMapsUrl,
    sameAs: [SITE.googleMapsUrl],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      bestRating: "5",
      reviewCount: String(REVIEWS.length),
    },
    review: REVIEWS.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      reviewRating: {
        "@type": "Rating",
        ratingValue: String(r.rating),
        bestRating: "5",
      },
      reviewBody: r.comment,
    })),
  };
}

export function getFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
