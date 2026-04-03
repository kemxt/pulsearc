"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { useLang } from "@/lib/LangContext";
import { t } from "@/lib/translations";
import { useScrollReveal } from "./useScrollReveal";

const inputCls = `
  w-full bg-transparent border-b border-white/[0.1] py-4 text-[15px] text-white
  placeholder:text-[rgba(245,245,247,0.25)] focus:outline-none
  focus:border-[#2997ff] transition-colors duration-300 font-light
`.trim();

export default function Contact() {
  const { lang } = useLang();
  const tr = t[lang].contact;
  const { ref, visible } = useScrollReveal(0.15);
  const [done, setDone] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setDone(true);
  }

  return (
    <section id="contact" className="py-36 px-6" ref={ref}>
      <div className="max-w-[1120px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 lg:gap-32 items-start">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[12px] tracking-[0.16em] uppercase text-[rgba(245,245,247,0.3)] mb-6 font-medium">
              {tr.overline}
            </p>
            <h2 className="text-[clamp(40px,5vw,72px)] font-bold text-white tracking-tight leading-[1.0] mb-8">
              {tr.headingLine1}
              <br />
              <span className="text-gradient-blue">{tr.headingLine2}</span>
              <br />
              {tr.headingLine3}
            </h2>
            <p className="text-[17px] text-[rgba(245,245,247,0.48)] leading-relaxed font-light max-w-sm">
              {tr.sub}
            </p>

            <div className="mt-12 pt-10 border-t border-white/[0.07]">
              <p className="text-[12px] tracking-[0.12em] uppercase text-[rgba(245,245,247,0.25)] mb-3">
                {tr.emailLabel}
              </p>
              <a
                href="mailto:contact@pulsearc.pl"
                className="link-underline text-[16px] text-[rgba(245,245,247,0.7)] hover:text-white transition-colors"
              >
                contact@pulsearc.pl
              </a>
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.9, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            {done ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-5 pt-8"
              >
                <div className="w-14 h-14 rounded-full border border-[#2997ff]/40 flex items-center justify-center mb-2">
                  <svg className="w-7 h-7 text-[#2997ff]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <motion.path
                      strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                    />
                  </svg>
                </div>
                <h3 className="text-[28px] font-bold text-white tracking-tight">{tr.successTitle}</h3>
                <p className="text-[16px] text-[rgba(245,245,247,0.48)] font-light leading-relaxed">
                  {tr.successBody}
                </p>
                <button
                  onClick={() => setDone(false)}
                  className="self-start mt-2 text-[13px] text-[rgba(245,245,247,0.3)] hover:text-white transition-colors link-underline"
                >
                  {tr.successReset}
                </button>
              </motion.div>
            ) : (
              <form onSubmit={submit} className="space-y-8 pt-2">
                <input required type="text"  placeholder={tr.placeholderName}  className={inputCls} />
                <input required type="email" placeholder={tr.placeholderEmail} className={inputCls} />
                <select
                  required
                  defaultValue=""
                  className={`${inputCls} cursor-pointer appearance-none`}
                  style={{ colorScheme: "dark" }}
                >
                  <option value="" disabled>{tr.placeholderSelect}</option>
                  <option value="mobile">{tr.optionMobile}</option>
                  <option value="web">{tr.optionWeb}</option>
                  <option value="card">{tr.optionCard}</option>
                  <option value="other">{tr.optionOther}</option>
                </select>
                <textarea
                  required
                  rows={3}
                  placeholder={tr.placeholderMsg}
                  className={`${inputCls} resize-none`}
                />
                <button
                  type="submit"
                  className="group flex items-center gap-2 text-[15px] font-semibold text-[#2997ff] hover:text-[#6eb9ff] transition-colors duration-200 pt-2"
                >
                  {tr.submit}
                  <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
