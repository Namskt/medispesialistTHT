"use client";

import { siteConfig } from "../constants/site";
import { createWhatsAppLink } from "../lib/whatsapp";

interface WhatsAppButtonProps {
 label: string;
 className: string;
}

export function WhatsAppButton({ label, className }: WhatsAppButtonProps) {
 const message =
  "Halo Dok, saya ingin membuat janji konsultasi THT. Apakah tersedia jadwal praktik?";

 const whatsappUrl = createWhatsAppLink(siteConfig.whatsappNumber, message);

 return (
  <a
   href={whatsappUrl}
   target="_blank"
   rel="noopener noreferrer"
   className={`inline-flex items-center justify-center rounded-full bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 ${className}`}
  >
   {label}
  </a>
 );
}
