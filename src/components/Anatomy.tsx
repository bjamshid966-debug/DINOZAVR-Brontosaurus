"use client";

import { motion } from "framer-motion";
import { scaleComparisons } from "@/lib/data";

export default function Anatomy() {
  return (
    <section className="relative px-5 sm:px-8 py-20 sm:py-28 bg-night-soft/40">
      <div className="max-w-4xl">
        <p className="font-mono text-[11px] tracking-[0.25em] text-amber uppercase mb-4">
          Anatomiya
        </p>
        <h2 className="font-display text-3xl sm:text-5xl text-bone leading-[1.05] mb-12 sm:mb-16">
          Raqamlarni his qilish qiyin — shu sabab ularni taqqoslaymiz.
        </h2>
      </div>

      <div className="divide-y divide-line border-y border-line">
        {scaleComparisons.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="grid sm:grid-cols-[1fr_1.4fr] gap-3 sm:gap-10 py-8 sm:py-10"
          >
            <div>
              <span className="font-mono text-[11px] tracking-[0.15em] text-mist uppercase block mb-2">
                {c.title}
              </span>
              <span className="font-display text-3xl sm:text-4xl text-amber">
                {c.value}
              </span>
            </div>
            <p className="font-body text-bone-dim text-sm sm:text-base leading-relaxed self-center">
              {c.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
