"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Dimas Prasetyo",
    rating: 5,
    date: "Maret 2024",
    text: "Tempat yang luar biasa! Suasananya bener-bener bikin betah, apalagi pas malam hari. Kopi arabika Gayonya mantap banget, nggak terlalu pahit. Udah jadi tempat favorit saya tiap ke Jogja.",
    location: "Jakarta",
  },
  {
    name: "Sari Rahayu",
    rating: 5,
    date: "Februari 2024",
    text: "Wedang Uwuhnya enak banget, hangat dan rasanya autentik. Tempatnya nyaman, nggak berisik, cocok buat nongkrong sambil ngobrol lama. Harganya sangat worth it untuk suasana seperti ini.",
    location: "Semarang",
  },
  {
    name: "Budi Santoso",
    rating: 5,
    date: "Januari 2024",
    text: "Awan Mbengi adalah tempat yang saya cari ketika ingin merasakan Jogja yang sesungguhnya. Nasi goreng kampungnya enak banget, dan kopi kampungnya bikin nostalgia. Recommended!",
    location: "Bandung",
  },
  {
    name: "Fitri Handayani",
    rating: 5,
    date: "Desember 2023",
    text: "Datang pertama kali langsung jatuh cinta sama tempatnya. Rustic, hangat, dan tenang. Dirty latte-nya enak banget. Pelayanannya juga ramah. Pasti balik lagi!",
    location: "Yogyakarta",
  },
  {
    name: "Arif Wicaksono",
    rating: 4,
    date: "November 2023",
    text: "Tempat yang cozy banget buat nongkrong sambil kerja. Koneksi wifi oke, kopi enak, dan suasananya mendukung buat fokus. Favorite saya Vietnamese Coffee Drip-nya!",
    location: "Solo",
  },
];

export function ReviewSection() {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const prev = () => setCurrent((c) => (c === 0 ? reviews.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === reviews.length - 1 ? 0 : c + 1));

  return (
    <section ref={ref} className="py-24 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-20"
        style={{ background: "radial-gradient(ellipse at center, rgba(200,164,106,0.15) 0%, transparent 70%)" }}
      />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <p className="text-gold tracking-[0.3em] uppercase text-xs mb-4">Cerita Mereka</p>
          <h2 className="font-heading text-4xl sm:text-5xl text-cream">
            Yang Mereka <span className="italic text-gold">Rasakan</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="border border-gold/15 rounded-sm p-8 sm:p-12 text-center relative"
              style={{ background: "rgba(15,13,12,0.6)" }}
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: reviews[current].rating }).map((_, i) => (
                  <Star key={i} size={14} className="fill-gold text-gold" />
                ))}
              </div>

              <blockquote className="font-heading text-xl sm:text-2xl text-cream/90 leading-relaxed italic mb-8">
                "{reviews[current].text}"
              </blockquote>

              <div>
                <p className="text-gold font-medium text-sm">{reviews[current].name}</p>
                <p className="text-cream/40 text-xs mt-1">{reviews[current].location} · {reviews[current].date}</p>
              </div>

              {/* Decorative quote mark */}
              <div className="absolute top-6 left-8 font-heading text-6xl text-gold/5 leading-none select-none">
                "
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-cream/60 hover:border-gold hover:text-gold transition-all duration-300"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === current ? "w-6 h-1.5 bg-gold" : "w-1.5 h-1.5 bg-cream/20"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-cream/60 hover:border-gold hover:text-gold transition-all duration-300"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-10"
        >
          <p className="text-cream/40 text-xs">Rating 4.5 ★ dari 1.455 ulasan Google · @awanmbengijogja</p>
        </motion.div>
      </div>
    </section>
  );
}
