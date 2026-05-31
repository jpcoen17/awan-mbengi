"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const galleryImages = [
  "/images/gallery-1.jpg",
  "/images/gallery-3.jpg",
  "/images/gallery-5.jpg",
  "/images/gallery-7.jpg",
];

export function HeroSection() {
  const imgIndex = useRef(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // simple slideshow handled via CSS animation
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image slideshow */}
      {galleryImages.map((src, i) => (
        <motion.div
          key={src}
          className="absolute inset-0"
          initial={{ opacity: i === 0 ? 1 : 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 16,
            delay: i * 4,
            repeat: Infinity,
            repeatDelay: (galleryImages.length - 1) * 4,
            ease: "easeInOut",
          }}
        >
          <Image
            src={src}
            alt="Awan Mbengi Atmosphere"
            fill
            className="object-cover"
            priority={i === 0}
          />
        </motion.div>
      ))}

      {/* Cinematic dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-overlay/80 via-primary/70 to-overlay/90 z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-transparent to-primary/60 z-10" />

      {/* Warm vignette */}
      <div className="absolute inset-0 z-10"
        style={{
          background: "radial-gradient(ellipse at center, transparent 30%, rgba(15,13,12,0.7) 100%)"
        }}
      />

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-gold tracking-[0.4em] uppercase text-xs sm:text-sm mb-6 font-body"
        >
          — Since 2007 —
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="font-heading text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-cream leading-none mb-4"
        >
          Awan
          <br />
          <span className="text-gradient-gold italic">Mbengi</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="font-heading text-gold/80 text-lg sm:text-xl md:text-2xl italic mb-4"
        >
          Coffee & Tea with Soul Since 2007
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="text-cream/60 text-sm sm:text-base max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Bukan sekadar tempat menikmati kopi dan teh. Tempat untuk menikmati malam, cerita, dan suasana Jogja.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/menu"
            className="px-8 py-3.5 bg-gold text-primary font-body font-medium text-sm tracking-widest uppercase rounded hover:bg-gold-light transition-all duration-300 hover:shadow-lg hover:shadow-gold/20"
          >
            Explore Menu
          </Link>
          <Link
            href="/contact"
            className="px-8 py-3.5 border border-cream/30 text-cream text-sm tracking-widest uppercase rounded hover:border-gold hover:text-gold transition-all duration-300"
          >
            Visit Awan Mbengi
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <p className="text-cream/40 text-xs tracking-widest uppercase">Scroll</p>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} className="text-gold/60" />
        </motion.div>
      </motion.div>

      {/* Logo watermark subtle */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.06 }}
        transition={{ delay: 1 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[500px] h-[500px] pointer-events-none"
      >
        <Image src="/images/logo.jpg" alt="" fill className="object-contain" />
      </motion.div>
    </section>
  );
}
