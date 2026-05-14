import Image from "next/image";
import { SectionHeader } from "../ui/SectionHeader";
import { siteConfig } from "../constants/site";

export function DoctorProfileSection() {
 const doctor = siteConfig.doctor;

 return (
  <section id="dokter" className="bg-white py-24 lg:px-8">
   <div className="container-medical">
    <SectionHeader
     eyebrow="Tenaga Medis Profesional"
     title="Keahlian Spesialis THT yang Mengutamakan Pasien"
     description="Setiap diagnosis dilakukan dengan ketelitian tinggi dan dukungan teknologi medis untuk memastikan solusi terbaik bagi kesehatan telinga, hidung, dan tenggorok Anda."
    />

    <div className="mt-16 grid items-stretch gap-12 rounded-[2.5rem] border border-slate-200 bg-slate-50/50 p-6 md:grid-cols-[0.85fr_1.15fr] md:p-12">
     <div className="relative min-h-100 overflow-hidden rounded-4xl bg-white shadow-sm">
      <Image
       src={doctor.photo}
       alt={doctor.name}
       fill
       className="object-cover object-top"
       priority
      />
     </div>

     <div className="flex flex-col justify-center">
      <div className="space-y-1">
       <p className="text-xs font-bold uppercase tracking-[0.25em] text-teal-700">
        {doctor.title}
       </p>
       <h3 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
        {doctor.name}
       </h3>
      </div>

      <div className="mt-8 border-l-2 border-teal-600/30 pl-6">
       <p className="text-lg leading-relaxed text-slate-600">
        {doctor.experience ||
         "Berfokus pada pelayanan kesehatan THT-KL yang komprehensif, mulai dari pemeriksaan rutin hingga tindakan prosedural dengan standar keamanan tinggi."}
       </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
       <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
         Lokasi Praktik
        </p>
        <p className="mt-3 font-semibold leading-relaxed text-slate-800">
         {doctor.practicePlace}
        </p>
       </div>

       <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
         Filosofi Klinis
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
         Mengutamakan komunikasi dua arah agar pasien memahami kondisi
         kesehatannya secara utuh.
        </p>
       </div>
      </div>

      <div className="mt-10 pt-6 border-t border-slate-200">
       <p className="text-sm text-slate-500 italic">
        *Jadwal praktik dapat berubah sewaktu-waktu, silakan konfirmasi melalui
        kontak tersedia.
       </p>
      </div>
     </div>
    </div>
   </div>
  </section>
 );
}
