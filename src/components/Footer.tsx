import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black text-secondary-foreground pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
        {/* Bull Watermark */}
        <div className="absolute top-0 right-0 opacity-[0.02] pointer-events-none">
            <span className="text-[20rem] font-header leading-none">TAURUS</span>
        </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-8 group">
              <div className="relative w-24 h-24 transition-transform group-hover:scale-105">
                <Image 
                  src="/images/logo.png" 
                  alt="Taurus Signs Official Logo" 
                  fill 
                  className="object-contain"
                />
              </div>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 font-montserrat">
              Vryburg&apos;s authoritative signage workshop. Engineered for durability, designed for impact. 
            </p>
            <div className="p-4 border border-accent/20 bg-accent/5 rounded">
                <p className="text-[10px] font-black uppercase tracking-widest text-accent mb-2">Priority Service</p>
                <p className="text-xs font-bold text-gray-300">Number Plates While You Wait!</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-header mb-8 text-lg uppercase tracking-widest border-b border-primary w-fit pb-1">Navigation</h3>
            <ul className="space-y-4 font-montserrat">
              <li><Link href="/" className="text-sm hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="/services" className="text-sm hover:text-accent transition-colors">Services</Link></li>
              <li><Link href="/gallery" className="text-sm hover:text-accent transition-colors">Gallery</Link></li>
              <li><Link href="/quote" className="text-sm hover:text-accent transition-colors">Get a Quote</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-header mb-8 text-lg uppercase tracking-widest border-b border-primary w-fit pb-1">Expertise</h3>
            <ul className="space-y-4 font-montserrat">
              <li><Link href="/services" className="text-sm hover:text-accent transition-colors">Chromadek & ACM</Link></li>
              <li><Link href="/services" className="text-sm hover:text-accent transition-colors">Vehicle Branding</Link></li>
              <li><Link href="/services" className="text-sm hover:text-accent transition-colors">Shopfronts</Link></li>
              <li><Link href="/services" className="text-sm hover:text-accent transition-colors">Safety Signs</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-header mb-8 text-lg uppercase tracking-widest border-b border-primary w-fit pb-1">Contact</h3>
            <ul className="space-y-6 font-montserrat">
              <li className="flex items-center gap-4 text-sm group">
                <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center group-hover:bg-accent transition-colors">
                    <Phone size={14} className="group-hover:text-black" />
                </div>
                <span>+27 71 205 1096</span>
              </li>
              <li className="flex items-center gap-4 text-sm group">
                <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center group-hover:bg-accent transition-colors">
                    <Mail size={14} className="group-hover:text-black" />
                </div>
                <span>info@taurussigns.co.za</span>
              </li>
              <li className="flex items-start gap-4 text-sm group">
                <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center group-hover:bg-accent transition-colors mt-1">
                    <MapPin size={14} className="group-hover:text-black" />
                </div>
                <span>3a Industria St, <br /> Vryburg, North West</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-gray-600 font-bold uppercase tracking-[0.2em] font-montserrat">
          <p>© {new Date().getFullYear()} Taurus Signs. Built for the Tough.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-accent transition-colors">Facebook</Link>
            <Link href="#" className="hover:text-accent transition-colors">Instagram</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
