import { notFound } from "next/navigation";
import ActionButton from "@/components/ActionButton";
import { DISCIPLINES } from "@/data/siteData";

export function generateStaticParams() {
  return DISCIPLINES.map((d) => ({ slug: d.slug }));
}

export default async function DisciplineDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const discipline = DISCIPLINES.find((d) => d.slug === slug);
  if (!discipline) notFound();

  return (
    <div className="px-4 md:px-6 py-16 md:py-24 max-w-[1440px] mx-auto space-y-14">
      <div className="space-y-4 border-b border-black/15 pb-10">
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#7b7a73]">
          {discipline.eyebrow}
        </span>
        <h1 className="text-[clamp(2.2rem,5vw,4.2rem)] font-medium uppercase leading-[1.02] tracking-[-0.02em]">
          {discipline.title}
        </h1>
        <p className="text-xl text-[#4a4945] max-w-2xl">
          {discipline.summary}
        </p>
      </div>

      <div className="aspect-[16/8] overflow-hidden bg-[#cfcdc9]">
        <img
          src={discipline.image}
          alt={discipline.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-7 space-y-6">
          <p className="text-lg leading-relaxed text-[#2a2826]">
            {discipline.description}
          </p>
          <ActionButton href="/projects" label="View Projects" />
        </div>
        <div className="md:col-span-5 border-t md:border-t-0 md:border-l border-black/15 pt-6 md:pt-0 md:pl-8">
          <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[#7b7a73] mb-4">
            Practice Pillars
          </h3>
          <ul className="space-y-3">
            {discipline.pillars.map((pillar) => (
              <li
                key={pillar}
                className="border-b border-black/10 pb-3 text-base font-medium"
              >
                {pillar}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

