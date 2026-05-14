interface SectionHeaderProps {
 eyebrow: string;
 title: string;
 description: string;
}

export function SectionHeader({
 eyebrow,
 title,
 description,
}: SectionHeaderProps) {
 return (
  <div className="mx-auto max-w-2xl text-center">
   {eyebrow ? (
    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
     {eyebrow}
    </p>
   ) : null}

   <h2 className="text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
    {title}
   </h2>

   {description ? (
    <p className="mt-4 text-base leading-7 text-slate-600">{description}</p>
   ) : null}
  </div>
 );
}
