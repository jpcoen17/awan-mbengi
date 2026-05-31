"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone, ExternalLink } from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-primary pt-28 pb-20">
      <div className="text-center mb-16 px-6">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-gold tracking-[0.4em] uppercase text-xs mb-4">Temukan Kami</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-heading text-5xl sm:text-6xl text-cream mb-3">
          Kontak & <span className="italic text-gold">Lokasi</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-cream/50 text-sm max-w-md mx-auto">
          Kami selalu terbuka untuk disambangi. Datanglah kapan pun kamu butuh ketenangan.
        </motion.p>
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="space-y-5">
            <div className="border border-gold/10 rounded-sm p-7" style={{ background: "rgba(15,13,12,0.5)" }}>
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full border border-gold/20 flex items-center justify-center shrink-0">
                  <Clock size={18} className="text-gold" />
                </div>
                <div>
                  <h3 className="font-heading text-cream text-xl mb-2">Jam Buka</h3>
                  <p className="text-cream/50 text-sm">Setiap Hari — Senin s/d Minggu</p>
                  <p className="font-heading text-gold text-2xl mt-2">07.05 – 01.00 WIB</p>
                  <p className="text-cream/30 text-xs mt-2 italic">"We Begin Brewing at 07:05 AM"</p>
                </div>
              </div>
            </div>

            <div className="border border-gold/10 rounded-sm p-7" style={{ background: "rgba(15,13,12,0.5)" }}>
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full border border-gold/20 flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-gold" />
                </div>
                <div>
                  <h3 className="font-heading text-cream text-xl mb-2">Alamat</h3>
                  <p className="text-cream/60 text-sm leading-relaxed">
                    Jl. Kaliurang No. KM 9, Gondangan,<br />
                    Sardonoharjo, Kec. Ngaglik,<br />
                    Kabupaten Sleman,<br />
                    Daerah Istimewa Yogyakarta 55581
                  </p>
                  <a href="https://maps.google.com/?q=Awan+Mbengi+Jogja" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 text-gold text-sm hover:text-gold-light transition-colors">
                    Buka di Google Maps <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </div>

            <div className="border border-gold/10 rounded-sm p-7" style={{ background: "rgba(15,13,12,0.5)" }}>
              <h3 className="font-heading text-cream text-xl mb-4">Media Sosial</h3>
              <div className="flex flex-col gap-4">
                <a href="https://www.instagram.com/awanmbengijogja" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 text-cream/60 hover:text-gold transition-colors duration-300 group">
                  <div className="w-9 h-9 rounded border border-gold/20 flex items-center justify-center group-hover:border-gold/50 transition-colors">
                    <InstagramIcon size={15} />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Instagram</p>
                    <p className="text-xs text-cream/30">@awanmbengijogja · 18.3k pengikut</p>
                  </div>
                </a>
                <a href="https://wa.me/6281234567890?text=Halo%20Awan%20Mbengi%2C%20saya%20ingin%20bertanya..." target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 text-cream/60 hover:text-gold transition-colors duration-300 group">
                  <div className="w-9 h-9 rounded border border-gold/20 flex items-center justify-center group-hover:border-gold/50 transition-colors">
                    <Phone size={15} />
                  </div>
                  <div>
                    <p className="text-sm font-medium">WhatsApp</p>
                    <p className="text-xs text-cream/30">Chat langsung dengan kami</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-4 text-sm rounded-sm font-medium transition-all duration-300"
                style={{ background: "#25D366", color: "white" }}>
                <Phone size={15} />
                WhatsApp
              </a>
              <a href="https://www.instagram.com/awanmbengijogja" target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-4 text-sm rounded-sm border border-gold/30 text-gold hover:bg-gold hover:text-primary transition-all duration-300">
                <InstagramIcon size={15} />
                Instagram
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <div className="rounded-sm overflow-hidden border border-gold/10 h-full min-h-[450px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.345!2d110.387!3d-7.732!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a59c09b20b4a7%3A0x4f4f6f!2sAwan%20Mbengi%20Coffee%20and%20Tea!5e0!3m2!1sid!2sid!4v1609459200000!5m2!1sid!2sid"
                width="100%" height="100%" style={{ border: 0, minHeight: "450px", filter: "grayscale(60%) contrast(1.1) sepia(25%)" }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Lokasi Awan Mbengi" />
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mt-20 py-14 border-t border-gold/10">
          <p className="font-heading text-2xl sm:text-3xl text-gold/70 italic">"It's not about coffee & tea taste, but soul."</p>
          <p className="text-cream/30 text-xs mt-3 tracking-widest uppercase">— Awan Mbengi Jogja, Est. 2007</p>
        </motion.div>
      </div>
    </div>
  );
}
