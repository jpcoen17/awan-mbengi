"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

export function LocationSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-overlay relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-14">
          <p className="text-gold tracking-[0.3em] uppercase text-xs mb-4">Temukan Kami</p>
          <h2 className="font-heading text-4xl sm:text-5xl text-cream">
            Kunjungi <span className="italic text-gold">Awan Mbengi</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }} className="space-y-6">
            <div className="border border-gold/10 rounded-sm p-6" style={{ background: "rgba(36,26,20,0.5)" }}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock size={16} className="text-gold" />
                </div>
                <div>
                  <h3 className="font-heading text-cream text-lg mb-2">Jam Operasional</h3>
                  <p className="text-cream/60 text-sm">Setiap hari</p>
                  <p className="text-gold text-xl font-heading mt-1">07.05 – 01.00 WIB</p>
                  <p className="text-cream/40 text-xs mt-2 italic">"We Begin Brewing at 07:05 AM"</p>
                </div>
              </div>
            </div>

            <div className="border border-gold/10 rounded-sm p-6" style={{ background: "rgba(36,26,20,0.5)" }}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={16} className="text-gold" />
                </div>
                <div>
                  <h3 className="font-heading text-cream text-lg mb-2">Lokasi</h3>
                  <p className="text-cream/60 text-sm leading-relaxed">
                    Jl. Kaliurang No. KM 9, Gondangan, Sardonoharjo,<br />
                    Kec. Ngaglik, Kabupaten Sleman,<br />
                    Daerah Istimewa Yogyakarta 55581
                  </p>
                  <a href="https://maps.google.com/?q=Awan+Mbengi+Jogja+Kaliurang" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 text-gold text-sm hover:text-gold-light transition-colors group">
                    Buka di Google Maps <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <a href="https://wa.me/6281234567890?text=Halo%20Awan%20Mbengi%2C%20saya%20ingin%20bertanya..." target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-gold/20 rounded-sm py-4 text-cream/70 hover:border-gold hover:text-gold transition-all duration-300 text-sm"
                style={{ background: "rgba(36,26,20,0.4)" }}>
                <Phone size={15} />
                WhatsApp
              </a>
              <a href="https://www.instagram.com/awanmbengijogja" target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-gold/20 rounded-sm py-4 text-cream/70 hover:border-gold hover:text-gold transition-all duration-300 text-sm"
                style={{ background: "rgba(36,26,20,0.4)" }}>
                <InstagramIcon size={15} />
                Instagram
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}>
            <div className="rounded-sm overflow-hidden border border-gold/10" style={{ height: "400px" }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.345!2d110.387!3d-7.732!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a59c09b20b4a7%3A0x4f4f6f!2sAwan%20Mbengi%20Coffee%20and%20Tea!5e0!3m2!1sid!2sid!4v1609459200000!5m2!1sid!2sid"
                width="100%" height="100%" style={{ border: 0, filter: "grayscale(70%) contrast(1.1) sepia(30%)" }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Lokasi Awan Mbengi Jogja" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
