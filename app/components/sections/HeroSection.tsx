import { siteConfig } from "../constants/site";
import { WhatsAppButton } from "../ui/WhatsAppButton";
import doctorImag from "../../../public/images/doctor-tht.png";
import Image from "next/image";

export function HeroSection() {
 return (
  <section className="relative overflow-hidden bg-linear-to-b from-teal-50 via-white to-white">
   <div className="mx-auto grid min-h-[calc(100vh-73px)] container-medical items-center gap-12 py-20 lg:grid-cols-2 lg:px-8">
    <div>
     <p className="mb-5 inline-flex rounded-full border border-teal-200 bg-white px-4 py-2 text-sm font-medium text-teal-800">
      Spesialis THT — Anak & Dewasa
     </p>

     <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl lg:text-6xl">
      Tempat yang tepat untuk memahami keluhan THT Anda
     </h1>

     <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
      Banyak keluhan telinga, hidung, dan tenggorokan terasa ringan namun
      memengaruhi kenyamanan sehari-hari. Di sini, setiap keluhan diperiksa
      langsung oleh dokter spesialis dan mendapat penjelasan yang jelas.
     </p>

     <div className="mt-8 flex flex-col gap-4 sm:flex-row">
      <WhatsAppButton label="Buat Janji via WhatsApp" className="p-4" />

      <a
       href="#layanan"
       className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
      >
       Lihat Layanan
      </a>
     </div>
    </div>

    <div className="relative">
     <div className="rounded-4xl border border-teal-100 bg-white p-4 shadow-xl shadow-teal-900/10">
      <div className="aspect-4/5 rounded-3xl bg-cover bg-center">
       <Image
        src={doctorImag}
        alt="Dokter spesialis THT"
        fill
        priority
        className="object-cover object-center"
       />
      </div>
     </div>

     <div className="absolute -bottom-6 left-6 max-w-xs rounded-2xl border border-slate-100 bg-white p-5 shadow-lg">
      <p className="text-sm font-semibold text-slate-950">
       Pemeriksaan yang tidak terburu-buru
      </p>
      <p className="mt-2 text-sm leading-6 text-slate-600">
       Dokter meluangkan waktu untuk mendengar keluhan dan memberikan penjelasan
       yang mudah dipahami.
      </p>
     </div>
    </div>
   </div>
  </section>
 );
}
