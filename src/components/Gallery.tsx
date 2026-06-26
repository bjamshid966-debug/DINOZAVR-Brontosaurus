"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Bone } from "lucide-react";
import { galleryPlates } from "@/lib/data";
import ThunderLine from "./ThunderLine";

function GalleryCard({
  plate,
  index,
}: {
  plate: (typeof galleryPlates)[number];
  index: number;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.figure
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="group"
    >
      <div className="relative aspect-[4/3] overflow-hidden border border-line rounded-sm bg-night-soft">
        {!imgError ? (
          <Image
            src={plate.src}
            alt={plate.alt}
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            onError={() => setImgError(true)}
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Bone className="w-9 h-9 text-bone-dim" strokeWidth={1.2} />
          </div>
        )}
        <span className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.15em] uppercase bg-night/80 text-amber px-2 py-1 rounded-sm border border-line">
          Plate {plate.plate} · {plate.year}
        </span>
      </div>
      <figcaption className="font-body text-xs sm:text-sm text-bone-dim mt-3 leading-relaxed">
        {plate.caption}
      </figcaption>
    </motion.figure>
  );
}

export default function Gallery() {
  return (
    <section className="relative px-5 sm:px-8 py-20 sm:py-28 bg-night-soft/40">
      <p className="font-mono text-[11px] tracking-[0.25em] text-amber uppercase mb-4">
        Ilmiy plitalar
      </p>
      <h2 className="font-display text-3xl sm:text-5xl text-bone leading-[1.05] mb-12 sm:mb-16 max-w-2xl">
        Suyaklardan bo&apos;yoqgacha — kashfiyot tarixi.
      </h2>

      <div className="grid sm:grid-cols-2 gap-8 sm:gap-10">
        {galleryPlates.map((plate, i) => (
          <GalleryCard key={plate.plate} plate={plate} index={i} />
        ))}
      </div>

      <ThunderLine className="text-thunder mt-20 sm:mt-28" />
    </section>
  );
}

