import { notFound } from "next/navigation";
import ActionButton from "@/components/ActionButton";
import { PROJECTS } from "@/data/siteData";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="px-4 md:px-6 py-16 md:py-24 max-w-[1440px] mx-auto space-y-14">
      <div className="space-y-4 border-b border-black/15 pb-10">
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#7b7a73]">
          {project.category} — {project.year}
        </span>
        <h1 className="text-[clamp(2.2rem,5vw,4.5rem)] font-medium uppercase leading-[1.0] tracking-[-0.025em]">
          {project.title}
        </h1>
        <p className="text-xl text-[#4a4945] max-w-3xl">{project.summary}</p>
      </div>

      <div className="aspect-[16/9] overflow-hidden bg-[#cfcdc9]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-7 space-y-5 text-lg leading-relaxed text-[#2a2826]">
          {project.description.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
          <div className="pt-4">
            <ActionButton href="/consultation" label="Inquire About a Project" />
          </div>
        </div>

        <div className="md:col-span-5 border-t md:border-t-0 md:border-l border-black/15 pt-6 md:pt-0 md:pl-8 space-y-4">
          {project.details.map((d) => (
            <div
              key={d.label}
              className="flex items-center justify-between border-b border-black/10 pb-3"
            >
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#7b7a73]">
                {d.label}
              </span>
              <span className="text-sm font-medium">{d.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="aspect-[16/9] overflow-hidden bg-[#cfcdc9]">
        <img
          src={project.secondaryImage}
          alt={`${project.title} interior`}
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}

