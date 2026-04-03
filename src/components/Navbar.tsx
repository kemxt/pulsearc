"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "@/lib/LangContext";
import { t } from "@/lib/translations";

export default function Navbar() {
  const { lang, setLang } = useLang();
  const tr = t[lang].nav;

  const [scrolled,   setScrolled]   = useState(false);
  const [open,       setOpen]        = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 1);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { label: tr.services, href: "#services" },
    { label: tr.work,     href: "#work"     },
    { label: tr.tech,     href: "#tech"     },
    { label: tr.about,    href: "#about"    },
    { label: tr.contact,  href: "#contact"  },
  ];

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.2 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "nav-glass" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1120px] mx-auto h-14 px-6 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="shrink-0">
            <rect x="0" y="0" width="10" height="10" rx="2.5" fill="#2997ff" />
            <rect x="12" y="0" width="10" height="10" rx="2.5" fill="rgba(41,151,255,0.35)" />
            <rect x="0" y="12" width="10" height="10" rx="2.5" fill="rgba(41,151,255,0.35)" />
            <rect x="12" y="12" width="10" height="10" rx="2.5" fill="rgba(41,151,255,0.65)" />
          </svg>
          <span className="text-[15px] font-semibold tracking-tight text-white">Pulsearc</span>
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="link-underline text-[13px] text-[rgba(245,245,247,0.6)] hover:text-white transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right side: lang switch + CTA */}
        <div className="hidden md:flex items-center gap-5">
          {/* Language toggle */}
          <LangToggle lang={lang} setLang={setLang} />

          <a
            href="#contact"
            className="text-[13px] font-medium text-[#2997ff] hover:text-[#6eb9ff] transition-colors duration-200"
          >
            {tr.cta} →
          </a>
        </div>

        {/* Mobile right: lang + hamburger */}
        <div className="md:hidden flex items-center gap-4">
          <LangToggle lang={lang} setLang={setLang} />
          <button
            className="relative w-6 h-5 flex flex-col justify-between"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            <motion.span
              animate={open ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="block h-0.5 w-6 bg-white rounded-full origin-left"
            />
            <motion.span
              animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
              className="block h-0.5 w-6 bg-white rounded-full"
            />
            <motion.span
              animate={open ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="block h-0.5 w-6 bg-white rounded-full origin-left"
            />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="md:hidden overflow-hidden nav-glass border-t border-white/5"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                  onClick={() => setOpen(false)}
                  className="text-[17px] font-medium text-white/80 hover:text-white transition-colors"
                >
                  {l.label}
                </motion.a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 text-[15px] font-medium text-[#2997ff]"
              >
                {tr.cta} →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

/* ── Language toggle — minimal pill ── */
function LangToggle({ lang, setLang }: { lang: "en" | "pl"; setLang: (l: "en" | "pl") => void }) {
  return (
    <div className="flex items-center rounded-full border border-white/[0.1] overflow-hidden text-[11px] font-semibold tracking-[0.08em] uppercase">
      {(["en", "pl"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`px-3 py-1 transition-all duration-200 ${
            lang === l
              ? "bg-[#2997ff] text-black"
              : "text-[rgba(245,245,247,0.35)] hover:text-white"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
