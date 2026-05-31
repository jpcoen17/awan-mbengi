"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Calendar, Users, Clock, User, Phone, MessageSquare, ChevronDown } from "lucide-react";

type FormData = {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  area: string;
  notes: string;
};

const timeSlots = [
  "07.00 – 09.00",
  "09.00 – 11.00",
  "11.00 – 13.00",
  "13.00 – 15.00",
  "15.00 – 17.00",
  "17.00 – 19.00",
  "19.00 – 21.00",
  "21.00 – 23.00",
  "23.00 – 01.00",
];

const areas = [
  "Indoor (Dalam Ruangan)",
  "Outdoor (Teras / Halaman)",
  "Lesehan",
  "Bebas / Terserah",
];

export default function ReservasiPage() {
  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    area: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    const { name, phone, date, time, guests, area, notes } = form;

    if (!name || !phone || !date || !time || !guests) {
      alert("Mohon lengkapi data wajib: Nama, No. WhatsApp, Tanggal, Waktu, dan Jumlah Tamu.");
      return;
    }

    // Format tanggal
    const dateObj = new Date(date);
    const dateFormatted = dateObj.toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    // Build WhatsApp message
    const msg = [
      `🌙 *RESERVASI AWAN MBENGI JOGJA*`,
      ``,
      `Halo! Saya ingin melakukan reservasi di Awan Mbengi Jogja.`,
      ``,
      `📋 *Detail Reservasi:*`,
      `👤 Nama       : ${name}`,
      `📱 No. WA     : ${phone}`,
      `📅 Tanggal    : ${dateFormatted}`,
      `🕐 Waktu      : ${time} WIB`,
      `👥 Tamu       : ${guests} orang`,
      `🪑 Area       : ${area || "Bebas"}`,
      ``,
      notes ? `📝 *Catatan:*\n${notes}` : "",
      ``,
      `Mohon konfirmasi ketersediaan tempat. Terima kasih! 🙏`,
    ].filter(Boolean).join("\n");

    const encoded = encodeURIComponent(msg);
    const waUrl = `https://wa.me/6281234567890?text=${encoded}`;

    window.open(waUrl, "_blank");
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ name: "", phone: "", date: "", time: "", guests: "", area: "", notes: "" });
    setSubmitted(false);
  };

  // Min date = today
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-primary pt-28 pb-20">
      {/* Hero */}
      <div className="relative text-center mb-16 px-6 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none">
          <div className="relative w-80 h-80">
            <Image src="/images/logo.jpg" alt="" fill className="object-contain" />
          </div>
        </div>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-gold tracking-[0.4em] uppercase text-xs mb-4">Awan Mbengi Jogja</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-heading text-5xl sm:text-6xl text-cream mb-4">
          Buat <span className="italic text-gold">Reservasi</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-cream/50 text-sm max-w-md mx-auto">
          Pastikan tempatmu sudah siap sebelum malam yang panjang dimulai. Reservasi dikirim langsung via WhatsApp.
        </motion.p>
      </div>

      <div className="max-w-2xl mx-auto px-6">
        {!submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="border border-gold/15 rounded-sm p-8 sm:p-10"
            style={{ background: "rgba(15,13,12,0.6)" }}
          >
            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gold/10">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-gold/30">
                <Image src="/images/logo.jpg" alt="Awan Mbengi" width={40} height={40} className="object-cover" />
              </div>
              <div>
                <p className="font-heading text-cream text-sm">Awan Mbengi Jogja</p>
                <p className="text-cream/40 text-xs">Formulir Reservasi · Data terkirim via WhatsApp</p>
              </div>
            </div>

            <div className="space-y-5">
              {/* Name */}
              <div>
                <label className="flex items-center gap-2 text-cream/70 text-xs uppercase tracking-widest mb-2">
                  <User size={12} className="text-gold" /> Nama Lengkap <span className="text-gold">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Contoh: Budi Santoso"
                  className="input-warm"
                  required
                />
              </div>

              {/* Phone */}
              <div>
                <label className="flex items-center gap-2 text-cream/70 text-xs uppercase tracking-widest mb-2">
                  <Phone size={12} className="text-gold" /> Nomor WhatsApp <span className="text-gold">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Contoh: 08123456789"
                  className="input-warm"
                  required
                />
              </div>

              {/* Date + Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-2 text-cream/70 text-xs uppercase tracking-widest mb-2">
                    <Calendar size={12} className="text-gold" /> Tanggal Kunjungan <span className="text-gold">*</span>
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    min={today}
                    className="input-warm"
                    style={{ colorScheme: "dark" }}
                    required
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-cream/70 text-xs uppercase tracking-widest mb-2">
                    <Clock size={12} className="text-gold" /> Estimasi Waktu <span className="text-gold">*</span>
                  </label>
                  <div className="relative">
                    <select
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      className="input-warm appearance-none pr-10"
                      required
                    >
                      <option value="" disabled>Pilih waktu...</option>
                      {timeSlots.map((t) => (
                        <option key={t} value={t} style={{ background: "#241A14" }}>{t}</option>
                      ))}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gold/50 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Guests + Area */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-2 text-cream/70 text-xs uppercase tracking-widest mb-2">
                    <Users size={12} className="text-gold" /> Jumlah Tamu <span className="text-gold">*</span>
                  </label>
                  <input
                    type="number"
                    name="guests"
                    value={form.guests}
                    onChange={handleChange}
                    min="1"
                    max="50"
                    placeholder="Berapa orang?"
                    className="input-warm"
                    required
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-cream/70 text-xs uppercase tracking-widest mb-2">
                    <MessageSquare size={12} className="text-gold" /> Pilihan Area
                  </label>
                  <div className="relative">
                    <select
                      name="area"
                      value={form.area}
                      onChange={handleChange}
                      className="input-warm appearance-none pr-10"
                    >
                      <option value="" style={{ background: "#241A14" }}>Bebas / Terserah</option>
                      {areas.map((a) => (
                        <option key={a} value={a} style={{ background: "#241A14" }}>{a}</option>
                      ))}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gold/50 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="flex items-center gap-2 text-cream/70 text-xs uppercase tracking-widest mb-2">
                  <MessageSquare size={12} className="text-gold" /> Catatan Tambahan
                </label>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Acara khusus, alergi makanan, kebutuhan tertentu, atau pesan lainnya..."
                  rows={3}
                  className="input-warm resize-none"
                />
              </div>

              {/* Info box */}
              <div className="rounded-sm p-4 border border-gold/10" style={{ background: "rgba(200,164,106,0.05)" }}>
                <p className="text-cream/50 text-xs leading-relaxed">
                  📱 Setelah klik tombol di bawah, pesan reservasi akan otomatis terbuka di WhatsApp. Pastikan WhatsApp terinstall di perangkat kamu.
                  Kami akan mengkonfirmasi ketersediaan dalam waktu singkat.
                </p>
              </div>

              {/* Submit */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSubmit}
                className="w-full py-4 bg-gold text-primary font-medium text-sm tracking-widest uppercase rounded transition-all duration-300 hover:bg-gold-light flex items-center justify-center gap-3 mt-2"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Kirim Reservasi via WhatsApp
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center border border-gold/15 rounded-sm p-12"
            style={{ background: "rgba(15,13,12,0.6)" }}
          >
            <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-6">
              <svg viewBox="0 0 24 24" fill="#C8A46A" width="28" height="28">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="#C8A46A" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h2 className="font-heading text-3xl text-cream mb-3">Reservasi Terkirim!</h2>
            <p className="text-cream/60 text-sm mb-2">
              Pesan reservasi atas nama <span className="text-gold font-medium">{form.name}</span> sudah dikirim ke WhatsApp Awan Mbengi.
            </p>
            <p className="text-cream/40 text-xs mb-8">Kami akan segera mengkonfirmasi ketersediaan tempat. Sampai jumpa malam ini! 🌙</p>
            <button
              onClick={handleReset}
              className="px-8 py-3 border border-gold/30 text-gold text-sm rounded hover:bg-gold hover:text-primary transition-all duration-300"
            >
              Buat Reservasi Baru
            </button>
          </motion.div>
        )}

        {/* Info cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8"
        >
          {[
            { icon: "🕐", title: "Jam Buka", desc: "07.05 – 01.00 WIB setiap hari" },
            { icon: "📍", title: "Lokasi", desc: "Jl. Kaliurang KM 9, Sleman, DIY" },
            { icon: "⭐", title: "Rating", desc: "4.5 dari 1.455 ulasan Google" },
          ].map((item) => (
            <div key={item.title} className="border border-gold/10 rounded-sm p-4 text-center" style={{ background: "rgba(36,26,20,0.4)" }}>
              <p className="text-2xl mb-2">{item.icon}</p>
              <p className="font-heading text-cream text-sm">{item.title}</p>
              <p className="text-cream/40 text-xs mt-1">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
