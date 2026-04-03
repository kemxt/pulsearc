"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { useLang } from "@/lib/LangContext";
import { t } from "@/lib/translations";

const INTERVAL = 2600;

function CyclingWord({ words }: { words: readonly string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), INTERVAL);
    return () => clearInterval(timer);
  }, [words]);

  return (
    <span className="relative inline-block overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={`${index}-${words[index]}`}
          className="block text-[#2997ff]"
          initial={{ y: "105%", opacity: 0 }}
          animate={{ y: "0%",   opacity: 1 }}
          exit={{   y: "-105%", opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function PulseVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width:  `${(i + 1) * 18}%`,
            height: `${(i + 1) * 18}%`,
            border: `1px solid rgba(41, 151, 255, ${0.25 - i * 0.04})`,
          }}
          animate={{ scale: [1, 1.03, 1], opacity: [1, 0.6, 1] }}
          transition={{ duration: 3 + i * 0.6, delay: i * 0.4, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <motion.div
        className="relative z-10 w-3 h-3 rounded-full bg-[#2997ff]"
        animate={{ scale: [1, 1.4, 1], opacity: [1, 0.7, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      {[0, 90, 180, 270].map((deg) => (
        <div
          key={deg}
          className="absolute inset-0 flex items-start justify-center"
          style={{ transform: `rotate(${deg}deg)` }}
        >
          <div className="w-px h-3 bg-[rgba(41,151,255,0.3)] mt-[5%]" />
        </div>
      ))}
      <span className="absolute top-[12%] left-[50%] -translate-x-1/2 text-[10px] font-mono text-[rgba(41,151,255,0.35)] tracking-widest">N</span>
      <span className="absolute bottom-[12%] left-[50%] -translate-x-1/2 text-[10px] font-mono text-[rgba(41,151,255,0.35)] tracking-widest">S</span>
    </div>
  );
}

export default function Hero() {
  const { lang } = useLang();
  const tr = t[lang].hero;

  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const rawY  = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const rawOp = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const y       = useSpring(rawY,  { stiffness: 70, damping: 22 });
  const opacity = useSpring(rawOp, { stiffness: 70, damping: 22 });

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Top spotlight */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 40% at 60% 0%, rgba(41,151,255,0.09) 0%, transparent 70%)" }}
      />

      {/* Left edge vertical label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4"
      >
        <div className="w-px h-16 bg-gradient-to-b from-transparent to-white/10" />
        <span
          className="text-[10px] tracking-[0.22em] uppercase text-[rgba(245,245,247,0.2)] font-medium"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          {tr.location}
        </span>
        <div className="w-px h-16 bg-gradient-to-t from-transparent to-white/10" />
      </motion.div>

      {/* Main content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 flex-1 flex flex-col justify-center max-w-[1120px] w-full mx-auto px-6 lg:px-16 pt-28 pb-20"
      >
        <div className="grid lg:grid-cols-[1fr_340px] gap-12 lg:gap-0 items-center">

          {/* LEFT */}
          <div>
            {/* Overline */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 mb-10"
            >
              <svg width="18" height="18" viewBox="0 0 22 22" fill="none" className="shrink-0">
                <rect x="0" y="0" width="10" height="10" rx="2.5" fill="#2997ff" />
                <rect x="12" y="0" width="10" height="10" rx="2.5" fill="rgba(41,151,255,0.35)" />
                <rect x="0" y="12" width="10" height="10" rx="2.5" fill="rgba(41,151,255,0.35)" />
                <rect x="12" y="12" width="10" height="10" rx="2.5" fill="rgba(41,151,255,0.65)" />
              </svg>
              <span className="text-[12px] tracking-[0.18em] uppercase text-[rgba(245,245,247,0.35)] font-medium">
                Pulsearc · {tr.eyebrow}
              </span>
            </motion.div>

            {/* Headline */}
            <div className="mb-10 overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="text-[clamp(44px,7.5vw,112px)] font-bold leading-[1.0] tracking-[-0.035em] text-white"
              >
                {tr.pre}
                <br />
                <AnimatePresence mode="wait">
                  <CyclingWord key={lang} words={tr.words} />
                </AnimatePresence>
                <br />
                <span className="font-extralight text-[rgba(245,245,247,0.35)] italic">
                  {tr.post}
                </span>
              </motion.h1>
            </div>

            {/* Body */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-[16px] text-[rgba(245,245,247,0.45)] leading-[1.7] max-w-md mb-12 font-light whitespace-pre-line"
            >
              {tr.sub}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-6"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 h-11 px-7 rounded-full bg-[#2997ff] hover:bg-[#1a8aff] text-black text-[14px] font-semibold transition-all duration-200 hover:shadow-[0_0_32px_rgba(41,151,255,0.35)]"
              >
                {tr.cta}
                <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
              <a
                href="#services"
                className="text-[14px] text-[rgba(245,245,247,0.45)] hover:text-white transition-colors duration-200 link-underline"
              >
                {tr.ctaSecond}
              </a>
            </motion.div>
          </div>

          {/* RIGHT — Pulse visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block w-[340px] h-[340px] shrink-0"
          >
            <PulseVisual />
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 1 }}
          className="mt-20 pt-8 border-t border-white/[0.06]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-10">
              <AnimatePresence mode="wait">
                {tr.stats.map(({ n, label }) => (
                  <motion.div
                    key={`${lang}-${label}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-baseline gap-2.5"
                  >
                    <span className="text-[26px] font-bold text-white tracking-tight leading-none">{n}</span>
                    <span className="text-[11px] text-[rgba(245,245,247,0.3)] leading-snug hidden sm:block">{label}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-[11px] text-[rgba(245,245,247,0.2)] tracking-[0.12em] uppercase">
              <motion.div
                className="w-px h-5 bg-white/15 origin-top"
                animate={{ scaleY: [1, 0.3, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
              {tr.scroll}
            </div>
          </div>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}
