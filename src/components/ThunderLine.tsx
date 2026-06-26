"use client";

import { motion } from "framer-motion";

interface ThunderLineProps {
  className?: string;
}

/**
 * The page's signature motif: a seismograph-style waveform that stands in for
 * the ground-shaking footsteps implied by the name "Brontosaurus" (thunder lizard).
 * Draws itself in once when scrolled into view, then idles with a faint pulse.
 */
export default function ThunderLine({ className = "" }: ThunderLineProps) {
  return (
    <div className={`w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className="w-full h-[clamp(24px,4vw,48px)]"
      >
        <motion.path
          d="M0,30 L80,30 L100,10 L120,50 L140,8 L160,52 L180,30 L260,30 L290,18 L320,42 L350,30 L430,30 L460,4 L490,56 L520,30 L600,30 L630,16 L660,44 L690,30 L770,30 L800,12 L830,48 L860,30 L940,30 L970,20 L1000,40 L1030,30 L1200,30"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.7 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}
