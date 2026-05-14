import Image from "next/image";

import { siteConfig } from "../constants/site";
import { WhatsAppButton } from "../ui/WhatsAppButton";

const navItems = [
 { label: "Keluhan", href: "#keluhan" },
 { label: "Layanan", href: "#layanan" },
 { label: "Dokter", href: "#dokter" },
 { label: "Lokasi", href: "#lokasi" },
];

export function Navbar() {
 return (
  <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
   <div className="mx-auto grid container-medical grid-cols-[1fr_auto_1fr] items-center px-5 py-4 lg:px-8">
    {/* Logo kiri */}
    <a href="#" className="flex items-center justify-start">
     <Image
      src="/logo.png"
      alt={siteConfig.name}
      width={220}
      height={70}
      priority
      className="h-14 w-auto object-contain"
     />
    </a>

    {/* Menu tengah */}
    <nav className="hidden items-center justify-center gap-9 md:flex">
     {navItems.map((item) => (
      <a
       key={item.href}
       href={item.href}
       className="font-semibold text-sm text-slate-700 transition hover:text-teal-700"
      >
       {item.label}
      </a>
     ))}
    </nav>

    {/* Button kanan */}
    <div className="hidden justify-end md:flex">
     <WhatsAppButton
      label="Buat Janji via WhatsApp"
      className="px-5 py-3 text-sm font-semibold"
     />
    </div>
   </div>
  </header>
 );
}
