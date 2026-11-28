"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ChevronDown, Plus, X, ArrowUpRight } from "lucide-react";
import { STUDIO_INFO, PROJECTS } from "@/data/siteData";

const MAIN_NAV_LINKS = [
  { href: "/about", label: "ABOUT" },
  { href: "/services", label: "SERVICES" },
  { href: "/disciplines", label: "DISCIPLINES" },
  { href: "/projects", label: "PROJECTS" },
  { href: "/journal", label: "JOURNAL" },
];

const MORE_LINKS = [
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
  { href: "/consultation", label: "Consultation" },
  { href: "/offices", label: "Offices" },
];

const DRAWER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/disciplines", label: "Disciplines" },
  { href: "/services", label: "Services" },
  { href: "/discipline/architecture", label: "Architecture" },
  { href: "/service/interior-architecture", label: "Interior Design" },
  { href: "/projects", label: "Projects" },
  { href: "/offices", label: "Offices" },
  { href: "/journal", label: "Journal" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerRef.current) return;
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      gsap.fromTo(
        drawerRef.current,
        { clipPath: "inset(0 0 100% 0)", opacity: 0 },
        {
          clipPath: "inset(0 0 0% 0)",
          opacity: 1,
          duration: 0.55,
          ease: "power3.out",
        }
      );
      gsap.fromTo(
        drawerRef.current.querySelectorAll(".drawer-stagger"),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.035,
          delay: 0.15,
          ease: "power2.out",
        }
      );
    } else {
      document.body.style.overflow = "";
    }
  }, [menuOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-[#dcdad7]/90 backdrop-blur-sm">
        <div className="w-full px-4 h-12 flex items-center justify-between">
          {/* Left: Brand + Menu Trigger */}
          <div className="flex items-center gap-5 md:w-1/2">
            <Link
              href="/"
              className="text-[15px] font-medium tracking-[0.04em] uppercase text-[#171715]"
            >
              {STUDIO_INFO.name}
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 bg-[#583939] hover:bg-[#432b2b] text-[#f3f2ef] font-sans text-[11px] font-medium tracking-[0.06em] uppercase px-3 py-1.5 rounded-[2px] transition-colors cursor-pointer"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
            >
              <span className="flex flex-col gap-[3px] w-3">
                <span className="block h-[1px] w-full bg-current" />
                <span className="block h-[1px] w-full bg-current" />
              </span>
              <span>{menuOpen ? "CLOSE" : "MENU"}</span>
            </button>
          </div>

          {/* Right 50%: Nav Links + MORE dropdown */}
          <div className="flex items-center justify-between md:w-1/2">
            <nav className="hidden lg:flex items-center gap-6">
              {MAIN_NAV_LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`font-sans text-[13px] font-normal tracking-[0.02em] uppercase transition-opacity ${
                      active
                        ? "text-[#171715] underline underline-offset-4"
                        : "text-[#171715] hover:opacity-65"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Far Right: MORE dropdown */}
            <div className="relative ml-auto" ref={moreRef}>
              <button
                type="button"
                onClick={() => setMoreOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 font-sans text-[13px] font-normal tracking-[0.02em] uppercase text-[#171715] hover:opacity-65 transition-opacity cursor-pointer"
              >
                <span>MORE</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    moreOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {moreOpen && (
                <div className="absolute right-0 mt-3 w-64 bg-[#dcdad7] border border-black/15 shadow-xl p-2 z-50">
                  {MORE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center justify-between px-3 py-2.5 text-sm font-medium text-[#171715] hover:bg-[#cfcdc9] transition-colors border-b border-black/8 last:border-b-0"
                    >
                      <span>{item.label}</span>
                      <Plus className="w-3.5 h-3.5 text-[#171715]/60" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen Menu Drawer */}
      {menuOpen && (
        <div
          ref={drawerRef}
          className="fixed inset-0 z-50 bg-[#171715] text-[#f3f2ef] flex flex-col justify-between p-6 md:p-10 overflow-y-auto"
        >
          <div className="flex items-center justify-between border-b border-white/15 pb-4">
            <div className="flex items-center gap-4">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="text-[15px] font-semibold tracking-[0.06em] uppercase"
              >
                {STUDIO_INFO.name}
              </Link>
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/50">
                {STUDIO_INFO.tagline}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] border border-white/25 px-3 py-1.5 hover:bg-white hover:text-[#171715] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>CLOSE</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 my-auto py-10">
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-3">
              {DRAWER_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="drawer-stagger text-2xl md:text-3xl font-medium tracking-tight hover:text-[#c7a99b] transition-colors py-1"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/15 pt-8 lg:pt-0 lg:pl-10 gap-8">
              <div className="drawer-stagger">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/50 mb-4">
                  Featured Projects
                </p>
                <div className="space-y-3">
                  {PROJECTS.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/project/${project.slug}`}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between text-lg font-medium text-[#d8b4a6] hover:text-white transition-colors group"
                    >
                      <span>{project.title}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="drawer-stagger space-y-2 text-sm text-white/75">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/50">
                  Studio Contact
                </p>
                <p>{STUDIO_INFO.address}</p>
                <p className="font-mono text-xs">{STUDIO_INFO.email}</p>
                <p className="font-mono text-xs">{STUDIO_INFO.phone}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-white/50">
            <span>{STUDIO_INFO.fullName}</span>
            <Link
              href="/consultation"
              onClick={() => setMenuOpen(false)}
              className="text-white hover:underline"
            >
              Book a Consultation →
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

