import ActionButton from "@/components/ActionButton";
import { ACHIEVEMENTS, STUDIO_INFO } from "@/data/siteData";

export default function AboutPage() {
  return (
    <div className="px-4 md:px-6 py-16 md:py-24 max-w-[1440px] mx-auto space-y-20">
      <div className="space-y-6 border-b border-black/15 pb-12">
        <span className="mono-badge">
          <span className="w-1.5 h-1.5 rounded-full bg-[#171715]" />
          About Studio
        </span>
        <h1 className="text-[clamp(2.2rem,5vw,4.5rem)] font-medium uppercase leading-[1.0] tracking-[-0.025em] max-w-4xl">
          Deliberate architecture shaped by clarity, climate, and craft.
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-5">
          <div className="aspect-[4/5] overflow-hidden bg-[#cfcdc9]">
            <img
              src="/assets/small-portrait3.avif"
              alt={STUDIO_INFO.founder}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mt-4">
            <p className="text-lg font-medium">{STUDIO_INFO.founder}</p>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#7b7a73]">
              {STUDIO_INFO.founderRole}
            </p>
          </div>
        </div>

        <div className="md:col-span-7 space-y-6 text-lg leading-relaxed text-[#2a2826]">
          <p>
            Founded in {STUDIO_INFO.foundedYear} in Addis Ababa, {STUDIO_INFO.fullName} is a deliberately small architectural and interior design practice. Every project is led directly by the principal architect from initial site reading through to handover.
          </p>
          <p>
            Working across Ethiopia and East Africa, we pair local basalt, travertine, and sustainably harvested highland timber with disciplined spatial proportion and natural daylight.
          </p>
          <div className="pt-4">
            <ActionButton href="/consultation" label="Book Consultation" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-6 border-t border-black/15 pt-12">
        {ACHIEVEMENTS.map((a) => (
          <div key={a.label}>
            <p className="text-3xl md:text-4xl font-medium">{a.value}</p>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#7b7a73] mt-1">
              {a.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

