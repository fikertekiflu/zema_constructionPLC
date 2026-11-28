import Link from "next/link";
import { PROJECTS } from "@/data/siteData";

export default function ProjectsPage() {
  return (
    <div className="px-4 md:px-6 py-16 md:py-24 max-w-[1440px] mx-auto space-y-14">
      <div className="space-y-6 border-b border-black/15 pb-12">
        <span className="mono-badge">
          <span className="w-1.5 h-1.5 rounded-full bg-[#171715]" />
          Selected Works
        </span>
        <h1 className="text-[clamp(2.2rem,5vw,4.5rem)] font-medium uppercase leading-[1.0] tracking-[-0.025em]">
          Projects
        </h1>
      </div>

      <div className="space-y-14">
        {PROJECTS.map((project) => (
          <Link
            key={project.slug}
            href={`/project/${project.slug}`}
            className="group block space-y-5 border-b border-black/15 pb-12"
          >
            <div className="aspect-[16/8.5] overflow-hidden bg-[#cfcdc9]">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
              <div className="md:col-span-5">
                <h2 className="text-3xl md:text-4xl font-medium group-hover:underline underline-offset-4">
                  {project.title}
                </h2>
              </div>
              <div className="md:col-span-5">
                <p className="text-sm md:text-base text-[#4a4945]">
                  {project.summary}
                </p>
              </div>
              <div className="md:col-span-2 md:text-right font-mono text-xs uppercase tracking-[0.08em] text-[#7b7a73]">
                {project.year}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

