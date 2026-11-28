"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import ActionButton from "@/components/ActionButton";
import { STUDIO_INFO } from "@/data/siteData";

gsap.registerPlugin(ScrollTrigger);

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/disciplines", label: "Disciplines" },
  { href: "/discipline/architecture", label: "Architecture" },
  { href: "/services", label: "Services" },
  { href: "/service/interior-architecture", label: "Interior Design" },
  { href: "/projects", label: "Projects" },
  { href: "/project/entoto-ridge-residence", label: "Project Detail" },
  { href: "/journal", label: "Journal" },
  { href: "/gallery", label: "Gallery" },
  { href: "/offices", label: "Offices" },
  { href: "/consultation", label: "Consultation" },
  { href: "/contact", label: "Contact" },
];

const CTA_TITLE = "Have a project in mind? Let us hear about it.";

export default function Footer() {
  const footerActionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!footerActionRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerActionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
        },
      });

      tl.fromTo(
        ".footer-behind-text",
        { opacity: 0.45, scale: 1 },
        { opacity: 0, scale: 0.8, duration: 0.5, ease: "none" },
        0
      )
        .fromTo(
          ".footer-cta-image-resize",
          { width: "50vw", height: "42svh" },
          { width: "100%", height: "100%", duration: 1.5, ease: "none" },
          0
        )
        .fromTo(
          ".footer-cta-letter",
          { opacity: 0 },
          { opacity: 1, stagger: 0.03, duration: 0.3, ease: "none" },
          0.35
        )
        .fromTo(
          ".footer-cta-btn-wrap",
          { opacity: 0, y: "3rem" },
          { opacity: 1, y: "0rem", duration: 0.6, ease: "none" },
          0.9
        );
    }, footerActionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer className="w-full">
      {/* Upper Burgundy Sticky Expanding CTA Band (matches Halston 200svh footer-action) */}
      <div
        ref={footerActionRef}
        className="relative bg-[#2c1e1e] text-[#f3f2ef] h-[185svh]"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
          {/* Behind large subtle word */}
          <span className="footer-behind-text pointer-events-none select-none absolute text-[15vw] font-medium uppercase tracking-tight text-white/15">
            Consultation
          </span>

          {/* Expanding image container */}
          <div className="footer-cta-image-resize relative overflow-hidden flex items-center justify-center">
            <img
              src="/assets/template-default-img-4.avif"
              alt="Architectural material palette in natural daylight"
              className="w-full h-full object-cover brightness-[0.55]"
            />

            {/* Foreground text & CTA */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center max-w-4xl mx-auto space-y-8">
              <h2 className="text-3xl md:text-5xl lg:text-[56px] font-medium uppercase leading-[1.04] tracking-[-0.025em]">
                {CTA_TITLE.split(" ").map((word, wIdx) => (
                  <span key={wIdx} className="inline-block mr-[0.28em]">
                    {word.split("").map((char, cIdx) => (
                      <span
                        key={cIdx}
                        className="footer-cta-letter inline-block"
                      >
                        {char}
                      </span>
                    ))}
                  </span>
                ))}
              </h2>

              <div className="footer-cta-btn-wrap">
                <ActionButton
                  href="/consultation"
                  label="Consultation"
                  variant="light"
                />
              </div>
            </div>
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-60">
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </div>
        </div>
      </div>

      {/* Lower Charcoal Directory */}
      <div className="bg-[#171715] text-[#f3f2ef] px-4 md:px-6 pt-14 pb-10 border-t border-white/10">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="md:col-span-5 space-y-6">
            <Link
              href="/"
              className="inline-block text-2xl font-semibold tracking-[0.06em] uppercase"
            >
              {STUDIO_INFO.name}
            </Link>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/45 mb-1">
                  About
                </p>
                <p className="text-white/85">{STUDIO_INFO.tagline}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/45 mb-1">
                  Address
                </p>
                <p className="text-white/85">{STUDIO_INFO.address}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 font-mono text-xs text-white/75">
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="hover:text-white transition-colors"
              >
                {STUDIO_INFO.email}
              </a>
              <a
                href={`tel:${STUDIO_INFO.phone.replace(/\s+/g, "")}`}
                className="hover:text-white transition-colors"
              >
                {STUDIO_INFO.phone}
              </a>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2.5">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/75 hover:text-white transition-colors py-1"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto pt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.08em] text-white/45">
          <span>
            © {new Date().getFullYear()} {STUDIO_INFO.fullName}
          </span>
          <span>Addis Ababa, Ethiopia</span>
        </div>
      </div>
    </footer>
  );
}
