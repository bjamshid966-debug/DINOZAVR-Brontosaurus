"use client";

import { motion } from "framer-motion";
import { specimenFacts } from "@/lib/data";
import ThunderLine from "./ThunderLine";

const rotations = [-1.4, 0.8, -0.6, 1.2, -1, 0.6];

export default function FieldNotes() {
  return (
    <section className="relative px-5 sm:px-8 py-20 sm:py-28">
      <p className="font-mono text-[11px] tracking-[0.25em] text-amber uppercase mb-8">
        Dala daftari · Asosiy ko&apos;rsatkichlar
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
        {specimenFacts.map((fact, i) => (
          <motion.div
            key={fact.label}
            initial={{ opacity: 0, y: 16, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: rotations[i % rotations.length] }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.06, ease: "easeOut" }}
            className="border border-line rounded-sm px-4 py-5 bg-night-soft/60"
          >
            <span className="font-mono text-[10px] tracking-[0.18em] text-mist uppercase block">
              {fact.label}
            </span>
            <span className="font-display text-xl sm:text-2xl text-bone block mt-2 leading-tight">
              {fact.value}
            </span>
            <span className="font-body text-xs text-bone-dim block mt-1.5">
              {fact.detail}
            </span>
          </motion.div>
        ))}
      </div>

      <ThunderLine className="text-thunder mt-20 sm:mt-28" />
    </section>
  );
}
