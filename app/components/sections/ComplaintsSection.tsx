import {
 Ear,
 Wind,
 Flower2,
 ThumbsDown,
 CircleDot,
 Volume2,
 RotateCcw,
 Droplets,
} from "lucide-react";

import { SectionHeader } from "../ui/SectionHeader";

const complaints = [
 {
  title: "Telinga nyeri / berdengung",
  icon: Ear,
 },
 {
  title: "Hidung tersumbat / sinusitis",
  icon: Wind,
 },
 {
  title: "Alergi hidung",
  icon: Flower2,
 },
 {
  title: "Sakit tenggorokan",
  icon: ThumbsDown,
 },
 {
  title: "Amandel",
  icon: CircleDot,
 },
 {
  title: "Gangguan pendengaran",
  icon: Volume2,
 },
 {
  title: "Vertigo",
  icon: RotateCcw,
 },
 {
  title: "Mimisan",
  icon: Droplets,
 },
];

export function ComplaintsSection() {
 return (
  <section id="keluhan" className="bg-white py-20">
   <div className="container-medical">
    <SectionHeader
     eyebrow="Keluhan yang Ditangani"
     title="Keluhan THT yang Bisa Dikonsultasikan"
     description="Berbagai keluhan pada telinga, hidung, dan tenggorokan dapat diperiksa agar pasien mendapatkan arahan yang lebih jelas."
    />

    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
     {complaints.map((item) => {
      const Icon = item.icon;

      return (
       <div
        key={item.title}
        className="group text-md rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/10"
       >
        s
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 transition-all duration-300 group-hover:bg-teal-700 group-hover:text-white">
         <Icon size={24} strokeWidth={2.2} />
        </div>
        <h3 className="font-bold leading-snug text-slate-950">{item.title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-500">
         Keluhan dapat dikonsultasikan untuk mendapatkan arahan pemeriksaan yang
         sesuai.
        </p>
       </div>
      );
     })}
    </div>
   </div>
  </section>
 );
}
