"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useModal } from "@/context/ModalContext";
import { getIcon } from "@/lib/icons";
import { Service } from "@/lib/supabase";


export default function Home() {
  const { openQuoteModal } = useModal();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  
  // Parallax for the Bull mascot
  const bullY = useTransform(scrollY, [0, 500], [0, -100]);
  const bullScale = useTransform(scrollY, [0, 500], [1, 1.2]);
  const bullOpacity = useTransform(scrollY, [0, 800], [1, 0.4]);

  // Mouse tilt for the bull
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltX = useSpring(useTransform(mouseY, [-500, 500], [5, -5]), { stiffness: 100, damping: 20 });
  const tiltY = useSpring(useTransform(mouseX, [-500, 500], [-5, 5]), { stiffness: 100, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = clientX - window.innerWidth / 2;
      const y = clientY - window.innerHeight / 2;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const [featuredServices, setFeaturedServices] = useState<Service[]>([]);

  useEffect(() => {
    fetch('/api/services')
      .then(res => res.json())
      .then(data => setFeaturedServices(data))
      .catch(err => console.error("Error fetching services:", err));
  }, []);


  const impactText = {
    hidden: { scale: 1.2, opacity: 0, filter: "blur(10px)" },
    visible: { 
      scale: 1, 
      opacity: 1, 
      filter: "blur(0px)",
      transition: { 
        type: "spring" as const, 
        stiffness: 200, 
        damping: 15,
        mass: 1.2
      }
    }
  };

  return (
    <div className="flex flex-col relative overflow-x-hidden" ref={containerRef}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-black pt-32 pb-20 overflow-hidden lg:overflow-visible shadow-2xl border-b border-white/5">
        <div className="container mx-auto px-6 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl text-white"
            >
              <div className="relative w-64 h-64 md:w-96 md:h-96 mb-2 -ml-6">
                  <Image src="/images/logo.png" alt="Taurus Signs Official Logo" fill className="object-contain" priority />
              </div>
              
              <div className="relative w-full max-w-xl h-40 md:h-56 mb-8 -ml-6">
                  <Image src="/slogan.svg" alt="For all your signage and graphic needs" fill className="object-contain filter invert brightness-200" priority />
              </div>

              <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed font-montserrat border-l-4 border-accent pl-6 max-w-2xl">
                Engineering high-impact visibility. We specialize in rugged <span className="text-white font-bold">Chromadek</span>, premium <span className="text-white font-bold">ACM</span>, <span className="text-white font-bold">Vehicle Branding</span>, <span className="text-white font-bold">3D Fabrication</span>, <span className="text-white font-bold">Lightboxes</span> and more.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 mt-8">
                <button 
                  onClick={() => openQuoteModal()}
                  className="btn-primary px-12 py-6 text-xl group overflow-hidden relative"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    Get a quote <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </button>

                <Link href="/gallery" className="px-12 py-6 text-xl border border-white/20 hover:border-accent hover:text-accent transition-all font-bold uppercase tracking-widest flex items-center justify-center group">
                  View Gallery
                </Link>
              </div>
            </motion.div>

            <motion.div
              style={{ y: bullY, scale: bullScale, opacity: bullOpacity, rotateX: tiltX, rotateY: tiltY, perspective: 1000 }}
              className="hidden lg:block relative h-[700px] pointer-events-none"
            >
              <div className="absolute inset-0 bg-primary/25 blur-[180px] rounded-full animate-pulse z-0" />
              <div className="relative w-full h-full transform transition-transform duration-700 z-10">
                <Image src="/bull.svg" alt="Taurus Charging Bull" fill className="object-contain filter invert brightness-200 drop-shadow-[0_0_100px_rgba(178,34,34,0.7)]" priority />
              </div>
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-10" />
      </section>

      {/* About Section */}
      <section className="py-32 bg-black relative shadow-2xl border-b border-white/5">
          <div className="container mx-auto px-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                  <div className="relative">
                      <div className="absolute -top-10 -left-10 w-32 h-32 border-l-2 border-t-2 border-primary/30" />
                      <div className="absolute -bottom-10 -right-10 w-32 h-32 border-r-2 border-b-2 border-accent/30" />
                      <Image src="/images/taurus_shop.jpg" alt="Taurus Signs Workshop Vryburg" width={600} height={400} className="rounded-sm grayscale brightness-75 border border-white/10" />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary px-8 py-6 shadow-2xl skew-x-12 border-r-4 border-accent">
                          <span className="text-2xl font-header text-white block -skew-x-12 leading-tight">Years of</span>
                          <span className="text-3xl font-header text-white block -skew-x-12 uppercase tracking-tighter">Excellence</span>
                      </div>
                  </div>
                  <div>
                      <motion.h2 variants={impactText} initial="hidden" whileInView="visible" viewport={{ once: false }} className="text-accent text-xs font-bold tracking-[0.4em] uppercase mb-6">Built in Vryburg</motion.h2>
                      <motion.h3 variants={impactText} initial="hidden" whileInView="visible" viewport={{ once: false }} className="text-5xl font-header mb-8 leading-tight">Centuries of <br /><span className="text-primary">Signage Mastery</span></motion.h3>
                      <p className="text-gray-400 text-lg mb-8 font-montserrat leading-relaxed">Established at <span className="text-white font-bold">Vryburg</span>, Taurus Signs has defined the visual landscape of the North West. We combine old-school craftsmanship with modern technology.</p>
                      <p className="text-gray-500 mb-10 font-montserrat italic">&quot;Our signs don&apos;t just mark a location; they represent a commitment to durability in the harsh South African sun.&quot;</p>
                  </div>
              </div>
          </div>
      </section>

      {/* Featured Services Section */}
      <section id="services" className="py-32 bg-secondary relative overflow-hidden border-b border-white/5">
          <div className="container mx-auto px-6 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 border-l-4 border-primary pl-8">
              <div className="max-w-2xl">
                  <motion.h2 variants={impactText} initial="hidden" whileInView="visible" viewport={{ once: false }} className="text-accent text-sm font-bold tracking-[0.2em] mb-4 uppercase">Industrial Precision</motion.h2>
                  <motion.h3 variants={impactText} initial="hidden" whileInView="visible" viewport={{ once: false }} className="text-4xl md:text-6xl font-header mb-6">High-Impact Branding</motion.h3>
                  <p className="text-gray-500 text-lg">Specializing in <span className="text-white font-bold">signage</span> and compliant safety systems. We engineer visibility for long-term <span className="text-white font-bold">durability</span>.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredServices.map((service, index) => (
                <ServiceCard key={service.title} service={service} index={index} />
              ))}
            </div>

            <div className="mt-20 flex flex-col sm:flex-row justify-center gap-6">
              <button 
                onClick={() => openQuoteModal()}
                className="btn-primary px-12 py-5 text-lg group overflow-hidden relative text-center"
              >
                <span className="relative z-10 flex items-center justify-center">Get a Quote Now <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" /></span>
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>

              <Link href="/gallery" className="px-12 py-5 text-lg border border-white/20 hover:border-accent hover:text-accent transition-all font-bold uppercase tracking-widest flex items-center justify-center text-center group">View Our Work</Link>
            </div>
          </div>
      </section>
    </div>
  );
}

function ServiceCard({ service, index }: { service: Service, index: number }) {
  const { openQuoteModal } = useModal();
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-10% 0px" });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onClick={() => openQuoteModal(service.title)}
      className="p-10 border border-white/5 rounded transition-all group relative overflow-hidden flex flex-col min-h-[320px] justify-between z-10 cursor-pointer hover:border-accent/50"
    >
      <div className="absolute inset-0 z-0">
          <Image src={service.image_url} alt={service.title} fill className="w-full h-full object-cover opacity-50 grayscale-[0.3] group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-out group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent group-hover:from-black/80 transition-all duration-500"></div>
      </div>

      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20">
          <div className="absolute inset-0 border-2 border-accent shadow-[0_0_30px_rgba(0,255,255,0.6)] animate-pulse" />
          <motion.div className="absolute top-0 left-0 w-20 h-0.5 bg-white shadow-[0_0_15px_#fff,0_0_30px_#00ffff]" animate={{ left: ["0%", "80%", "0%"], opacity: [1, 0.5, 1] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} />
          <motion.div className="absolute bottom-0 right-0 w-20 h-0.5 bg-white shadow-[0_0_15px_#fff,0_0_30px_#00ffff]" animate={{ right: ["0%", "80%", "0%"], opacity: [1, 0.5, 1] }} transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 1 }} />
          <div className="absolute inset-0 bg-accent/10 mix-blend-overlay animate-pulse" />
      </div>

      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity z-10">
          <span className="text-6xl font-header">0{index + 1}</span>
      </div>
      <div className="w-14 h-14 bg-primary/20 text-primary rounded-sm flex items-center justify-center mb-8 border border-primary/20 group-hover:bg-primary group-hover:text-white transition-all relative z-10 backdrop-blur-sm">
        {service.custom_icon_url ? (
            <Image 
                src={service.custom_icon_url} 
                width={24} 
                height={24} 
                className="object-contain invert" 
                alt="" 
                unoptimized
            />
        ) : (
            React.createElement(getIcon(service.icon_name), { className: "w-6 h-6 relative z-10" })
        )}
      </div>
      <div className="relative z-10">
          <h4 className="text-xl md:text-2xl font-header mb-4 group-hover:text-accent transition-colors drop-shadow-lg">{service.title}</h4>
          <p className="text-gray-400 group-hover:text-white leading-relaxed text-sm transition-colors drop-shadow-lg font-medium">{service.description}</p>
      </div>
    </motion.div>
  );
}
