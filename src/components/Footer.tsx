"use client";

import { useLang } from "@/lib/LangContext";
import { t } from "@/lib/translations";

export default function Footer() {
  const { lang } = useLang();
  const tr = t[lang].footer;

  return (
    <footer className="border-t border-white/[0.06] pt-20 pb-12 px-6">
      <div className="max-w-[1120px] mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 mb-20">

          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <rect x="0" y="0" width="10" height="10" rx="2.5" fill="#2997ff" />
                <rect x="12" y="0" width="10" height="10" rx="2.5" fill="rgba(41,151,255,0.35)" />
                <rect x="0" y="12" width="10" height="10" rx="2.5" fill="rgba(41,151,255,0.35)" />
                <rect x="12" y="12" width="10" height="10" rx="2.5" fill="rgba(41,151,255,0.65)" />
              </svg>
              <span className="text-[15px] font-semibold text-white">Pulsearc</span>
            </a>
            <p className="text-[13px] text-[rgba(245,245,247,0.35)] leading-relaxed max-w-[220px] font-light">
              {tr.tagline}
            </p>
          </div>

          {/* Link cols */}
          {Object.entries(tr.cols).map(([category, links]) => (
            <div key={category}>
              <p className="text-[11px] tracking-[0.14em] uppercase text-[rgba(245,245,247,0.25)] mb-5 font-medium">
                {category}
              </p>
              <ul className="space-y-3">
                {(links as readonly string[]).map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="link-underline text-[13px] text-[rgba(245,245,247,0.42)] hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="hr mb-8" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-[rgba(245,245,247,0.22)]">
          <span>{tr.copy}</span>
          <span>{tr.stack}</span>
        </div>
      </div>
    </footer>
  );
}
