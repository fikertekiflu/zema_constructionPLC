import Link from "next/link";
import { DISCIPLINES } from "@/data/siteData";

export default function DisciplinesPage() {
  return (
    <div className="px-4 md:px-6 py-16 md:py-24 max-w-[1440px] mx-auto space-y-14">
      <div className="space-y-6 border-b border-black/15 pb-12">
        <span className="mono-badge">
          <span className="w-1.5 h-1.5 rounded-full bg-[#171715]" />
          Disciplines
        </span>
        <h1 className="text-[clamp(2.2rem,5vw,4.5rem)] font-medium uppercase leading-[1.0] tracking-[-0.025em] max-w-3xl">
          Three disciplines united by one studio ethos
        </h1>
      </div>

      <div className="space-y-8">
        {DISCIPLINES.map((d) => (
          <Link
            key={d.slug}
            href={`/discipline/${d.slug}`}
            className="group grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-black/15 pb-8"
          >
            <div className="md:col-span-5 aspect-[16/10] overflow-hidden bg-[#cfcdc9]">
              <img
                src={d.image}
                alt={d.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="md:col-span-7 space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#7b7a73]">
                {d.eyebrow}
              </span>
              <h2 className="text-3xl md:text-4xl font-medium">{d.title}</h2>
              <p className="text-base text-[#4a4945] max-w-xl">
                {d.description}
              </p>
              <span className="inline-block font-mono text-xs uppercase tracking-[0.08em] text-[#583939] pt-2">
                Explore {d.title} →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

