"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { menuItems, menuCategories } from "@/data/menu";
import { formatPrice } from "@/lib/utils";

const previewCategories = menuCategories.slice(0, 5);

export function MenuPreviewSection() {
  const [active, setActive] = useState("coffee");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const filtered = menuItems.filter((item) => item.category === active).slice(0, 6);

  return (
    <section ref={ref} className="py-24 bg-primary relative overflow-hidden">
      <div className="absolute top-0 left-1/2 w-px h-20 bg-gradient-to-b from-transparent to-gold/30" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <p className="text-gold tracking-[0.3em] uppercase text-xs mb-4">Pilihan Kami</p>
          <h2 className="font-heading text-4xl sm:text-5xl text-cream">
            Jelajahi <span className="italic text-gold">Menu</span>
          </h2>
          <p className="text-cream/50 text-sm mt-4">Dari kopi single origin hingga wedang tradisional, kami siapkan yang terbaik.</p>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {previewCategories.slice(1).map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`px-5 py-2 text-sm rounded-full border transition-all duration-300 ${
                active === cat.id
                  ? "bg-gold text-primary border-gold font-medium"
                  : "border-gold/20 text-cream/60 hover:border-gold/40 hover:text-cream"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Menu cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="group border border-gold/10 rounded-sm p-6 hover:border-gold/30 transition-all duration-400 card-warm-glow cursor-default"
                style={{ background: "rgba(15,13,12,0.5)" }}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-heading text-cream text-base group-hover:text-gold transition-colors duration-300">
                      {item.name}
                    </h3>
                    {item.tag && (
                      <span className="text-xs text-gold/60 tracking-wide italic">{item.tag}</span>
                    )}
                  </div>
                  <span className="font-body text-gold font-medium text-sm shrink-0">
                    {formatPrice(item.price)}
                  </span>
                </div>
                <p className="text-cream/50 text-xs leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-gold/40 text-gold text-sm tracking-widest uppercase rounded hover:bg-gold hover:text-primary transition-all duration-300"
          >
            Lihat Semua Menu
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
