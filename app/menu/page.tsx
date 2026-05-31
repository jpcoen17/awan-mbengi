"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { menuItems, menuCategories } from "@/data/menu";
import { formatPrice } from "@/lib/utils";
import Image from "next/image";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return menuItems.filter((item) => {
      const matchCat = activeCategory === "all" || item.category === activeCategory;
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  return (
    <div className="min-h-screen bg-primary pt-28 pb-20">
      <div className="relative mb-12 text-center px-6">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-gold tracking-[0.4em] uppercase text-xs mb-4">Awan Mbengi Jogja</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-heading text-5xl sm:text-6xl text-cream mb-3">
          Menu <span className="italic text-gold">Pilihan</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-cream/50 text-sm max-w-md mx-auto mb-6">
          100% biji arabika pilihan. Teh, wedang, dan hidangan rumahan yang menyentuh jiwa.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="flex justify-center gap-4">
          <div className="relative w-28 h-40 rounded-sm overflow-hidden border border-gold/20 shadow-lg">
            <Image src="/images/menu-1.png" alt="Menu" fill className="object-cover" />
          </div>
          <div className="relative w-28 h-40 rounded-sm overflow-hidden border border-gold/20 shadow-lg">
            <Image src="/images/menu-2.png" alt="Menu" fill className="object-cover" />
          </div>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="relative max-w-md mx-auto mb-8">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" />
          <input type="text" placeholder="Cari menu..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-warm pl-11" />
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex flex-wrap justify-center gap-2 mb-10">
          {menuCategories.map((cat) => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 text-sm rounded-full border transition-all duration-300 ${activeCategory === cat.id ? "bg-gold text-primary border-gold font-medium" : "border-gold/20 text-cream/60 hover:border-gold/40 hover:text-cream"}`}>
              {cat.label}
            </button>
          ))}
        </motion.div>

        <p className="text-cream/40 text-xs text-center mb-8">{filtered.length} menu tersedia</p>

        <AnimatePresence mode="wait">
          <motion.div key={activeCategory + search} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item, i) => (
              <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.04, 0.4) }}
                className="group border border-gold/10 rounded-sm p-6 hover:border-gold/30 transition-all duration-400 card-warm-glow" style={{ background: "rgba(15,13,12,0.5)" }}>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-heading text-cream text-base group-hover:text-gold transition-colors duration-300">{item.name}</h3>
                      {item.tag && (
                        <span className={`text-xs px-2 py-0.5 rounded-full border ${item.tag === "new" ? "border-green-500/40 text-green-400" : item.tag === "limited" ? "border-gold/50 text-gold" : "border-cream/20 text-cream/40"}`}>{item.tag}</span>
                      )}
                    </div>
                  </div>
                  <span className="font-body text-gold font-semibold text-sm shrink-0 bg-gold/10 px-3 py-1 rounded">{formatPrice(item.price)}</span>
                </div>
                <p className="text-cream/50 text-xs leading-relaxed">{item.description}</p>
                <div className="mt-4 pt-4 border-t border-gold/5">
                  <span className="text-xs text-cream/25 tracking-widest uppercase">{menuCategories.find(c => c.id === item.category)?.label}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-cream/40 font-heading text-xl">Menu tidak ditemukan</p>
          </div>
        )}

        <div className="mt-16 border border-gold/10 rounded-sm p-6 text-center" style={{ background: "rgba(91,58,41,0.1)" }}>
          <p className="font-heading text-gold italic text-sm">Sambal tersedia dalam 3 pilihan:</p>
          <p className="text-cream/50 text-xs mt-1">Sambal Tomat · Sambal Bawang · Sambal Kacang</p>
          <p className="text-cream/30 text-xs mt-3">Harga belum termasuk pajak. Menu dan harga dapat berubah sewaktu-waktu.</p>
        </div>
      </div>
    </div>
  );
}
