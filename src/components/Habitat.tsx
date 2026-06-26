"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { TreePine } from "lucide-react";
import { habitatImage, habitatText } from "@/lib/data";

export default function Habitat() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative px-5 sm:px-8 py-20 sm:py-28">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative aspect-[4/3] rounded-sm overflow-hidden border border-line order-1 md:order-2 bg-night-soft"
        >
          {!imgError ? (
            <Image
              src={habitatImage.src}
              alt={habitatImage.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              onError={() => setImgError(true)}
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <TreePine className="w-10 h-10 text-moss" strokeWidth={1.2} />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-night/40 to-transparent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="order-2 md:order-1"
        >
          <p className="font-mono text-[11px] tracking-[0.25em] text-amber uppercase mb-4">
            Yashash makoni
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-bone leading-[1.1] mb-6">
            {habitatText.title}
          </h2>
          {habitatText.paragraphs.map((p) => (
            <p
              key={p.slice(0, 16)}
              className="font-body text-bone-dim text-sm sm:text-base leading-relaxed mb-4"
            >
              {p}
            </p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
