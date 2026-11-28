"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus, Play, Pause } from "lucide-react";
import ActionButton from "@/components/ActionButton";
import {
  STUDIO_INFO,
  HERO_MEDIA,
  ACHIEVEMENTS,
  DISCIPLINES,
  SERVICES,
  PROJECTS,
  TESTIMONIALS,
  JOURNAL_POSTS,
  PARTNERSHIPS,
} from "@/data/siteData";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [recognitionIdx, setRecognitionIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRecognitionIdx((prev) => (prev + 1) % STUDIO_INFO.recognitions.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero Entrance & Letter-by-letter Studio Name
      gsap.from(".hero-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
      });

      gsap.from(".hero-brand-letter", {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        stagger: 0.055,
        delay: 0.2,
        ease: "power4.out",
      });

      // 2. Achievements Sticky Section (250vh) with curtain reveals, lines & stat masks
      const achTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".section-achievements",
          start: "top top",
          end: "bottom 110%",
          scrub: 0.8,
        },
      });

      achTl
        .fromTo(
          ".achievement-thumb-curtain",
          { xPercent: 0 },
          { xPercent: 101, stagger: 0.08, duration: 0.6, ease: "power2.inOut" },
          0
        )
        .fromTo(
          ".achievement-line",
          { scaleX: 0 },
          { scaleX: 1, stagger: 0.08, duration: 0.6, ease: "none" },
          0.1
        )
        .fromTo(
          ".achievement-border",
          { scaleY: 0 },
          { scaleY: 1, stagger: 0.08, duration: 0.6, ease: "none" },
          0.15
        )
        .fromTo(
          ".achievement-word",
          { yPercent: 105 },
          { yPercent: 0, stagger: 0.08, duration: 0.6, ease: "power2.out" },
          0.2
        );

      // 3. Parallax Wrap Images (scale 1.2 -> 1, yPercent -5 -> 0)
      gsap.utils.toArray<HTMLElement>(".parallax-wrap").forEach((wrap) => {
        const img = wrap.querySelector(".parallax-image");
        if (!img) return;
        gsap.fromTo(
          img,
          { yPercent: -5, scale: 1.2 },
          {
            yPercent: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 0.9,
            },
          }
        );
      });

      // 4. Full Parallax Wrap (wrapper y: 3rem -> -3rem, image yPercent: -10 -> 10)
      gsap.utils.toArray<HTMLElement>(".full-parallax-wrap").forEach((wrap) => {
        const img = wrap.querySelector(".full-parallax-image");
        gsap.fromTo(
          wrap,
          { y: "3rem" },
          {
            y: "-3rem",
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -10, scale: 1.16 },
            {
              yPercent: 10,
              scale: 1.16,
              ease: "none",
              scrollTrigger: {
                trigger: wrap,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.9,
              },
            }
          );
        }
      });

      // 5. Line-by-Line Scrub Color & Mask Reveal (Intro, Philosophy, Quote)
      gsap.utils.toArray<HTMLElement>(".gsap-scrub-group").forEach((group) => {
        const lines = group.querySelectorAll(".gsap-scrub-line");
        if (!lines.length) return;
        const fromColor = group.dataset.fromColor || "#9b9a92";
        const toColor = group.dataset.toColor || "#171715";
        gsap.fromTo(
          lines,
          { color: fromColor, y: 18 },
          {
            color: toColor,
            y: 0,
            stagger: 0.14,
            ease: "none",
            scrollTrigger: {
              trigger: group,
              start: "top 82%",
              end: "bottom 48%",
              scrub: 0.6,
            },
          }
        );
      });

      // 6. Principles Section (Considered / Crafted / Lasting solutions) letter-by-letter stagger
      gsap.from(".principle-letter", {
        opacity: 0,
        x: "1.5rem",
        duration: 0.65,
        stagger: 0.025,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".principles-section",
          start: "top 72%",
          once: true,
        },
      });

      // 7. Disciplines Showcase Cards (y: 5rem -> 0rem, scale: 0.95 -> 1)
      gsap.utils.toArray<HTMLElement>(".solution-showcase-item").forEach((card) => {
        gsap.fromTo(
          card,
          { y: "5rem", scale: 0.95 },
          {
            y: "0rem",
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 0.8,
            },
          }
        );
      });

      // 8. Services Section Sticky Reveal (section-reveal)
      const servicesTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".section-reveal",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
        },
      });

      servicesTl
        .fromTo(
          ".section-reveal-image",
          { width: "100%", height: "100%" },
          { width: "80vw", height: "62dvh", duration: 1.5, ease: "none" },
          0
        )
        .fromTo(
          ".section-reveal-word",
          { y: "2rem", opacity: 0.4 },
          { y: "0rem", opacity: 1, stagger: 0.15, duration: 0.8, ease: "none" },
          0.2
        );

      // 9. Split Images Dual Parallax
      gsap.fromTo(
        ".image-split-left",
        { yPercent: -15 },
        {
          yPercent: 15,
          ease: "none",
          scrollTrigger: {
            trigger: ".images-split-layout",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9,
          },
        }
      );

      // 10. Testimonials & Partnerships Stagger Reveal
      gsap.from(".review-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".reviews-grid",
          start: "top 78%",
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const toggleVideo = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div ref={rootRef} className="w-full overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section className="pt-9 pb-6">
        <div className="px-4">
          <h1 className="hero-reveal text-[clamp(2rem,2.96vw,2.6625rem)] font-medium uppercase leading-[1] tracking-normal text-[#171715] max-w-[440px]">
            Bespoke living
            <br />
            defined by clarity
          </h1>

          {/* Two-tone split horizontal line (subtle left 50%, solid #171715 right 50%) */}
          <div className="mt-7 grid grid-cols-1 md:grid-cols-2">
            <div className="h-px bg-[#99988f]/35" />
            <div className="h-px bg-[#171715]" />
          </div>

          {/* Hero Sub-bar */}
          <div className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
            {/* Left 50%: Disciplines */}
            <ul className="hero-reveal space-y-1">
              {DISCIPLINES.map((d) => (
                <li key={d.slug}>
                  <Link
                    href={`/discipline/${d.slug}`}
                    className="group inline-flex items-center justify-between w-[185px] whitespace-nowrap text-[12.5px] font-normal uppercase tracking-[0.01em] text-[#583939] hover:text-[#171715] transition-colors py-[1px]"
                  >
                    <span>{d.title}</span>
                    <span className="inline-flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Plus className="w-3 h-3" />
                      <span className="font-mono text-[10px] tracking-[0.06em]">
                        Explore
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Right 50%: Recognition + Consultation Button */}
            <div className="hero-reveal flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#7b7a73] mb-1">
                  Recognition
                </p>
                <p className="text-[17px] font-normal text-[#171715] transition-opacity duration-500">
                  {STUDIO_INFO.recognitions[recognitionIdx]}
                </p>
              </div>

              <ActionButton href="/contact" label="Consultation" />
            </div>
          </div>
        </div>

        {/* Full-bleed Hero Video Container */}
        <div className="mt-9 relative w-full h-[100vh] min-h-[600px] overflow-hidden bg-[#2a2826]">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            poster={HERO_MEDIA.poster}
            className="w-full h-full object-cover"
          >
            <source src={HERO_MEDIA.videoMp4} type="video/mp4" />
            <source src={HERO_MEDIA.videoWebm} type="video/webm" />
          </video>

          {/* Top-left studio caption in dark charcoal matching Halston */}
          <div className="absolute top-[100px] left-4 text-[#171715] pointer-events-none">
            <p className="text-[clamp(1.35rem,1.9vw,1.75rem)] font-normal uppercase leading-[1.08] tracking-[-0.01em] max-w-[340px]">
              {STUDIO_INFO.tagline}
            </p>
          </div>

          {/* Bottom-left monumental wordmark */}
          <div className="absolute bottom-4 left-4 pointer-events-none select-none overflow-hidden">
            <p className="text-[clamp(4rem,15vw,13.5rem)] font-medium tracking-[-0.03em] text-[#e6e5e2]/92 leading-[0.8] flex">
              {STUDIO_INFO.name.split("").map((ch, idx) => (
                <span key={idx} className="hero-brand-letter inline-block">
                  {ch}
                </span>
              ))}
            </p>
          </div>

          <button
            type="button"
            onClick={toggleVideo}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            className="absolute bottom-5 right-5 w-11 h-11 rounded-full bg-black/35 hover:bg-black/65 text-white backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4 ml-0.5" />
            )}
          </button>
        </div>
      </section>

      {/* 2. STICKY ACHIEVEMENTS SECTION (exact 50/50 overlaid layout + 230vh sticky scrub) */}
      <section className="section-achievements relative h-[230vh] px-4">
        <div className="sticky top-12 h-[calc(100vh-3rem)] flex flex-col justify-center w-full py-6">
          <div className="relative w-full">
            {/* Left-side overlays: Badge on Row 1, 5 Thumbnails centered on Row 3 */}
            <div className="pointer-events-none md:absolute md:inset-y-0 md:left-0 md:w-1/2 z-10 flex flex-col justify-between py-5">
              <div>
                <span className="mono-badge pointer-events-auto">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7b7a73]" />
                  Achievements
                </span>
              </div>

              {/* 5 Thumbnails centered vertically at Row 3 */}
              <div className="grid grid-cols-5 gap-3 sm:gap-5 pr-4 my-auto">
                {ACHIEVEMENTS.map((item) => (
                  <div
                    key={item.label}
                    className="relative aspect-[115/111] overflow-hidden bg-[#cfcdc9]"
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover"
                    />
                    <div className="achievement-thumb-curtain absolute inset-0 bg-[#dcdad7] z-10" />
                  </div>
                ))}
              </div>

              <div className="hidden md:block h-5" />
            </div>

            {/* 5 Full-width rows with center vertical border & right-half stats */}
            <ul className="relative w-full">
              {ACHIEVEMENTS.map((item, idx) => (
                <li
                  key={item.label}
                  className="relative grid grid-cols-1 md:grid-cols-2 items-center py-5 md:py-6"
                >
                  {idx > 0 && (
                    <div className="achievement-line origin-center absolute top-0 left-0 right-0 h-px bg-black/15" />
                  )}
                  <div className="hidden md:block" />
                  <div className="relative flex items-center gap-8 md:gap-12 pl-6 md:pl-8">
                    <div className="achievement-border origin-center absolute left-0 top-1 bottom-1 w-[1.5px] bg-[#171715]" />
                    <span className="overflow-hidden inline-block min-w-[120px] md:min-w-[170px]">
                      <span className="achievement-word inline-block text-4xl md:text-[54px] font-normal leading-none tracking-[-0.02em] text-[#171715]">
                        {item.value}
                      </span>
                    </span>
                    <span className="overflow-hidden inline-block">
                      <span className="achievement-word inline-block text-4xl md:text-[54px] font-extralight leading-none tracking-[-0.02em] text-[#171715]/80">
                        {item.label}
                      </span>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. STUDIO INTRO + RIGHT PARALLAX IMAGE (Burgundy #553c3d band) */}
      <section className="w-full bg-[#553c3d] px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <div
            className="gsap-scrub-group md:col-span-5 pb-2 pr-4"
            data-from-color="#9e8787"
            data-to-color="#e6e5e2"
          >
            <h2 className="text-[clamp(1.35rem,1.86vw,1.675rem)] font-medium leading-[1.3] tracking-normal">
              <span className="gsap-scrub-line block">
                Founded in {STUDIO_INFO.foundedYear} in Addis Ababa, {STUDIO_INFO.name} is a
              </span>
              <span className="gsap-scrub-line block">
                deliberately small practice. The principal
              </span>
              <span className="gsap-scrub-line block">
                architect leads every project from brief
              </span>
              <span className="gsap-scrub-line block">
                to handover, so the thinking that shapes
              </span>
              <span className="gsap-scrub-line block">
                the first sketch carries all the way
              </span>
              <span className="gsap-scrub-line block">
                through to the last detail on site.
              </span>
            </h2>
          </div>

          <div className="parallax-wrap md:col-span-7 h-[520px] md:h-[720px] overflow-hidden bg-[#3d2a2b]">
            <img
              src="/assets/template-img-3.avif"
              alt="Modern residential interior with soft natural light and timeless materials"
              className="parallax-image w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 4. PHILOSOPHY + ABOUT CTA + LEFT PARALLAX IMAGE (Warm Mauve #8a7878 band) */}
      <section className="w-full bg-[#8a7878] px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="parallax-wrap md:col-span-7 h-[520px] md:h-[720px] overflow-hidden bg-[#6e5f5f]">
            <img
              src="/assets/template-img-11.avif"
              alt="Architectural interior with warm stone and timber"
              className="parallax-image w-full h-full object-cover"
            />
          </div>

          <div
            className="gsap-scrub-group md:col-span-5 pt-1 pl-0 md:pl-2 space-y-6"
            data-from-color="#524646"
            data-to-color="#171715"
          >
            <h2 className="text-[clamp(1.35rem,1.86vw,1.675rem)] font-medium leading-[1.3] tracking-normal">
              <span className="gsap-scrub-line block">
                Every project begins with reading the
              </span>
              <span className="gsap-scrub-line block">
                highland light, local stone, and brief
              </span>
              <span className="gsap-scrub-line block">
                honestly, then deciding what the new work
              </span>
              <span className="gsap-scrub-line block">
                should add, contrast, or preserve. Nothing
              </span>
              <span className="gsap-scrub-line block">
                is drawn before the questions have been
              </span>
              <span className="gsap-scrub-line block">
                asked properly.
              </span>
            </h2>

            <div>
              <ActionButton href="/about" label="About us" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. THREE PRINCIPLES (letter-by-letter GSAP stagger) */}
      <section className="principles-section px-4 py-20 md:py-28">
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end mb-12">
            <div className="md:col-span-3 md:pl-8">
              <div className="w-[288px] max-w-full aspect-[4/3] overflow-hidden bg-[#cfcdc9]">
                <img
                  src="/assets/small-portrait1.avif"
                  alt="Principal architect studio portrait"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-9 space-y-2">
              {["Considered", "Crafted", "Lasting solutions"].map((phrase, idx) => (
                <p
                  key={phrase}
                  className={`text-[clamp(2.5rem,6.4vw,5.8rem)] font-medium leading-[0.95] tracking-[-0.03em] text-[#171715] ${
                    idx === 1 ? "md:pl-20" : ""
                  }`}
                >
                  {phrase.split("").map((ch, cIdx) => (
                    <span key={cIdx} className="principle-letter inline-block">
                      {ch === " " ? "\u00A0" : ch}
                    </span>
                  ))}
                </p>
              ))}
            </div>
          </div>

          <div className="md:ml-[25%] max-w-2xl">
            <h2 className="text-xl md:text-2xl font-medium text-[#4a4945] leading-snug">
              What the work is built on. Three principles that run through every
              project we take on.
            </h2>
          </div>
        </div>
      </section>

      {/* 6. DISCIPLINES SHOWCASE (scale 0.95->1, y 5rem->0 + inner parallax) */}
      <section className="px-4 py-8">
        <div className="w-full space-y-4">
          {DISCIPLINES.map((discipline) => (
            <Link
              key={discipline.slug}
              href={`/discipline/${discipline.slug}`}
              className="solution-showcase-item parallax-wrap group relative block w-full h-[54vh] md:h-[62vh] min-h-[380px] overflow-hidden bg-[#2a2826]"
            >
              <img
                src={discipline.image}
                alt={discipline.title}
                className="parallax-image w-full h-full object-cover brightness-[0.82] group-hover:scale-[1.04] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between text-[#f3f2ef]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.08em] text-white/80">
                    {discipline.eyebrow}
                  </span>
                  <span className="w-9 h-9 rounded-full border border-white/35 flex items-center justify-center group-hover:bg-white group-hover:text-[#171715] transition-colors">
                    <Plus className="w-4 h-4" />
                  </span>
                </div>

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <h2 className="text-3xl md:text-5xl font-medium tracking-tight">
                    {discipline.title}
                  </h2>
                  <p className="text-sm md:text-base text-white/85 max-w-sm">
                    {discipline.summary}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. FOUNDER QUOTE */}
      <section className="px-4 py-24 md:py-32">
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-3">
            <div className="w-[171px] h-[173px] overflow-hidden bg-[#cfcdc9]">
              <img
                src="/assets/small-portrait3.avif"
                alt={STUDIO_INFO.founder}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-7 border-t border-black/40 pt-10 space-y-8">
            <img
              src="/assets/quote.svg"
              alt="Quote icon"
              className="w-16 h-16"
            />
            <div className="gsap-scrub-group">
              <p className="text-[clamp(1.45rem,2.55vw,2.35rem)] font-medium leading-[1.2] tracking-[-0.015em]">
                <span className="gsap-scrub-line block">
                  We founded {STUDIO_INFO.name} with the belief that
                </span>
                <span className="gsap-scrub-line block">
                  residential design should feel timeless, calm,
                </span>
                <span className="gsap-scrub-line block">
                  and deeply personal. Every project is
                </span>
                <span className="gsap-scrub-line block">
                  approached with clarity, warmth, and careful
                </span>
                <span className="gsap-scrub-line block">
                  attention to detail — creating spaces that feel
                </span>
                <span className="gsap-scrub-line block">
                  refined, functional, and made to last.
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-[#171715]">
              <span>{STUDIO_INFO.founder}</span>
              <span className="text-[#7b7a73]">•</span>
              <span className="text-[#4a4945]">{STUDIO_INFO.founderRole}</span>
            </div>
          </div>

          <div className="md:col-span-2 flex md:justify-end pt-10">
            <span className="mono-badge">
              <span className="w-1.5 h-1.5 rounded-full bg-[#171715]" />
              Quote
            </span>
          </div>
        </div>
      </section>

      {/* 8. SERVICES STICKY REVEAL + DARK SERVICES LIST (#2e2d2b) */}
      <section className="w-full bg-[#2e2d2b] text-[#e6e5e2]">
        <div className="section-reveal relative h-[180vh] bg-[#2e2d2b] flex flex-col items-center">
          <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
            <div className="section-reveal-image relative overflow-hidden bg-[#171715]">
              <img
                src="/assets/vert-6.avif"
                alt="Architectural interior photography"
                className="w-full h-full object-cover brightness-[0.65]"
              />
              <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-between text-[#f3f2ef] w-full">
                <div className="flex items-start justify-between">
                  <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-white/80">
                    Services
                  </h2>
                  <div className="w-[115px] h-[86px] overflow-hidden opacity-85 hidden md:block">
                    <img
                      src="/assets/template-default-image.avif"
                      alt="Studio material detail"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 items-end gap-6">
                  <span className="section-reveal-word text-3xl md:text-5xl font-medium tracking-tight">
                    Architecture
                  </span>
                  <span className="section-reveal-word font-mono text-xs uppercase tracking-[0.12em] text-white/85 md:text-center">
                    interior / design
                  </span>
                  <span className="section-reveal-word text-3xl md:text-5xl font-medium tracking-tight md:text-right">
                    Solutions
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full bg-[#2e2d2b]">
          <ul className="w-full divide-y divide-white/12 border-t border-b border-white/12">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/service/${service.slug}`}
                  className="group flex items-center justify-between h-[149px] px-6 md:px-[72px] text-[#ab9c9c] hover:text-[#f3f2ef] hover:bg-white/[0.03] transition-colors duration-300"
                >
                  <h3 className="text-base md:text-[17px] font-normal uppercase tracking-[0.02em] group-hover:translate-x-2 transition-transform duration-300">
                    {service.title}
                  </h3>
                  <span className="font-mono text-xs uppercase tracking-[0.06em]">
                    {service.metric}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. TRUSTED PARTNERSHIPS (Exact 3-col x 259px Halston grid with bottom hairlines & mono names) */}
      <section className="px-4 py-20 md:py-28">
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start mb-16">
            <div className="md:col-span-3">
              <span className="text-3xl md:text-5xl font-medium text-[#171715]">
                Trusted
              </span>
            </div>
            <div className="md:col-span-6 space-y-4">
              <span className="mono-badge">
                <span className="w-1.5 h-1.5 rounded-full bg-[#171715]" />
                Clients
              </span>
              <h2 className="text-2xl md:text-[28px] font-medium leading-[1.25] text-[#171715]">
                Collaborating with homeowners, developers, and residential
                partners on architecture and interior projects.
              </h2>
            </div>
            <div className="md:col-span-3 md:text-right">
              <span className="text-3xl md:text-5xl font-medium text-[#7b7a73]">
                partnerships
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {PARTNERSHIPS.map((partner, index) => (
              <div
                key={partner.name}
                className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center"
              >
                <div
                  className={`relative flex items-center justify-center h-[259px] ${
                    index === 1 ? "md:order-3" : "md:order-1"
                  }`}
                >
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    className="h-11 w-auto opacity-90"
                  />
                  <div className="absolute bottom-0 left-10 right-10 h-px bg-black/15" />
                </div>
                <div
                  className={`parallax-wrap h-[259px] overflow-hidden bg-[#cfcdc9] ${
                    index === 1 ? "md:order-1" : "md:order-2"
                  }`}
                >
                  <img
                    src={partner.image}
                    alt={partner.name}
                    className="parallax-image w-full h-full object-cover"
                  />
                </div>
                <div
                  className={`relative flex items-center justify-center h-[259px] px-6 ${
                    index === 1 ? "md:order-2" : "md:order-3"
                  }`}
                >
                  <span className="font-mono text-xs uppercase tracking-[0.06em] text-[#171715]">
                    {partner.name}
                  </span>
                  <div className="absolute bottom-0 left-10 right-10 h-px bg-black/15" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FEATURED PROJECTS (Full-bleed 100vw x 95vh stacked seamlessly) */}
      <section className="w-full">
        {PROJECTS.slice(0, 2).map((project) => (
          <div
            key={project.slug}
            className="full-parallax-wrap relative w-full h-[92vh] min-h-[580px] overflow-hidden bg-[#171715]"
          >
            <img
              src={project.image}
              alt={project.title}
              className="full-parallax-image w-full h-full object-cover brightness-[0.78]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-end text-[#f3f2ef] w-full">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
                <div className="md:col-span-6">
                  <Link
                    href={`/project/${project.slug}`}
                    className="group inline-flex items-center gap-4"
                  >
                    <h2 className="text-3xl md:text-5xl font-medium tracking-tight group-hover:underline underline-offset-8">
                      {project.title}
                    </h2>
                    <span className="w-8 h-8 rounded-full border border-white/45 flex items-center justify-center group-hover:bg-white group-hover:text-[#171715] transition-colors">
                      <Plus className="w-4 h-4" />
                    </span>
                  </Link>
                </div>
                <div className="md:col-span-6 space-y-2">
                  <p className="text-sm md:text-base text-white/85">
                    {project.summary}
                  </p>
                  <div className="flex items-center gap-6 font-mono text-xs uppercase tracking-[0.08em] text-white/65">
                    <span>{project.location}</span>
                    <span>{project.year}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* 11. ACTION BANNER + TESTIMONIALS + DUAL PARALLAX + JOURNAL */}
      <section className="px-4 py-24 md:py-32">
        <div className="w-full text-center space-y-8">
          <span className="mono-badge">
            <span className="w-1.5 h-1.5 rounded-full bg-[#171715]" />
            Action
          </span>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight max-w-3xl mx-auto leading-[1.08]">
            Thoughtful residential architecture and design begins here
          </h2>
          <div className="parallax-wrap w-[378px] max-w-full h-[233px] mx-auto overflow-hidden bg-[#cfcdc9]">
            <img
              src="/assets/template-img-3.avif"
              alt="Residential architectural interior"
              className="parallax-image w-full h-full object-cover"
            />
          </div>
          <p className="text-base md:text-lg text-[#4a4945]">
            Spaces crafted through warmth, materiality, and clarity.
          </p>
          <div>
            <ActionButton href="/contact" label="Start your project" />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="px-4 py-20 md:py-24">
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start mb-16">
            <div className="md:col-span-3">
              <span className="text-3xl md:text-5xl font-medium">Client</span>
            </div>
            <div className="md:col-span-6 space-y-4">
              <span className="mono-badge">
                <span className="w-1.5 h-1.5 rounded-full bg-[#171715]" />
                Testimonials
              </span>
              <h2 className="text-2xl md:text-[28px] font-medium leading-[1.25]">
                These are a few words from the clients who live with the result
                every day.
              </h2>
            </div>
            <div className="md:col-span-3 md:text-right">
              <span className="text-3xl md:text-5xl font-medium text-[#7b7a73]">
                perspectives
              </span>
            </div>
          </div>

          <div className="reviews-grid grid grid-cols-1 md:grid-cols-3 bg-[#e8e7e4] md:mx-16 mt-12">
            {TESTIMONIALS.map((t, idx) => (
              <div
                key={t.name}
                className={`review-card relative px-8 md:px-10 pb-12 pt-0 space-y-5 ${
                  idx < 2 ? "md:border-r md:border-black/10" : ""
                }`}
              >
                <img
                  src="/assets/quote.svg"
                  alt="Quote icon"
                  className="w-10 h-10 -mt-5 relative z-10"
                />
                <div className="w-[211px] h-[264px] overflow-hidden bg-[#cfcdc9]">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="mono-badge">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7b7a73]" />
                    {t.role}
                  </span>
                </div>
                <p className="text-[17px] font-normal leading-[1.35] text-[#171715]">
                  {t.quote}
                </p>
                <p className="text-[15px] font-normal text-[#7b7a73]">
                  {t.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DUAL PARALLAX GALLERY STRIP */}
      <section className="images-split-layout px-4 py-20">
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="image-split-left md:col-span-4 md:col-start-2 h-[650px] md:h-[846px] overflow-hidden bg-[#cfcdc9]">
            <img
              src="/assets/template-default-img-5.avif"
              alt="Architectural detail"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="full-parallax-wrap md:col-span-6 md:col-start-7 h-[750px] md:h-[1100px] overflow-hidden bg-[#cfcdc9]">
            <img
              src="/assets/template-img-3.avif"
              alt="Sunlit interior space"
              className="full-parallax-image w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* JOURNAL (Full-bleed stacked cards) */}
      <section className="w-full pt-12">
        <div className="px-4 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-black/15">
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight">
            Journal
          </h2>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/journal-category/project-stories"
              className="font-mono text-xs uppercase tracking-[0.08em] hover:underline"
            >
              Project Stories
            </Link>
            <Link
              href="/journal-category/design-insights"
              className="font-mono text-xs uppercase tracking-[0.08em] hover:underline"
            >
              Design Insights
            </Link>
            <Link
              href="/journal"
              className="font-mono text-xs uppercase tracking-[0.08em] text-[#583939]"
            >
              Discover →
            </Link>
          </div>
        </div>

        <div className="w-full">
          {JOURNAL_POSTS.map((post) => (
            <div
              key={post.slug}
              className="parallax-wrap relative w-full h-[88vh] min-h-[540px] overflow-hidden bg-[#171715]"
            >
              <img
                src={post.image}
                alt={post.title}
                className="parallax-image w-full h-full object-cover brightness-[0.72]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

              <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-end text-[#f3f2ef]">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div className="space-y-3 max-w-2xl">
                    <span className="font-mono text-xs uppercase tracking-[0.08em] text-white/75">
                      {post.category}
                    </span>
                    <h3 className="text-2xl md:text-4xl font-medium leading-tight">
                      {post.title}
                    </h3>
                  </div>
                  <ActionButton
                    href={`/journal/${post.slug}`}
                    label="Read"
                    variant="light"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
