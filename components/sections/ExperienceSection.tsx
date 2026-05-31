"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Coffee, Utensils, Moon, Home } from "lucide-react";

const features = [
  {
    icon: Coffee,
    title: "Coffee & Tea",
    subtitle: "100% Arabika",
    description: "Kopi single origin dari Gayo, Sunda, hingga biji eksotis pilihan. Teh dan wedang tradisional yang menyentuh jiwa.",
    detail: "Brewing at 07.05 AM",
  },
  {
    icon: Utensils,
    title: "Comfort Food",
    subtitle: "Masakan Rumahan",
    description: "Ayam goreng, nasi goreng kampung, indomie, dan camilan tradisional yang terasa seperti masakan ibu.",
    detail: "Homestyle & Hearty",
  },
  {
    icon: Moon,
    title: "Night Atmosphere",
    subtitle: "Malam Jogja",
    description: "Cahaya redup, aroma kopi, suara malam yang tenang. Tempat di mana percakapan panjang terasa alami.",
    detail: "Open until 01.00 WIB",
  },
  {
    icon: Home,
    title: "Rustic Heritage",
    subtitle: "Suasana Tradisional",
    description: "Arsitektur kayu, tekstur hangat, dan jiwa Jawa yang otentik. Bukan café modern — ini rumah kedua.",
    detail: "Est. 2007",
  },
];

export function ExperienceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-overlay relative overflow-hidden">
      <div className="absolute inset-0 opacity-30"
        style={{
          background: "radial-gradient(ellipse at 20% 50%, rgba(91,58,41,0.3) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(200,164,106,0.08) 0%, transparent 60%)"
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-gold tracking-[0.3em] uppercase text-xs mb-4">Pengalaman</p>
          <h2 className="font-heading text-4xl sm:text-5xl text-cream leading-tight">
            Kenapa <span className="italic text-gold">Awan Mbengi?</span>
          </h2>
          <p className="text-cream/50 text-sm mt-4 max-w-md mx-auto">
            Lebih dari sebuah tempat — sebuah perasaan yang sulit dilupakan.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className="group relative border border-gold/10 rounded-sm p-7 hover:border-gold/30 card-warm-glow transition-all duration-500 cursor-default"
                style={{ background: "rgba(36,26,20,0.6)" }}
              >
                {/* Warm gradient hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-sm"
                  style={{ background: "linear-gradient(135deg, rgba(200,164,106,0.05) 0%, transparent 60%)" }}
                />

                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center mb-5 group-hover:border-gold/50 transition-colors duration-300">
                    <Icon size={20} className="text-gold" />
                  </div>
                  <p className="text-gold/60 text-xs tracking-widest uppercase mb-1">{feature.subtitle}</p>
                  <h3 className="font-heading text-cream text-xl mb-3">{feature.title}</h3>
                  <p className="text-cream/50 text-sm leading-relaxed">{feature.description}</p>
                  <p className="text-gold/40 text-xs mt-4 tracking-wide italic">{feature.detail}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
