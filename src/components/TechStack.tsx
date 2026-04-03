"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/LangContext";
import { t } from "@/lib/translations";
import { useScrollReveal } from "./useScrollReveal";

/* Actual tech stack — user's real experience */
const row1 = ["Flutter", "Firebase", "React", "Next.js", "TypeScript", "Astro.js", "Tailwind CSS", "Dart"];
const row2 = ["Figma", "Framer", "Vercel", "GitHub Actions", "Supabase", "Node.js", "Expo", "Stripe"];

function Tag({ label }: { label: string }) {
  return (
    <div className="shrink-0 flex items-center h-10 px-6 rounded-full surface border border-white/[0.07] text-[13px] font-medium text-[rgba(245,245,247,0.45)] hover:text-[rgba(245,245,247,0.8)] hover:border-white/[0.14] transition-all duration-300 select-none cursor-default whitespace-nowrap tracking-tight">
      {label}
    </div>
  );
}

function MarqueeRow({ items, direction = "left" }: { items: string[]; direction?: "left" | "right" }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-1">
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
      <div className={`flex gap-3 w-max ${direction === "left" ? "marquee-left" : "marquee-right"}`}>
        {doubled.map((label, i) => <Tag key={`${label}-${i}`} label={label} />)}
      </div>
    </div>
  );
}

export default function TechStack() {
  const { lang } = useLang();
  const tr = t[lang].tech;
  const { ref, visible } = useScrollReveal(0.2);

  return (
    <section id="tech" className="py-36 overflow-hidden" ref={ref}>
      <div className="hr mb-20 mx-6" />

      <div className="max-w-[1120px] mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[12px] tracking-[0.16em] uppercase text-[rgba(245,245,247,0.3)] mb-5 font-medium">
            {tr.overline}
          </p>
          <h2 className="text-[clamp(40px,6vw,80px)] font-bold text-white tracking-tight leading-[1.0] whitespace-pre-line">
            {tr.heading}
          </h2>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={visible ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
        className="space-y-3"
      >
        <MarqueeRow items={row1} direction="left"  />
        <MarqueeRow items={row2} direction="right" />
      </motion.div>

      <div className="hr mt-20 mx-6" />
    </section>
  );
}
