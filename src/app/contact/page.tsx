import ContactForm from "@/components/ContactForm";
import { STUDIO_INFO } from "@/data/siteData";

export default function ContactPage() {
  return (
    <div className="px-4 md:px-6 py-16 md:py-24 max-w-[1440px] mx-auto space-y-14">
      <div className="space-y-4 border-b border-black/15 pb-10">
        <span className="mono-badge">
          <span className="w-1.5 h-1.5 rounded-full bg-[#171715]" />
          Contact
        </span>
        <h1 className="text-[clamp(2.2rem,5vw,4.5rem)] font-medium uppercase leading-[1.0] tracking-[-0.025em]">
          Get in Touch
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-5 space-y-6">
          <div className="aspect-[16/10] overflow-hidden bg-[#cfcdc9]">
            <img
              src="/assets/template-default-image.avif"
              alt="Zema studio interior"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#7b7a73]">
              Addis Ababa Studio
            </p>
            <p className="font-medium text-base">{STUDIO_INFO.address}</p>
            <p className="font-mono">{STUDIO_INFO.email}</p>
            <p className="font-mono">{STUDIO_INFO.phone}</p>
          </div>
        </div>

        <div className="md:col-span-7">
          <ContactForm heading="Send a Message" />
        </div>
      </div>
    </div>
  );
}

