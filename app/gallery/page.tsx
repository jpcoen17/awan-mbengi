"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";

const categories = [
  { id: "all", label: "Semua" },
  { id: "space", label: "Suasana" },
  { id: "food", label: "Food & Drink" },
  { id: "night", label: "Night Vibes" },
];

const images = [
  { src: "/images/gallery-1.jpg", category: "space", title: "Suasana Awan Mbengi" },
  { src: "/images/gallery-2.jpg", category: "night", title: "Malam yang Hangat" },
  { src: "/images/gallery-3.jpg", category: "food", title: "Sajian Awan Mbengi" },
  { src: "/images/gallery-4.jpg", category: "space", title: "Ruang yang Nyaman" },
  { src: "/images/gallery-5.jpg", category: "night", title: "Cahaya Malam" },
  { src: "/images/gallery-6.jpg", category: "space", title: "Heritage Atmosphere" },
  { src: "/images/gallery-7.jpg", category: "food", title: "Kopi & Teh Pilihan" },
  { src: "/images/gallery-8.jpg", category: "night", title: "Obrolan Panjang" },
  { src: "/images/gallery-9.jpg", category: "space", title: "Jogja di Malam Hari" },
  { src: "/images/gallery-10.jpg", category: "food", title: "Moment Bersama" },
];

export default function GalleryPage() {
  const [active, setActive] = useState("all");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered = images.filter((img) => active === "all" || img.category === active);

  return (
    <div className="min-h-screen bg-primary pt-28 pb-20">
      <div className="text-center mb-14 px-6">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-gold tracking-[0.4em] uppercase text-xs mb-4">Visual Story</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-heading text-5xl sm:text-6xl text-cream mb-4">
          Gallery <span className="italic text-gold">Awan Mbengi</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-cream/50 text-sm max-w-md mx-auto">
          Setiap sudut menyimpan cerita. Setiap momen layak dikenang.
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button key={cat.id} onClick={() => setActive(cat.id)}
              className={`px-5 py-2 text-sm rounded-full border transition-all duration-300 ${active === cat.id ? "bg-gold text-primary border-gold font-medium" : "border-gold/20 text-cream/60 hover:border-gold/40 hover:text-cream"}`}>
              {cat.label}
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="masonry-grid">
            {filtered.map((img, i) => (
              <motion.div
                key={img.src}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="masonry-grid-item group relative overflow-hidden rounded-sm cursor-pointer"
                onClick={() => setLightbox(img.src)}
              >
                <div className="relative w-full" style={{ aspectRatio: i % 3 === 0 ? "3/4" : i % 3 === 1 ? "4/3" : "1/1" }}>
                  <Image src={img.src} alt={img.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
                    <ZoomIn size={28} className="text-cream" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                    <p className="text-cream text-xs font-heading">{img.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-overlay/95 z-[500] flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl max-h-[85vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-[80vh]">
                <Image src={lightbox} alt="Gallery" fill className="object-contain" />
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-3 right-3 w-10 h-10 bg-primary/80 rounded-full flex items-center justify-center text-cream hover:text-gold transition-colors"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
