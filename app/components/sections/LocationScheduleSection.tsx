import { siteConfig } from "../constants/site";
import { SectionHeader } from "../ui/SectionHeader";
import { WhatsAppButton } from "../ui/WhatsAppButton";

export function LocationScheduleSection() {
 return (
  <section id="lokasi" className="bg-slate-50 py-20 lg:px-8">
   <div className="container-medical">
    <SectionHeader
     eyebrow="Lokasi & Jadwal"
     title="Cara Membuat Janji"
     description="Hubungi admin terlebih dahulu untuk memastikan jadwal dan ketersediaan — agar kedatangan Anda lebih terencana dan tidak perlu menunggu lama."
    />

    <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
     <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold text-slate-950">
       Informasi Praktik
      </h3>

      <div className="mt-6 space-y-6">
       <div>
        <p className="text-sm font-semibold text-slate-950">Alamat</p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
         {siteConfig.address}
        </p>
       </div>

       <div>
        <p className="text-sm font-semibold text-slate-950">Jadwal Praktik</p>
        <p className="mt-1 text-sm text-slate-500">
         Konfirmasi ketersediaan sebaiknya dilakukan sehari sebelumnya.
        </p>

        <div className="mt-3 space-y-3">
         {siteConfig.practiceHours.map((schedule) => (
          <div
           key={schedule.day}
           className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm"
          >
           <span className="font-medium text-slate-700">{schedule.day}</span>
           <span className="text-slate-600">{schedule.time}</span>
          </div>
         ))}
        </div>
       </div>

       <WhatsAppButton label="Hubungi via WhatsApp" className="w-full" />
      </div>
     </div>

     <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <iframe
       title="Lokasi Klinik"
       src="https://www.google.com/maps?q=Jakarta&output=embed"
       className="h-105 w-full border-0"
       loading="lazy"
      />
     </div>
    </div>
   </div>
  </section>
 );
}
