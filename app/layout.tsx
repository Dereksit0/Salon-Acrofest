import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import WhatsappFloatingButton from "@/components/WhatsappFloatingButton";
import { SITE } from "@/lib/constants";
import { getLocalBusinessJsonLd, getFaqJsonLd } from "@/lib/structured-data";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Acrofest Salón | Salón de Bodas en San Pedro Cholula, Puebla",
    template: "%s | Acrofest Salón",
  },
  description:
    "Acrofest Salón es el salón de eventos y bodas en San Pedro Cholula, Puebla, con capacidad para 100 a 550 invitados. Elegantes instalaciones, atención personalizada y el escenario perfecto para tu boda.",
  keywords: [
    "salón de bodas Puebla",
    "salón de eventos San Pedro Cholula",
    "salón para bodas Cholula",
    "salón de fiestas Puebla",
    "salón de eventos Puebla capital",
    "salón para XV años Puebla",
    "renta de salón para bodas Cholula",
    "Acrofest Salón",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    title: "Acrofest Salón | Salón de Bodas en San Pedro Cholula, Puebla",
    description:
      "El escenario perfecto para el día más especial de tu vida. Salón de bodas y eventos en San Pedro Cholula, Puebla, para 100 a 550 invitados.",
    url: SITE.url,
    siteName: "Acrofest Salón",
    locale: "es_MX",
    type: "website",
    images: [
      {
        url: "/hero/hero.png",
        width: 2072,
        height: 759,
        alt: "Acrofest Salón - Salón de bodas en San Pedro Cholula, Puebla",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Acrofest Salón | Salón de Bodas en San Pedro Cholula, Puebla",
    description:
      "El escenario perfecto para el día más especial de tu vida. San Pedro Cholula, Puebla.",
    images: ["/hero/hero.png"],
  },
  alternates: {
    canonical: SITE.url,
  },
};

export const viewport: Viewport = {
  themeColor: "#171717",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getLocalBusinessJsonLd();
  const faqJsonLd = getFaqJsonLd();

  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-cream">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        {children}
        <WhatsappFloatingButton />
      </body>
    </html>
  );
}
