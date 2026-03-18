"use client";

import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <section className="bg-black text-white py-32 relative overflow-hidden border-b border-white/5">
         <div className="absolute inset-0 opacity-10 pointer-events-none bull-watermark">
            <span className="text-[30rem] font-header leading-none">TAURUS</span>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <h1 className="text-6xl md:text-9xl font-header mb-6 uppercase tracking-tighter">Get In <span className="text-primary">Touch</span></h1>
          <p className="text-gray-400 text-xl max-w-2xl leading-relaxed font-montserrat">
            Visit our workshop in Vryburg for express number plates or heavy-duty signage consultation.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <div className="flex items-center gap-4 mb-12">
                    <div className="h-[2px] w-12 bg-accent" />
                    <h2 className="text-accent text-xs font-bold tracking-[0.3em] uppercase">Workshop Info</h2>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                  <div className="flex items-start gap-6 group">
                    <div className="w-16 h-16 bg-white/5 text-primary rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all border border-white/10">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-accent mb-2">Primary Line</p>
                      <p className="text-xl font-bold font-montserrat">+27 71 205 1096</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6 group">
                    <div className="w-16 h-16 bg-white/5 text-primary rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all border border-white/10">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-accent mb-2">Official Email</p>
                      <p className="text-xl font-bold font-montserrat">info@taurussigns.co.za</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6 group">
                    <div className="w-16 h-16 bg-white/5 text-primary rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all border border-white/10">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-accent mb-2">Location</p>
                      <p className="text-xl font-bold font-montserrat">3a Industria St, <br /> Vryburg, North West</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6 group">
                    <div className="w-16 h-16 bg-white/5 text-primary rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all border border-white/10">
                      <Clock size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-accent mb-2">Operating Hours</p>
                      <p className="text-xl font-bold font-montserrat">Mon - Fri: 08:00 - 17:00</p>
                      <p className="text-gray-500 font-bold mt-1">Sat: 08:00 - 12:00</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-10 bg-accent text-accent-foreground rounded shadow-2xl shadow-accent/10">
                <h3 className="text-3xl font-header mb-4 uppercase">Direct WhatsApp</h3>
                <p className="font-montserrat font-bold mb-8 leading-relaxed">Need express service or number plates NOW? Message us directly for an immediate response.</p>
                <a 
                  href="https://wa.me/27712051096"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-10 py-5 bg-black text-white font-bold rounded transition-all hover:scale-105 uppercase tracking-widest text-sm"
                >
                  Message Workshop
                </a>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="h-[700px] bg-black rounded overflow-hidden border border-white/5 relative group p-1 shadow-2xl">
                <div className="absolute inset-0 bg-white shadow-xl flex items-center justify-center flex-col p-12 text-center bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Vryburg,North+West,South+Africa&zoom=14&size=800x800&key=YOUR_KEY_HERE')] bg-cover grayscale hover:grayscale-0 transition-all duration-1000">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] group-hover:backdrop-blur-none transition-all duration-700" />
                    <div className="relative z-10">
                        <div className="w-24 h-24 bg-primary shadow-2xl rounded flex items-center justify-center mb-8 mx-auto -rotate-12 group-hover:rotate-0 transition-transform">
                            <MapPin size={40} className="text-white" />
                        </div>
                        <h3 className="text-4xl font-header mb-4 text-white uppercase tracking-wider">Vryburg Workshop</h3>
                        <p className="text-gray-400 mb-10 max-w-sm font-montserrat font-bold mx-auto leading-relaxed">Industrial Heart of Vryburg, North West.</p>
                        <a 
                            href="https://www.google.com/maps/search/Vryburg+North+West+South+Africa" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="btn-primary px-12 py-5"
                        >
                            Open Navigation
                        </a>
                    </div>
                </div>
                {/* Industrial grid effect overlay */}
                <div className="absolute inset-0 z-20 pointer-events-none opacity-20 border-[20px] border-black" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
