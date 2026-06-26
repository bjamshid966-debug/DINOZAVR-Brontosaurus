"use client";

import { motion, useScroll } from "framer-motion";

export default function Nav() {
  const { scrollYProgress } = useScroll();

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="flex items-center justify-between px-5 sm:px-8 py-4">
        <span className="font-mono text-[11px] tracking-[0.2em] text-bone-dim uppercase">
          Arxiv № BR-1879
        </span>
        <span className="font-display text-sm sm:text-base tracking-wide text-bone">
          BRONTOSAURUS
        </span>
      </div>
      <motion.div
        className="h-[2px] bg-thunder origin-left"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  );
}
