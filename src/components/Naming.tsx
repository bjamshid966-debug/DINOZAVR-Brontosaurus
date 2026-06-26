"use client";

import { motion } from "framer-motion";
import { namingTimeline } from "@/lib/data";

export default function Naming() {
  return (
    <section className="relative px-5 sm:px-8 py-20 sm:py-28">
      <p className="font-mono text-[11px] tracking-[0.25em] text-amber uppercase mb-4">
        Momaqaldiroq siri
      </p>
      <h2 className="font-display text-3xl sm:text-5xl text-bone leading-[1.05] mb-4 max-w-3xl">
        Bir nom, ikki marta o&apos;lib, ikki marta tirilgan.
      </h2>
      <p className="font-body text-bone-dim max-w-2xl mb-14 sm:mb-20 leading-relaxed">
        &laquo;Brontosaurus&raquo; nomi yunoncha &laquo;bronte&raquo;
        (momaqaldiroq) va &laquo;sauros&raquo; (kaltakesak) so&apos;zlaridan
        kelib chiqqan. Ammo bu nom fan tarixidagi eng g&apos;alati janjalning
        markazida bo&apos;lgan.
      </p>

      <div className="relative max-w-3xl">
        <div className="absolute left-[3px] sm:left-[5px] top-2 bottom-2 w-px bg-line" />
        <div className="space-y-10 sm:space-y-12">
          {namingTimeline.map((e, i) => (
            <motion.div
              key={e.year}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="relative pl-8 sm:pl-10"
            >
              <span className="absolute left-0 top-1.5 w-[7px] h-[7px] rounded-full bg-thunder" />
              <span className="font-mono text-xs text-amber tracking-[0.1em]">
                {e.year}
              </span>
              <h3 className="font-display text-lg sm:text-xl text-bone mt-1">
                {e.title}
              </h3>
              <p className="font-body text-sm sm:text-base text-bone-dim mt-1.5 leading-relaxed">
                {e.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
