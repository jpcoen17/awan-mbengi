"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const previewImages = [
  { src: "/images/gallery-1.jpg", span: "row-span-2" },
  { src: "/images/gallery-2.jpg", span: "" },
  { src: "/images/gallery-3.jpg", span: "" },
  { src: "/images/gallery-4.jpg", span: "row-span-2" },
  { src: "/images/gallery-5.jpg", span: "" },
];

export function GalleryPreviewSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-overlay relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <p className="text-gold tracking-[0.3em] uppercase text-xs mb-4">Visual</p>
          <h2 className="font-heading text-4xl sm:text-5xl text-cream">
            Momen <span className="italic text-gold">Awan Mbengi</span>
          </h2>
        </motion.div>

        {/* Grid gallery */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 auto-rows-[220px]"
        >
          {previewImages.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`relative overflow-hidden rounded-sm group cursor-pointer ${img.span}`}
            >
              <Image
                src={img.src}
                alt="Awan Mbengi Gallery"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-10"
        >
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-gold text-sm hover:gap-4 transition-all duration-300"
          >
            <span>Lihat Semua Foto</span>
            <span>→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
