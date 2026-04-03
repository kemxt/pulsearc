"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/LangContext";
import { t } from "@/lib/translations";
import { useScrollReveal } from "./useScrollReveal";

/* ── Phone mockup with screenshot placeholder ── */
function PhoneMockup({ accent }: { accent: string }) {
  return (
    <div className="relative flex items-end justify-center gap-4 h-full">
      {/* Three phones, staggered */}
      {[
        { z: 10, scale: 1,    rotate: -6,  y: 24, opacity: 0.45 },
        { z: 20, scale: 1.08, rotate:  0,  y:  0, opacity: 1    },
        { z: 10, scale: 1,    rotate:  6,  y: 24, opacity: 0.45 },
      ].map((s, i) => (
        <div
          key={i}
          className="relative shrink-0"
          style={{
            zIndex: s.z,
            transform: `rotate(${s.rotate}deg) scale(${s.scale}) translateY(${s.y}px)`,
            opacity: s.opacity,
          }}
        >
          {/* Phone shell */}
          <div
            className="relative w-[120px] h-[240px] rounded-[24px] border"
            style={{ borderColor: `${accent}25`, background: "#0a0a0a" }}
          >
            {/* Notch */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-1.5 rounded-full bg-white/10" />

            {/* Screenshot placeholder area */}
            <div
              className="absolute inset-[6px] top-8 rounded-[18px] overflow-hidden flex flex-col"
              style={{ background: `${accent}08`, border: `1px solid ${accent}15` }}
            >
              {/* Status-bar-like top */}
              <div className="flex items-center justify-between px-3 py-2 shrink-0">
                <div className="w-6 h-1 rounded-full" style={{ background: `${accent}40` }} />
                <div className="flex gap-1">
                  {[1,2,3].map(j => (
                    <div key={j} className="w-1 h-1 rounded-full" style={{ background: `${accent}30` }} />
                  ))}
                </div>
              </div>

              {/* Content placeholder lines */}
              <div className="flex-1 px-3 py-2 space-y-2">
                <div className="h-2 rounded-full w-3/4" style={{ background: `${accent}20` }} />
                <div className="h-1.5 rounded-full w-full"   style={{ background: `${accent}12` }} />
                <div className="h-1.5 rounded-full w-5/6"   style={{ background: `${accent}12` }} />

                {/* Card placeholder */}
                <div
                  className="mt-3 rounded-xl p-3 space-y-2"
                  style={{ background: `${accent}10`, border: `1px solid ${accent}18` }}
                >
                  <div className="h-1.5 rounded-full w-2/3" style={{ background: `${accent}25` }} />
                  <div className="h-1.5 rounded-full w-full" style={{ background: `${accent}12` }} />
                  <div className="h-1.5 rounded-full w-4/5" style={{ background: `${accent}12` }} />
                </div>

                <div
                  className="rounded-xl p-3 space-y-2"
                  style={{ background: `${accent}08`, border: `1px solid ${accent}12` }}
                >
                  <div className="h-1.5 rounded-full w-3/4" style={{ background: `${accent}20` }} />
                  <div className="h-1.5 rounded-full w-full" style={{ background: `${accent}10` }} />
                </div>

                {/* Bottom CTA pill */}
                <div className="mt-4 h-6 rounded-full" style={{ background: `${accent}25` }} />
              </div>

              {/* Bottom nav */}
              <div
                className="shrink-0 h-8 flex items-center justify-around px-4 border-t"
                style={{ borderColor: `${accent}12` }}
              >
                {[0,1,2,3].map(j => (
                  <div
                    key={j}
                    className="w-4 h-4 rounded-md"
                    style={{ background: j === 1 ? `${accent}40` : `${accent}15` }}
                  />
                ))}
              </div>
            </div>

            {/* Home indicator */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-10 h-1 rounded-full bg-white/15" />
          </div>
        </div>
      ))}

      {/* Placeholder label */}
      <div
        className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.14em] uppercase font-medium px-3 py-1 rounded-full"
        style={{ background: `${accent}10`, color: `${accent}80`, border: `1px solid ${accent}20` }}
      >
        Screenshot placeholder
      </div>
    </div>
  );
}

/* ── Browser mockup with screenshot placeholder ── */
function BrowserMockup({ accent }: { accent: string }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div
        className="w-full max-w-[520px] rounded-2xl overflow-hidden border"
        style={{ borderColor: `${accent}20`, background: "#080808" }}
      >
        {/* Browser chrome */}
        <div
          className="flex items-center gap-3 px-4 h-10 border-b"
          style={{ background: "#0f0f0f", borderColor: `${accent}12` }}
        >
          {/* Traffic lights */}
          <div className="flex gap-1.5">
            {["rgba(255,95,87,0.6)", "rgba(255,189,46,0.4)", "rgba(39,201,63,0.4)"].map((c, i) => (
              <div key={i} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
            ))}
          </div>
          {/* URL bar */}
          <div
            className="flex-1 h-5 rounded-md flex items-center px-2 gap-1.5"
            style={{ background: `${accent}06`, border: `1px solid ${accent}10` }}
          >
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: `${accent}40` }} />
            <div className="h-1.5 flex-1 rounded-full" style={{ background: `${accent}15` }} />
          </div>
        </div>

        {/* Page content placeholder */}
        <div className="p-5 space-y-4" style={{ background: `${accent}04` }}>
          {/* Hero-like area */}
          <div
            className="rounded-xl p-6 space-y-3"
            style={{ background: `${accent}08`, border: `1px solid ${accent}12` }}
          >
            <div className="h-3 rounded-full w-1/3" style={{ background: `${accent}30` }} />
            <div className="h-2 rounded-full w-2/3" style={{ background: `${accent}15` }} />
            <div className="h-2 rounded-full w-1/2" style={{ background: `${accent}12` }} />
            <div className="mt-4 flex gap-2">
              <div className="h-7 w-24 rounded-lg" style={{ background: `${accent}35` }} />
              <div className="h-7 w-20 rounded-lg" style={{ background: `${accent}12`, border: `1px solid ${accent}20` }} />
            </div>
          </div>

          {/* Product grid */}
          <div className="grid grid-cols-3 gap-3">
            {[0,1,2].map(i => (
              <div
                key={i}
                className="rounded-xl p-3 space-y-2"
                style={{ background: `${accent}06`, border: `1px solid ${accent}10` }}
              >
                <div className="h-12 rounded-lg" style={{ background: `${accent}12` }} />
                <div className="h-1.5 rounded-full w-3/4" style={{ background: `${accent}20` }} />
                <div className="h-1.5 rounded-full w-1/2" style={{ background: `${accent}12` }} />
                <div className="h-5 rounded-lg mt-1" style={{ background: `${accent}25` }} />
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="flex items-center gap-3 pt-1">
            <div className="h-1.5 flex-1 rounded-full" style={{ background: `${accent}08` }} />
            <div className="h-1.5 w-16 rounded-full" style={{ background: `${accent}08` }} />
          </div>
        </div>
      </div>

      {/* Placeholder label */}
      <div
        className="absolute bottom-2 right-4 text-[10px] tracking-[0.14em] uppercase font-medium px-3 py-1 rounded-full"
        style={{ background: `${accent}10`, color: `${accent}80`, border: `1px solid ${accent}20` }}
      >
        Screenshot placeholder
      </div>
    </div>
  );
}

/* ── Single project card ── */
type Project = {
  index: string;
  name: string;
  tagline: string;
  role: string;
  type: string;
  body: string;
  tags: readonly string[];
  href: string;
  accent: string;
};

function ProjectCard({
  project,
  flip,
  visible,
  delay,
  roleLabel,
  liveLabel,
}: {
  project: Project;
  flip: boolean;
  visible: boolean;
  delay: number;
  roleLabel: string;
  liveLabel: string;
}) {
  const { index, name, tagline, role, type, body, tags, href, accent } = project;

  return (
    <motion.div
      initial={{ opacity: 0, y: 48 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 48 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
        flip ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Text side */}
      <div>
        <p className="text-[12px] tracking-[0.18em] uppercase font-medium mb-3"
           style={{ color: `${accent}99` }}>
          {index}
        </p>

        <h3 className="text-[clamp(36px,5vw,64px)] font-bold text-white tracking-tight leading-[1.0] mb-2">
          {name}
        </h3>
        <p className="text-[15px] font-light mb-8" style={{ color: `${accent}cc` }}>
          {tagline}
        </p>

        <p className="text-[16px] text-[rgba(245,245,247,0.5)] leading-[1.75] font-light mb-8">
          {body}
        </p>

        {/* Role */}
        <div className="mb-6">
          <p className="text-[11px] tracking-[0.14em] uppercase text-[rgba(245,245,247,0.25)] mb-2">
            {roleLabel}
          </p>
          <p className="text-[13px] text-[rgba(245,245,247,0.55)]">{role}</p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[12px] px-3 py-1 rounded-full border"
              style={{
                borderColor: `${accent}25`,
                color: `${accent}cc`,
                background: `${accent}08`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA */}
        <a
          href={href}
          className="inline-flex items-center gap-2 text-[14px] font-semibold transition-colors duration-200 group"
          style={{ color: accent }}
        >
          {liveLabel}
          <svg
            className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
            fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </a>
      </div>

      {/* Visual side */}
      <div
        className="relative aspect-[4/3] rounded-3xl overflow-hidden flex items-center justify-center p-8"
        style={{
          background: `${accent}05`,
          border: `1px solid ${accent}12`,
        }}
      >
        {/* Subtle corner glow */}
        <div
          className="absolute inset-0 rounded-3xl pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 60% 50% at ${flip ? "80%" : "20%"} 20%, ${accent}10 0%, transparent 70%)`,
          }}
        />

        <div className="relative w-full h-full">
          {type === "mobile"
            ? <PhoneMockup accent={accent} />
            : <BrowserMockup accent={accent} />
          }
        </div>
      </div>
    </motion.div>
  );
}

/* ── Section ── */
export default function Work() {
  const { lang } = useLang();
  const tr = t[lang].work;
  const { ref, visible } = useScrollReveal(0.08);

  return (
    <section id="work" className="py-36 px-6" ref={ref}>
      <div className="max-w-[1120px] mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mb-24"
        >
          <p className="text-[12px] tracking-[0.16em] uppercase text-[rgba(245,245,247,0.3)] mb-5 font-medium">
            {tr.overline}
          </p>
          <h2 className="text-[clamp(40px,6vw,80px)] font-bold text-white tracking-tight leading-[1.0] max-w-xl">
            {tr.heading}
          </h2>
        </motion.div>

        {/* Projects */}
        <div className="space-y-36">
          {tr.projects.map((project, i) => (
            <ProjectCard
              key={project.index}
              project={project as Project}
              flip={i % 2 !== 0}
              visible={visible}
              delay={0.1 + i * 0.1}
              roleLabel={tr.role}
              liveLabel={tr.live}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
