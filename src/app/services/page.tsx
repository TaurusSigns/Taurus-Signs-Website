"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      id: "chromadek",
      title: "Chromadek & ACM",
      description: "Our Chromadek and ACM solutions are engineered specifically for the intense South African sun and weather. High-grade UV-resistant finishes ensure your brand stays vibrant for years without peeling or fading.",
      features: ["Heat-resistant coating", "Custom CNC cutting", "Industrial grade ACM", "Vryburg site installation"],
      image: "/images/chromadek.png",
    },
    {
      id: "vehicle",
      title: "Vehicle Branding North West",
      description: "We are the regional leaders in vehicle branding across the North West. From commercial fleets to custom agricultural wraps, we use high-tack cast vinyl built for dusty roads and intense heat.",
      features: ["Fleet branding experts", "High-tack cast vinyl", "UV-laminated protection", "Mobile installation teams"],
      image: "/images/vehicle.png",
    },
    {
      id: "shopfront",
      title: "Shopfront Signage",
      description: "Make a statement in the Vryburg business district. We design and install precision-cut 3D signage and illuminated letters that define your storefront.",
      features: ["3D Fabricated letters", "Window frosting", "LED illumination", "Vryburg municipal compliance"],
      image: "/images/shopfront.png",
    },
    {
        id: "plates",
        title: "SABS Number Plates",
        description: "Vryburg&apos;s fastest SABS approved number plate service. Pressed on-site while you wait using premium reflective materials.",
        features: ["While you wait", "SABS Approved", "Legal compliance", "All South African sizes"],
        image: "/images/hero.png",
    },
    {
      id: "safety",
      title: "Safety Signs Compliance",
      description: "Ensure full legal compliance with our SABS-standard safety signage. We provide regulatory signs for mines, farms, and industrial sites across the North West.",
      features: ["Full SABS compliance", "Reflective safety grade", "Photoluminescent signs", "Durability guaranteed"],
      image: "/images/hero.png",
    },
  ];

  return (
    <div className="bg-background">
      {/* Header */}
      <section className="bg-black text-white py-32 relative overflow-hidden border-b border-white/5">
         <div className="absolute inset-0 opacity-10 pointer-events-none bull-watermark">
            <span className="text-[30rem] font-header leading-none">TAURUS</span>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <h1 className="text-6xl md:text-9xl font-header mb-6 uppercase tracking-tighter">Signage <span className="text-primary">Solutions</span></h1>
          <p className="text-gray-400 text-xl max-w-2xl leading-relaxed font-montserrat">
            Heavy-duty branding and industrial-grade signage. We manufacture in-house to ensure the highest standards in South Africa.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6 space-y-32">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-16 items-center`}
            >
              <div className="w-full md:w-1/2">
                <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-2xl group border border-white/5">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60" />
                </div>
              </div>

              <div className="w-full md:w-1/2">
                <div className="flex items-center gap-4 mb-4">
                    <div className="h-[1px] w-8 bg-accent" />
                    <h2 className="text-accent text-xs font-bold tracking-[0.3em] uppercase">Industrial Grade</h2>
                </div>
                <h3 className="text-5xl font-header mb-6">{service.title}</h3>
                <p className="text-gray-400 text-lg mb-8 leading-relaxed font-montserrat">
                  {service.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-xs font-bold text-gray-300 uppercase tracking-widest font-montserrat">
                      <CheckCircle2 className="text-primary" size={16} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href={`/quote?service=${service.id}`} className="btn-primary px-8">
                  Get Started <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process CTA */}
      <section className="py-24 bg-black relative">
        <div className="container mx-auto px-6">
          <div className="bg-white/5 p-12 md:p-20 rounded shadow-xl text-center border border-white/10 relative overflow-hidden">
             <div className="absolute inset-0 opacity-[0.05] pointer-events-none select-none flex items-center justify-center">
                <span className="text-[20rem] font-header leading-none">TAURUS</span>
            </div>
            <h2 className="text-4xl md:text-7xl font-header mb-8 relative z-10">Precision Site Visits</h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto mb-10 font-montserrat relative z-10">
                Our experts travel to your job site for measurements and material consultation. We build for your specific environment.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
              <Link href="/contact" className="btn-accent px-12">
                Book Site Visit
              </Link>
              <Link href="/quote" className="px-12 py-3 border border-white/20 text-white font-bold rounded hover:bg-white/5 transition-all uppercase tracking-widest text-sm flex items-center justify-center">
                Fast Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
