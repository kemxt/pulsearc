"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/LangContext";
import { t } from "@/lib/translations";
import { useScrollReveal } from "./useScrollReveal";

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

/* ── SVG Illustrations ── */
function PhoneIllustration() {
  return (
    <svg viewBox="0 0 120 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect x="1" y="1" width="118" height="198" rx="22" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
      <rect x="8" y="8" width="104" height="184" rx="18" fill="rgba(41,151,255,0.04)" />
      <rect x="44" y="4" width="32" height="5" rx="2.5" fill="rgba(255,255,255,0.12)" />
      <rect x="20" y="30" width="40" height="3" rx="1.5" fill="rgba(255,255,255,0.15)" />
      <rect x="20" y="38" width="60" height="2" rx="1" fill="rgba(255,255,255,0.07)" />
      <rect x="20" y="44" width="50" height="2" rx="1" fill="rgba(255,255,255,0.07)" />
      <rect x="20" y="58" width="80" height="48" rx="10" fill="rgba(41,151,255,0.08)" stroke="rgba(41,151,255,0.15)" strokeWidth="1" />
      <circle cx="44" cy="82" r="14" fill="rgba(41,151,255,0.12)" />
      <rect x="66" y="72" width="22" height="3" rx="1.5" fill="rgba(255,255,255,0.12)" />
      <rect x="66" y="79" width="16" height="2" rx="1" fill="rgba(255,255,255,0.06)" />
      <rect x="66" y="85" width="19" height="2" rx="1" fill="rgba(255,255,255,0.06)" />
      <rect x="20" y="118" width="35" height="35" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <rect x="63" y="118" width="35" height="35" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <rect x="20" y="162" width="80" height="14" rx="7" fill="rgba(41,151,255,0.2)" />
    </svg>
  );
}

function BrowserIllustration() {
  return (
    <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect x="1" y="1" width="198" height="138" rx="10" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
      <rect x="1" y="1" width="198" height="24" rx="10" fill="rgba(255,255,255,0.04)" />
      <rect x="1" y="13" width="198" height="12" fill="rgba(255,255,255,0.04)" />
      <circle cx="18" cy="13" r="4" fill="rgba(255,255,255,0.12)" />
      <circle cx="32" cy="13" r="4" fill="rgba(255,255,255,0.08)" />
      <circle cx="46" cy="13" r="4" fill="rgba(255,255,255,0.06)" />
      <rect x="60" y="9" width="100" height="8" rx="4" fill="rgba(255,255,255,0.06)" />
      <rect x="14" y="34" width="172" height="22" rx="4" fill="rgba(41,151,255,0.08)" />
      <rect x="14" y="34" width="80" height="22" rx="4" fill="rgba(41,151,255,0.05)" />
      <rect x="14" y="64" width="172" height="6" rx="3" fill="rgba(255,255,255,0.06)" />
      <rect x="14" y="75" width="140" height="6" rx="3" fill="rgba(255,255,255,0.04)" />
      <rect x="14" y="86" width="155" height="6" rx="3" fill="rgba(255,255,255,0.04)" />
      <rect x="14" y="100" width="52" height="20" rx="5" fill="rgba(41,151,255,0.18)" />
    </svg>
  );
}

