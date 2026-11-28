import { notFound } from "next/navigation";
import ActionButton from "@/components/ActionButton";
import { SERVICES } from "@/data/siteData";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div className="px-4 md:px-6 py-16 md:py-24 max-w-[1440px] mx-auto space-y-14">
      <div className="space-y-4 border-b border-black/15 pb-10">
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#7b7a73]">
          Service — {service.metric}
        </span>
        <h1 className="text-[clamp(2.2rem,5vw,4.2rem)] font-medium uppercase leading-[1.02] tracking-[-0.02em]">
          {service.title}
        </h1>
        <p className="text-xl text-[#4a4945] max-w-2xl">{service.subtitle}</p>
      </div>

      <div className="aspect-[16/8] overflow-hidden bg-[#cfcdc9]">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-7 space-y-6">
          <h2 className="text-2xl font-medium">Overview</h2>
          <p className="text-lg leading-relaxed text-[#2a2826]">
            {service.description}
          </p>
          <ActionButton href="/consultation" label="Discuss your project" />
        </div>
        <div className="md:col-span-5 border-t md:border-t-0 md:border-l border-black/15 pt-6 md:pt-0 md:pl-8">
          <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[#7b7a73] mb-4">
            Key Deliverables
          </h3>
          <ul className="space-y-3">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="border-b border-black/10 pb-3 text-base font-medium"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

