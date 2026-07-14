"use client";

import { MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/constants";

export default function WhatsappFloatingButton() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Cotiza tu evento por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-rose text-cream shadow-lg shadow-rose/30 transition-transform hover:scale-105"
    >
      <span className="absolute inset-0 rounded-full bg-rose animate-ping opacity-40" />
      <MessageCircle size={26} className="relative" aria-hidden="true" />
    </a>
  );
}
