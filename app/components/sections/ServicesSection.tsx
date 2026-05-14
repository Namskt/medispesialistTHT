import { SectionHeader } from "../ui/SectionHeader";

const StethoscopeIcon = () => (
 <svg
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth={1.75}
  strokeLinecap="round"
  strokeLinejoin="round"
  className="h-5 w-5 text-teal-700"
 >
  <path d="M4.5 12a4.5 4.5 0 0 0 9 0v-2a4.5 4.5 0 0 0-9 0v2z" />
  <path d="M13.5 12a4.5 4.5 0 0 0 4.5 4.5" />
  <circle cx="18" cy="17" r="1.5" />
  <path d="M6.5 4v2" />
  <path d="M10.5 4v2" />
 </svg>
);

const SearchBodyIcon = () => (
 <svg
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth={1.75}
  strokeLinecap="round"
  strokeLinejoin="round"
  className="h-5 w-5 text-teal-700"
 >
  <circle cx="11" cy="11" r="7" />
  <path d="m21 21-4.35-4.35" />
  <path d="M8 11h6" />
  <path d="M11 8v6" />
 </svg>
);

const EarCleanIcon = () => (
 <svg
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth={1.75}
  strokeLinecap="round"
  strokeLinejoin="round"
  className="h-5 w-5 text-teal-700"
 >
  <path d="M6 8a6 6 0 0 1 12 0c0 3.5-2.5 5.5-3 8.5" />
  <path d="M15 8a3 3 0 0 0-6 0c0 2 1.5 3 2 5" />
  <path d="M11 13.5c.5 1 1.5 1.5 2 2.5" />
  <circle cx="11" cy="19" r="2" />
  <path d="M20 4l-2 2" />
  <path d="M20 8h-2" />
 </svg>
);

const WindIcon = () => (
 <svg
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth={1.75}
  strokeLinecap="round"
  strokeLinejoin="round"
  className="h-5 w-5 text-teal-700"
 >
  <path d="M12 3c0 0-3 4-3 9c0 2 1 3 3 3s3-1 3-3" />
  <path d="M5 8l1.5 1.5" />
  <path d="M3 13h2" />
  <path d="M19 8l-1.5 1.5" />
  <path d="M21 13h-2" />
  <path d="M9 19c0 0 0 1 3 1s3-1 3-1" />
 </svg>
);

const UsersIcon = () => (
 <svg
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth={1.75}
  strokeLinecap="round"
  strokeLinejoin="round"
  className="h-5 w-5 text-teal-700"
 >
  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
  <circle cx="9" cy="7" r="4" />
  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
 </svg>
);

const services = [
 {
  title: "Konsultasi dokter spesialis THT",
  description:
   "Pasien dapat menyampaikan keluhan secara langsung kepada dokter untuk mendapatkan evaluasi awal dan arahan penanganan yang sesuai.",
  icon: StethoscopeIcon,
 },
 {
  title: "Pemeriksaan telinga, hidung, dan tenggorokan",
  description:
   "Pemeriksaan menyeluruh untuk membantu dokter memahami kondisi pasien secara lebih akurat sebelum menentukan langkah selanjutnya.",
  icon: SearchBodyIcon,
 },
 {
  title: "Pembersihan kotoran telinga",
  description:
   "Tindakan dilakukan dengan prosedur yang aman dan disesuaikan dengan kondisi masing-masing pasien, tanpa perlu khawatir.",
  icon: EarCleanIcon,
 },
 {
  title: "Pemeriksaan sinus dan alergi hidung",
  description:
   "Evaluasi keluhan seperti hidung tersumbat, bersin berulang, atau gejala sinusitis yang sering kambuh.",
  icon: WindIcon,
 },
 {
  title: "Layanan untuk anak dan dewasa",
  description:
   "Konsultasi tersedia untuk semua usia — baik pasien anak maupun dewasa — dengan pendekatan yang nyaman dan tidak terburu-buru.",
  icon: UsersIcon,
 },
];

export function ServicesSection() {
 return (
  <section id="layanan" className="bg-slate-50 py-20 lg:px-8">
   <div className="container-medical">
    <SectionHeader
     eyebrow="Layanan"
     title="Apa yang Tersedia di Sini"
     description="Setiap pemeriksaan dilakukan secara langsung oleh dokter spesialis. Pasien diberi waktu yang cukup untuk menyampaikan keluhan dan mendapatkan penjelasan yang memadai."
    />

    <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
     {services.map((service) => (
      <article
       key={service.title}
       className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
      >
       <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50">
        <service.icon />
       </div>

       <h3 className="font-semibold text-md text-slate-900">{service.title}</h3>

       <p className="mt-3 text-sm leading-7 text-slate-600">
        {service.description}
       </p>
      </article>
     ))}
    </div>
   </div>
  </section>
 );
}