function CardIllustration() {
  return (
    <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect x="1" y="1" width="198" height="118" rx="14" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" fill="rgba(255,255,255,0.02)" />
      <rect x="16" y="28" width="30" height="24" rx="4" fill="rgba(41,151,255,0.15)" stroke="rgba(41,151,255,0.25)" strokeWidth="1" />
      <line x1="16" y1="36" x2="46" y2="36" stroke="rgba(41,151,255,0.3)" strokeWidth="0.8" />
      <line x1="16" y1="44" x2="46" y2="44" stroke="rgba(41,151,255,0.3)" strokeWidth="0.8" />
      <line x1="28" y1="28" x2="28" y2="52" stroke="rgba(41,151,255,0.3)" strokeWidth="0.8" />
      <line x1="36" y1="28" x2="36" y2="52" stroke="rgba(41,151,255,0.3)" strokeWidth="0.8" />
      <path d="M62 40 Q66 34 70 40 Q74 46 78 40" stroke="rgba(41,151,255,0.4)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M58 40 Q64 30 70 40 Q76 50 82 40" stroke="rgba(41,151,255,0.25)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <rect x="16" y="68" width="60" height="5" rx="2.5" fill="rgba(255,255,255,0.18)" />
      <rect x="16" y="78" width="100" height="4" rx="2" fill="rgba(255,255,255,0.08)" />
      <rect x="16" y="87" width="80" height="4" rx="2" fill="rgba(255,255,255,0.06)" />
      <rect x="148" y="20" width="36" height="36" rx="4" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
      <rect x="153" y="25" width="10" height="10" rx="1" fill="rgba(255,255,255,0.15)" />
      <rect x="169" y="25" width="10" height="10" rx="1" fill="rgba(255,255,255,0.15)" />
      <rect x="153" y="41" width="10" height="10" rx="1" fill="rgba(255,255,255,0.15)" />
    </svg>
  );
}

const Illustrations = [PhoneIllustration, BrowserIllustration, CardIllustration];

type ServiceRowProps = {
  index: number;
  number: string;
  title: string;
  headline: string;
  body: string;
  tags: readonly string[];
  cta: string;
  Illustration: React.FC;
  visible: boolean;
};

function ServiceRow({ index, number, title, headline, body, tags, cta, Illustration, visible }: ServiceRowProps) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate={visible ? "show" : "hidden"}
      className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
        isEven ? "" : "lg:[&>*:first-child]:order-2"
      }`}
    >
      {/* Text */}
      <div>
        <motion.p variants={cardVariant} className="text-[12px] tracking-[0.16em] uppercase text-[rgba(245,245,247,0.3)] mb-4 font-medium">
          {number} — {title}
        </motion.p>
        <motion.h3 variants={cardVariant} className="text-[clamp(32px,4vw,52px)] font-bold text-white tracking-tight leading-[1.08] mb-6 whitespace-pre-line">
          {headline}
        </motion.h3>
        <motion.p variants={cardVariant} className="text-[17px] text-[rgba(245,245,247,0.5)] leading-relaxed mb-8 font-light">
          {body}
        </motion.p>
        <motion.div variants={cardVariant} className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[12px] px-3 py-1 rounded-full border border-white/[0.08] text-[rgba(245,245,247,0.45)] tracking-wide"
            >
              {tag}
            </span>
          ))}
        </motion.div>
        <motion.a
          variants={cardVariant}
          href="#contact"
          className="inline-flex items-center gap-1.5 mt-8 text-[14px] text-[#2997ff] hover:text-[#6eb9ff] transition-colors duration-200 group"
        >
          {cta}
          <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </motion.a>
      </div>

      {/* Illustration */}
      <motion.div
        variants={cardVariant}
        className="relative aspect-[4/3] rounded-2xl surface flex items-center justify-center p-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[rgba(41,151,255,0.04)] to-transparent rounded-2xl" />
        <div className="relative w-full h-full max-w-[260px] mx-auto">
          <Illustration />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Services() {
  const { lang } = useLang();
  const tr = t[lang].services;
  const { ref, visible } = useScrollReveal(0.1);

  return (
    <section id="services" className="py-36 px-6" ref={ref}>
      <div className="max-w-[1120px] mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="mb-24"
        >
          <p className="text-[12px] tracking-[0.16em] uppercase text-[rgba(245,245,247,0.3)] mb-5 font-medium">
            {tr.overline}
          </p>
          <h2 className="text-[clamp(40px,6vw,80px)] font-bold text-white tracking-tight leading-[1.0] max-w-2xl whitespace-pre-line">
            {tr.heading}
          </h2>
        </motion.div>

        {/* Rows */}
        <div className="space-y-36">
          {tr.items.map((s, i) => (
            <ServiceRow
              key={s.number}
              index={i}
              number={s.number}
              title={s.title}
              headline={s.headline}
              body={s.body}
              tags={s.tags}
              cta={tr.cta}
              Illustration={Illustrations[i]}
              visible={visible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
