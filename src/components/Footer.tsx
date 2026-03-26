"use client";

import Link from "next/link";

import Image from "next/image";
import { Mail, Phone, MapPin, Facebook, PhoneOutgoing, Loader2 } from "lucide-react";
import { useModal } from "@/context/ModalContext";
import { useSettings } from "@/hooks/useSettings";


const Footer = () => {
  const { openQuoteModal, openContactModal } = useModal();
  const { settings, loading } = useSettings();

  if (loading || !settings) {
    return (
      <footer id="footer" className="bg-black text-secondary-foreground py-20 border-t border-white/5 flex items-center justify-center">
        <Loader2 className="animate-spin text-primary opacity-20" size={24} />
      </footer>
    );
  }

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address_physical + " Taurus Signs")}`;


  return (
    <footer id="footer" className="bg-black text-secondary-foreground pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
        {/* Bull Watermark */}
        <div className="absolute top-0 right-0 opacity-[0.02] pointer-events-none">
            <span className="text-[20rem] font-header leading-none tracking-tighter">TAURUS</span>
        </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-16 pb-16 border-b border-white/5">
          {/* Brand & Slogan */}
          <div className="max-w-xs">
            <Link href="/" className="flex items-center gap-3 group mb-6">
              <div className="relative w-32 h-16 transition-transform group-hover:scale-105">
                <Image src="/images/logo.png" alt="Taurus Signs" fill className="object-contain object-left" />
              </div>
            </Link>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest leading-relaxed">
              Vryburg&apos;s authoritative signage workshop. Engineered for durability, built for the tough.
            </p>
          </div>

          {/* Navigation */}
          <nav>
            <ul className="flex flex-wrap gap-x-10 gap-y-4 font-montserrat">
              <li><Link href="/#" className="text-[11px] font-black uppercase tracking-[0.2em] hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="/#services" className="text-[11px] font-black uppercase tracking-[0.2em] hover:text-accent transition-colors">Services</Link></li>
              <li><Link href="/gallery" className="text-[11px] font-black uppercase tracking-[0.2em] hover:text-accent transition-colors">Gallery</Link></li>
            </ul>
          </nav>

          {/* Action */}
          <div>
            <button 
              onClick={() => openContactModal()}
              className="bg-primary hover:bg-primary/90 px-10 py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] transition-all active:scale-95 shadow-xl shadow-primary/20 text-white"
            >
              Contact Us
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] text-gray-600 font-bold uppercase tracking-[0.3em] font-montserrat">
          <p>© 2026 Taurus Signs. Built for the Tough.</p>
          <div className="flex gap-8 items-center">
            {settings.facebook_url && (
              <a href={settings.facebook_url} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">Facebook</a>
            )}
            <button onClick={() => openQuoteModal()} className="hover:text-accent transition-colors">Get a Quote</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
