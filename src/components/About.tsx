"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/LangContext";
import { t } from "@/lib/translations";
import { useScrollReveal } from "./useScrollReveal";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut" as const } },
};

export default function About() {
  const { lang } = useLang();
  const tr = t[lang].about;
  const { ref, visible } = useScrollReveal(0.1);

  const [q0, q1, q2, q3] = tr.quote;

  return (
    <section id="about" className="py-36 px-6" ref={ref}>
      <div className="max-w-[1120px] mx-auto">

        {/* Big quote */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-28"
        >
          <p className="text-[12px] tracking-[0.16em] uppercase text-[rgba(245,245,247,0.3)] mb-8 font-medium">
            {tr.overline}
          </p>
          <p className="text-[clamp(20px,3vw,40px)] font-light text-white leading-[1.45] tracking-[-0.02em] max-w-4xl">
            {q0}
            <span className="text-[rgba(245,245,247,0.45)]">{q1}</span>
            {q2}
            <span className="text-white font-medium">{q3}</span>
          </p>
        </motion.div>

        {/* Values grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={visible ? "show" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px border border-white/[0.06] rounded-2xl overflow-hidden"
        >
          {tr.values.map((v) => (
            <motion.div
              key={v.n}
              variants={item}
              className="p-8 surface group hover:bg-white/[0.05] transition-colors duration-500"
            >
              <p className="text-[11px] tracking-[0.14em] uppercase text-[rgba(245,245,247,0.22)] mb-6 font-medium">
                {v.n}
              </p>
              <h4 className="text-[16px] font-semibold text-white mb-3 leading-snug tracking-tight">
                {v.title}
              </h4>
              <p className="text-[13px] text-[rgba(245,245,247,0.42)] leading-relaxed font-light">
                {v.body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
