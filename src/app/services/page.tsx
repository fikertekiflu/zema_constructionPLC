import Link from "next/link";
import { SERVICES } from "@/data/siteData";

export default function ServicesPage() {
  return (
    <div className="px-4 md:px-6 py-16 md:py-24 max-w-[1440px] mx-auto space-y-16">
      <div className="space-y-6 border-b border-black/15 pb-12">
        <span className="mono-badge">
          <span className="w-1.5 h-1.5 rounded-full bg-[#171715]" />
          Services
        </span>
        <h1 className="text-[clamp(2.2rem,5vw,4.5rem)] font-medium uppercase leading-[1.0] tracking-[-0.025em] max-w-3xl">
          Architectural &amp; interior design solutions
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {SERVICES.map((service) => (
          <Link
            key={service.slug}
            href={`/service/${service.slug}`}
            className="group border border-black/15 bg-[#e6e5e2] overflow-hidden flex flex-col"
          >
            <div className="aspect-[16/10] overflow-hidden bg-[#cfcdc9]">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-6 md:p-8 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#7b7a73]">
                  {service.metric}
                </span>
                <h2 className="text-2xl md:text-3xl font-medium">
                  {service.title}
                </h2>
                <p className="text-sm text-[#4a4945]">{service.description}</p>
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#583939] pt-4">
                Explore service →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

