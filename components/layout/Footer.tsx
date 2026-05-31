"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Clock, Heart } from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

export function Footer() {
  return (
    <footer className="bg-overlay border-t border-gold/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gold/30">
                <Image src="/images/logo.jpg" alt="Awan Mbengi" fill className="object-cover" />
              </div>
              <div>
                <p className="font-heading text-cream font-medium">Awan Mbengi</p>
                <p className="text-gold text-xs tracking-widest uppercase">Coffee & Tea · Jogja</p>
              </div>
            </div>
            <p className="text-cream/50 text-sm leading-relaxed mb-5">
              Tempat untuk menikmati malam, cerita, dan suasana Jogja sejak 2007.
            </p>
            <blockquote className="border-l-2 border-gold/40 pl-4 italic font-heading text-gold/70 text-sm leading-relaxed">
              "It's not about coffee & tea taste, but soul."
            </blockquote>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-heading text-cream text-sm uppercase tracking-widest mb-5 text-gold">Navigasi</h4>
            <div className="flex flex-col gap-3">
              {[
                { href: "/", label: "Home" },
                { href: "/menu", label: "Menu" },
                { href: "/gallery", label: "Gallery" },
                { href: "/about", label: "Tentang Kami" },
                { href: "/reservasi", label: "Reservasi" },
                { href: "/contact", label: "Kontak" },
              ].map((link) => (
                <Link key={link.href} href={link.href} className="text-cream/50 hover:text-gold text-sm transition-colors duration-300">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-heading text-cream text-sm uppercase tracking-widest mb-5 text-gold">Informasi</h4>
            <div className="flex flex-col gap-4">
              <div className="flex gap-3">
                <Clock size={15} className="text-gold mt-0.5 shrink-0" />
                <div>
                  <p className="text-cream/70 text-sm">Jam Operasional</p>
                  <p className="text-cream/50 text-xs mt-1">Setiap Hari</p>
                  <p className="text-gold text-xs">07.05 – 01.00 WIB</p>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin size={15} className="text-gold mt-0.5 shrink-0" />
                <div>
                  <p className="text-cream/70 text-sm">Lokasi</p>
                  <p className="text-cream/50 text-xs mt-1">Jl. Kaliurang No. KM 9, Gondangan, Sardonoharjo, Kec. Ngaglik, Kab. Sleman, DIY 55581</p>
                </div>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-heading text-cream text-sm uppercase tracking-widest mb-5 text-gold">Temukan Kami</h4>
            <div className="flex flex-col gap-4">
              <a href="https://www.instagram.com/awanmbengijogja" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 text-cream/50 hover:text-gold transition-colors duration-300 group">
                <div className="w-8 h-8 rounded border border-gold/20 flex items-center justify-center group-hover:border-gold/60 transition-colors">
                  <InstagramIcon size={14} />
                </div>
                <span className="text-sm">@awanmbengijogja</span>
              </a>
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 text-cream/50 hover:text-gold transition-colors duration-300 group">
                <div className="w-8 h-8 rounded border border-gold/20 flex items-center justify-center group-hover:border-gold/60 transition-colors">
                  <Phone size={14} />
                </div>
                <span className="text-sm">WhatsApp</span>
              </a>
              <a href="https://maps.google.com/?q=Awan+Mbengi+Jogja" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 text-cream/50 hover:text-gold transition-colors duration-300 group">
                <div className="w-8 h-8 rounded border border-gold/20 flex items-center justify-center group-hover:border-gold/60 transition-colors">
                  <MapPin size={14} />
                </div>
                <span className="text-sm">Google Maps</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gold/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-cream/30 text-xs">© {new Date().getFullYear()} Awan Mbengi Jogja. Est. 2007. All rights reserved.</p>
          <p className="text-cream/30 text-xs flex items-center gap-1">
            Made with <Heart size={10} className="text-gold" /> in Jogja
          </p>
        </div>
      </div>
    </footer>
  );
}
