"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const timeline = [
  { year: "2007", title: "Lahirnya Awan Mbengi", desc: "Awan Mbengi hadir pertama kali di Jogja dengan konsep sederhana: tempat ngopi yang hangat, merakyat, dan punya jiwa." },
  { year: "2010", title: "Tumbuh Bersama Komunitas", desc: "Menjadi tempat berkumpul para pelajar, seniman, dan warga Jogja yang rindu ketenangan malam." },
  { year: "2015", title: "Menu yang Berkembang", desc: "Memperluas pilihan menu dari kopi dan teh hingga makanan rumahan dan camilan tradisional." },
  { year: "2020", title: "Bertahan di Tengah Badai", desc: "Melewati masa pandemi dengan tetap menjaga kualitas dan kehangatan bagi para pelanggan setia." },
  { year: "2024", title: "Masih di Sini, Masih Hangat", desc: "18 tahun berdiri, Awan Mbengi tetap menjadi tempat pulang sementara bagi siapa pun yang membutuhkan." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-primary pt-28 pb-20">
      {/* Hero */}
      <div className="relative text-center mb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none">
          <div className="relative w-96 h-96">
            <Image src="/images/logo.jpg" alt="" fill className="object-contain" />
          </div>
        </div>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-gold tracking-[0.4em] uppercase text-xs mb-4">Est. 2007</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-heading text-5xl sm:text-6xl md:text-7xl text-cream mb-6">
          Tentang <span className="italic text-gold">Awan Mbengi</span>
        </motion.h1>
        <motion.blockquote initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="font-heading text-xl sm:text-2xl text-gold/70 italic max-w-2xl mx-auto">
          "It's not about coffee & tea taste, but soul."
        </motion.blockquote>
      </div>

      <div className="max-w-5xl mx-auto px-6">
        {/* Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 mb-24 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <div className="relative aspect-square rounded-sm overflow-hidden">
              <Image src="/images/gallery-4.jpg" alt="Awan Mbengi Story" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <h2 className="font-heading text-3xl sm:text-4xl text-cream mb-6">Kisah yang <span className="italic text-gold">Dimulai dari Kesederhanaan</span></h2>
            <div className="space-y-4 text-cream/60 text-sm leading-relaxed">
              <p>Awan Mbengi bukan sekadar nama. Dalam bahasa Jawa, "awan mbengi" berarti "awan malam" — gambaran dari suasana yang kami ciptakan sejak 2007: hangat, tenang, dan penuh makna.</p>
              <p>Kami percaya bahwa kopi terbaik bukan hanya soal biji atau metode brew. Tapi tentang siapa yang duduk bersamamu, apa yang kalian bicarakan, dan bagaimana malam itu terasa.</p>
              <p>Di Awan Mbengi, kami menjaga keotentikan itu. Ruangan yang tidak terlalu modern. Cahaya yang tidak terlalu terang. Dan menu yang tidak pernah melupakan cita rasa rumahan.</p>
            </div>
          </motion.div>
        </div>

        {/* Mission cards */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-24">
          {[
            { title: "Misi Kami", text: "Menyajikan ruang yang hangat, otentik, dan terjangkau bagi siapa pun yang membutuhkan tempat untuk bersantai dan bercerita." },
            { title: "Nilai Kami", text: "Kesederhanaan, kehangatan, keaslian. Kami tidak mengejar tren — kami menjaga jiwa." },
            { title: "Janji Kami", text: "Setiap kunjungan akan terasa seperti pulang ke rumah. Karena Awan Mbengi adalah rumah kedua untuk Jogja." },
          ].map((item, i) => (
            <div key={item.title} className="border border-gold/10 rounded-sm p-6" style={{ background: "rgba(15,13,12,0.5)" }}>
              <h3 className="font-heading text-gold text-lg mb-3">{item.title}</h3>
              <p className="text-cream/55 text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="mb-20">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="font-heading text-3xl text-cream text-center mb-12">
            Perjalanan <span className="italic text-gold">Kami</span>
          </motion.h2>
          <div className="relative">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gold/15" />
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex gap-6 sm:gap-0 mb-10 ${i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"}`}
              >
                <div className={`hidden sm:block sm:w-1/2 ${i % 2 === 0 ? "sm:pr-12 text-right" : "sm:pl-12"}`}>
                  <div className="border border-gold/10 rounded-sm p-5" style={{ background: "rgba(15,13,12,0.5)" }}>
                    <p className="font-heading text-gold text-2xl mb-1">{item.year}</p>
                    <h3 className="font-heading text-cream text-base mb-2">{item.title}</h3>
                    <p className="text-cream/50 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </div>
                {/* Dot */}
                <div className="absolute left-4 sm:left-1/2 w-3 h-3 bg-gold rounded-full -translate-x-1/2 mt-5 sm:mt-6 border-2 border-primary" />
                {/* Mobile layout */}
                <div className="sm:hidden ml-10 border border-gold/10 rounded-sm p-5 flex-1" style={{ background: "rgba(15,13,12,0.5)" }}>
                  <p className="font-heading text-gold text-xl mb-1">{item.year}</p>
                  <h3 className="font-heading text-cream text-sm mb-2">{item.title}</h3>
                  <p className="text-cream/50 text-xs leading-relaxed">{item.desc}</p>
                </div>
                <div className="hidden sm:block sm:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center border border-gold/10 rounded-sm p-10" style={{ background: "rgba(91,58,41,0.1)" }}>
          <p className="text-gold tracking-widest uppercase text-xs mb-4">Bergabunglah</p>
          <h3 className="font-heading text-3xl text-cream mb-4">Kunjungi Awan Mbengi Malam Ini</h3>
          <p className="text-cream/50 text-sm mb-6">Jl. Kaliurang KM 9, Sleman · Buka 07.05 – 01.00 WIB</p>
          <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold text-primary font-medium text-sm tracking-widest uppercase rounded hover:bg-gold-light transition-all duration-300">
            Hubungi via WhatsApp
          </a>
        </motion.div>
      </div>
    </div>
  );
}
