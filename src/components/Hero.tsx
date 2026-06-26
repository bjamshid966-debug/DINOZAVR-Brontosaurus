"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { heroImage } from "@/lib/data";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative min-h-[100vh] flex items-end overflow-hidden">
      {!imgError ? (
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          priority
          sizes="100vw"
          onError={() => setImgError(true)}
          className="object-cover object-[50%_30%] opacity-[0.55] grayscale-[0.15] sepia-[0.25]"
        />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,_var(--night-soft),_var(--night))]" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-night via-night/70 to-night/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-night/60 via-transparent to-night/40" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 w-full px-5 sm:px-8 pb-16 sm:pb-20 max-w-5xl"
      >
        <motion.span
          variants={item}
          className="font-mono text-[11px] sm:text-xs tracking-[0.25em] text-amber uppercase"
        >
          Sauropoda · Diplodocidae
        </motion.span>

        <motion.h1
          variants={item}
          className="font-display font-black leading-[0.92] text-bone mt-4 text-[clamp(3rem,12vw,8.5rem)]"
        >
          Brontosaurus
        </motion.h1>

        <motion.p
          variants={item}
          className="font-mono text-xs sm:text-sm text-mist mt-3 tracking-wide"
        >
          talaffuzi: bron-to-SOR-us &nbsp;·&nbsp; lotincha: &ldquo;momaqaldiroq
          kaltakesak&rdquo;
        </motion.p>

        <motion.p
          variants={item}
          className="font-body text-base sm:text-lg text-bone-dim mt-6 max-w-xl leading-relaxed"
        >
          150 million yil avval Shimoliy Amerika o&apos;rmonlarida har bir
          qadami yerni titratgan ulkan sauropod — fan tarixidagi eng mashhur
          va eng bahsli dinozavrlardan biri.
        </motion.p>

        <motion.div
          variants={item}
          className="flex items-center gap-3 mt-10 text-bone-dim"
        >
          <motion.span
            className="block w-1.5 h-1.5 rounded-full bg-amber"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase">
            Pastga suring — qadam izlarini kashf eting
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
