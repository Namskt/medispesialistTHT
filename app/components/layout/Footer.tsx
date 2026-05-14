import { siteConfig } from "../constants/site";

export function Footer() {
 return (
  <footer className="border-t border-slate-200 bg-white px-5 py-8 lg:px-8">
   <div className="mx-auto flex container-medical flex-col gap-3 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
    <p>
     © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
    </p>

    <p>Konsultasi THT anak dan dewasa.</p>
   </div>
  </footer>
 );
}
