"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export function EmotionalSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section ref={ref} className="relative py-36 overflow-hidden">
      {/* Background parallax */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <Image
          src="/images/gallery-6.jpg"
          alt="Malam Awan Mbengi"
          fill
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-overlay/85 via-primary/75 to-overlay/90" />
      <div className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, transparent 20%, rgba(15,13,12,0.8) 80%)" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2 }}
        >
          <p className="text-gold/60 tracking-[0.4em] uppercase text-xs mb-8">Filosofi Malam</p>
          <blockquote className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-cream leading-tight mb-8">
            "Malam yang panjang,{" "}
            <span className="italic text-gold">obrolan yang hangat</span>,
            secangkir kopi, dan{" "}
            <span className="italic text-gold/80">tempat pulang sementara</span>."
          </blockquote>
          <p className="text-cream/50 text-sm sm:text-base max-w-lg mx-auto mb-10">
            Awan Mbengi bukan sekadar tempat minum kopi. Ini adalah ruang untuk jiwa yang butuh tenang.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/reservasi"
              className="px-8 py-3.5 bg-gold text-primary font-body font-medium text-sm tracking-widest uppercase rounded hover:bg-gold-light transition-all duration-300"
            >
              Buat Reservasi
            </Link>
            <Link
              href="/about"
              className="px-8 py-3.5 border border-cream/20 text-cream text-sm tracking-widest uppercase rounded hover:border-gold hover:text-gold transition-all duration-300"
            >
              Kisah Kami
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
