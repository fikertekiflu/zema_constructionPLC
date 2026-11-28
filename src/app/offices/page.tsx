import ActionButton from "@/components/ActionButton";
import { STUDIO_INFO } from "@/data/siteData";

const OFFICES = [
  {
    city: "Addis Ababa",
    role: "Headquarters & Design Studio",
    address: STUDIO_INFO.address,
    phone: STUDIO_INFO.phone,
    hours: "Mon – Fri, 08:30 – 18:00 EAT",
    image: "/assets/interior-service-2.avif",
  },
  {
    city: "Hawassa",
    role: "Rift Valley Field Office",
    address: "Lakeview Boulevard 14, Hawassa, Ethiopia",
    phone: "+251 46 220 8190",
    hours: "By Appointment",
    image: "/assets/architecture-sketching-10.avif",
  },
];

export default function OfficesPage() {
  return (
    <div className="px-4 md:px-6 py-16 md:py-24 max-w-[1440px] mx-auto space-y-14">
      <div className="space-y-4 border-b border-black/15 pb-10">
        <span className="mono-badge">
          <span className="w-1.5 h-1.5 rounded-full bg-[#171715]" />
          Studios
        </span>
        <h1 className="text-[clamp(2.2rem,5vw,4.5rem)] font-medium uppercase leading-[1.0] tracking-[-0.025em]">
          Offices
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {OFFICES.map((office) => (
          <div
            key={office.city}
            className="border border-black/15 bg-[#e6e5e2] overflow-hidden"
          >
            <div className="aspect-[16/10] overflow-hidden bg-[#cfcdc9]">
              <img
                src={office.image}
                alt={`${office.city} studio`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 md:p-8 space-y-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#7b7a73]">
                  {office.role}
                </p>
                <h2 className="text-3xl font-medium mt-1">{office.city}</h2>
              </div>
              <div className="space-y-1 text-sm text-[#4a4945]">
                <p>{office.address}</p>
                <p className="font-mono">{office.phone}</p>
                <p className="font-mono text-xs text-[#7b7a73]">
                  {office.hours}
                </p>
              </div>
              <div className="pt-2">
                <ActionButton href="/consultation" label="Schedule Visit" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

