"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export function StorySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-primary relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold/3 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-wood/20 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
              <Image
                src="/images/gallery-2.jpg"
                alt="Awan Mbengi Atmosphere"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
            </div>
            {/* Floating quote card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-overlay border border-gold/20 p-6 max-w-xs rounded-sm shadow-2xl"
            >
              <p className="font-heading text-gold italic text-sm leading-relaxed">
                "It's not about coffee & tea taste, but soul."
              </p>
              <p className="text-cream/40 text-xs mt-2 tracking-widest uppercase">— Awan Mbengi, 2007</p>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          >
            <p className="text-gold tracking-[0.3em] uppercase text-xs mb-5 font-body">Kisah Kami</p>
            <h2 className="font-heading text-4xl sm:text-5xl text-cream mb-6 leading-tight">
              Lebih dari Sekadar{" "}
              <span className="italic text-gold">Kopi & Teh</span>
            </h2>
            <div className="space-y-4 text-cream/60 text-sm sm:text-base leading-relaxed">
              <p>
                Sejak 2007, Awan Mbengi hadir sebagai ruang untuk menikmati kopi, teh, makanan rumahan, dan percakapan panjang dalam suasana Jogja yang hangat.
              </p>
              <p>
                Di sini, setiap cangkir bukan sekadar minuman. Ia adalah pintu menuju malam yang lebih bermakna — malam di mana waktu terasa melambat, dan setiap obrolan terasa lebih dekat.
              </p>
              <p>
                Awan Mbengi adalah tempat pulang sementara — bagi kamu yang rindu kehangatan, kesederhanaan, dan jiwa Jogja yang sesungguhnya.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-gold/10">
              {[
                { number: "2007", label: "Berdiri Sejak" },
                { number: "1.4rb+", label: "Ulasan Google" },
                { number: "4.5★", label: "Rating" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-2xl sm:text-3xl text-gold">{stat.number}</p>
                  <p className="text-cream/40 text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="mt-8"
            >
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-gold text-sm hover:gap-4 transition-all duration-300 group"
              >
                <span>Kenali Awan Mbengi</span>
                <span className="text-lg leading-none">→</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
