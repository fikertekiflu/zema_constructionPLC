"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function ContactForm({
  heading = "Project Inquiry",
}: {
  heading?: string;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!formRef.current) return;
    const fields = formRef.current.querySelectorAll<
      HTMLInputElement | HTMLTextAreaElement
    >(".floating-field");

    const cleanups: (() => void)[] = [];

    fields.forEach((field) => {
      const wrap = field.closest(".form-field-wrap");
      const label = wrap?.querySelector<HTMLElement>(".field-label");
      if (!label) return;

      gsap.set(label, { transformOrigin: "left top" });

      const moveUp = () => {
        gsap.to(label, {
          y: -18,
          scale: 0.75,
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      const moveDown = () => {
        gsap.to(label, {
          y: 0,
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      if (field.value.trim().length > 0) {
        gsap.set(label, { y: -18, scale: 0.75 });
      }

      const onFocus = () => moveUp();
      const onBlur = () => {
        if (field.value.trim().length === 0) moveDown();
      };

      field.addEventListener("focus", onFocus);
      field.addEventListener("blur", onBlur);

      cleanups.push(() => {
        field.removeEventListener("focus", onFocus);
        field.removeEventListener("blur", onBlur);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  if (submitted) {
    return (
      <div className="border border-black/20 bg-[#e6e5e2] p-8 md:p-10 space-y-3">
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#583939]">
          Inquiry Received
        </span>
        <h3 className="text-2xl font-medium">Thank you for reaching out.</h3>
        <p className="text-[#4a4945]">
          Our Addis Ababa studio will review your brief and respond within two
          business days.
        </p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="space-y-8"
    >
      <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#7b7a73]">
        {heading}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="form-field-wrap relative pt-4">
          <label className="field-label pointer-events-none absolute left-0 top-6 text-sm text-[#4a4945]">
            Full Name *
          </label>
          <input
            type="text"
            required
            className="floating-field w-full bg-transparent border-b border-black/25 focus:border-[#171715] py-2.5 outline-none text-base"
          />
        </div>

        <div className="form-field-wrap relative pt-4">
          <label className="field-label pointer-events-none absolute left-0 top-6 text-sm text-[#4a4945]">
            Email Address *
          </label>
          <input
            type="email"
            required
            className="floating-field w-full bg-transparent border-b border-black/25 focus:border-[#171715] py-2.5 outline-none text-base"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="form-field-wrap relative pt-4">
          <label className="field-label pointer-events-none absolute left-0 top-6 text-sm text-[#4a4945]">
            Project Location
          </label>
          <input
            type="text"
            className="floating-field w-full bg-transparent border-b border-black/25 focus:border-[#171715] py-2.5 outline-none text-base"
          />
        </div>

        <div className="form-field-wrap relative pt-4">
          <label className="field-label pointer-events-none absolute left-0 top-6 text-sm text-[#4a4945]">
            Discipline (Architecture / Interiors / Renovation)
          </label>
          <input
            type="text"
            className="floating-field w-full bg-transparent border-b border-black/25 focus:border-[#171715] py-2.5 outline-none text-base"
          />
        </div>
      </div>

      <div className="form-field-wrap relative pt-4">
        <label className="field-label pointer-events-none absolute left-0 top-6 text-sm text-[#4a4945]">
          Tell us about your site, timeline, and vision *
        </label>
        <textarea
          rows={4}
          required
          className="floating-field w-full bg-transparent border-b border-black/25 focus:border-[#171715] py-2.5 outline-none text-base resize-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center bg-[#171715] hover:bg-[#583939] text-[#f3f2ef] font-mono text-xs uppercase tracking-[0.08em] px-8 py-4 transition-colors cursor-pointer"
      >
        Send Inquiry →
      </button>
    </form>
  );
}

