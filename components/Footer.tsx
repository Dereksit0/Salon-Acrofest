import Image from "next/image";
import { MessageCircle, MapPin, Phone, Star, ExternalLink } from "lucide-react";
import { NAV_LINKS, SITE, WHATSAPP_LINK } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-black text-cream/70">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-4 lg:gap-8 lg:px-10">
        <div className="flex flex-col items-center gap-4 sm:items-start">
          <div className="rounded-xl bg-cream px-5 py-3">
            <Image
              src={SITE.logo}
              alt="Acrofest Salón & Eventos"
              width={220}
              height={107}
              className="h-11 w-auto"
            />
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-cream/55">
            El escenario perfecto para bodas y eventos en San Pedro Cholula,
            Puebla.
          </p>
          <div className="flex items-center gap-1.5">
            <Star size={14} className="fill-blush text-blush" aria-hidden="true" />
            <span className="text-sm text-cream/70">
              {SITE.rating} en Google Maps
            </span>
          </div>
        </div>

        <div>
          <h3 className="font-serif text-lg text-cream">Navegación</h3>
          <ul className="mt-4 flex flex-col gap-3 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-blush">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-lg text-cream">Contacto</h3>
          <ul className="mt-4 flex flex-col items-center gap-3 text-sm sm:items-start">
            <li>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-blush"
              >
                <Phone size={14} className="shrink-0" aria-hidden="true" />
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <MapPin size={14} className="shrink-0" aria-hidden="true" />
              {SITE.location}, México
            </li>
            <li>
              <a
                href={SITE.googleMapsReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-blush"
              >
                Ver reseñas en Google
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-center gap-4 sm:items-start">
          <h3 className="font-serif text-lg text-cream">¿Listo para cotizar?</h3>
          <p className="max-w-xs text-sm text-cream/55">
            Escríbenos por WhatsApp y te respondemos con toda la información
            de tu evento.
          </p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escríbenos por WhatsApp"
            className="inline-flex items-center gap-2 rounded-full bg-rose px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-rose-dark"
          >
            <MessageCircle size={16} aria-hidden="true" />
            Cotizar ahora
          </a>
        </div>
      </div>

      <div className="border-t border-border px-6 py-6 lg:px-10">
        <p className="text-center text-xs text-cream/40">
          © {new Date().getFullYear()} Acrofest Salón. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
