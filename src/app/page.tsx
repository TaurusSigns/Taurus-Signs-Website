"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Ruler, Shield, Truck } from "lucide-react";

export default function Home() {
  const featuredServices = [
    {
      title: "Chromadek & ACM",
      description: "Durable metal and composite signage for long-lasting brand visibility.",
      icon: <Shield className="w-6 h-6" />,
    },
    {
      title: "Vehicle Branding",
      description: "Transform your fleet into mobile billboards that capture attention everywhere.",
      icon: <Truck className="w-6 h-6" />,
    },
    {
      title: "Shopfronts",
      description: "Premium storefront signage that drives foot traffic and defines your space.",
      icon: <CheckCircle2 className="w-6 h-6" />,
    },
    {
      title: "Safety Signs",
      description: "Compliance-ready regulatory and informational signage for any environment.",
      icon: <Ruler className="w-6 h-6" />,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero.png"
            alt="Signage Vryburg - Taurus Signs"
            fill
            className="object-cover brightness-[0.2] contrast-125"
            priority
          />
          {/* Industrial Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="flex flex-col gap-6 mb-8">
                <div className="relative w-32 h-32 md:w-48 md:h-48 opacity-90">
                    <Image 
                        src="/images/logo.png" 
                        alt="Taurus Signs Official Logo" 
                        fill 
                        className="object-contain"
                        priority
                    />
                </div>
            </div>
            <h1 className="text-6xl md:text-9xl font-header text-white mb-6 leading-none uppercase">
              Signage <br />
              <span className="text-primary">Vryburg</span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-2xl font-montserrat">
              Engineering high-impact visibility for the North West. We specialize in rugged Chromadek, premium ACM, and <span className="text-accent font-bold">Number Plates While You Wait</span>.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link href="/quote" className="btn-primary px-10 py-5 text-lg">
                Get an Industrial Quote <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="/services" className="px-10 py-5 border-2 border-white/10 text-white font-bold rounded hover:bg-white/5 transition-all uppercase tracking-widest text-sm flex items-center justify-center">
                Our Expertise
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bull Watermark */}
        <div className="absolute -bottom-20 -right-20 opacity-[0.03] rotate-12 pointer-events-none select-none">
            <span className="text-[40rem] font-header leading-none">TAURUS</span>
        </div>
      </section>

      {/* About Section - NEW */}
      <section className="py-24 bg-black relative">
        <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                <div className="relative">
                    <div className="absolute -top-10 -left-10 w-32 h-32 border-l-2 border-t-2 border-primary/30" />
                    <div className="absolute -bottom-10 -right-10 w-32 h-32 border-r-2 border-b-2 border-accent/30" />
                    <Image 
                        src="/images/shopfront.png" 
                        alt="Taurus Signs Workshop Vryburg" 
                        width={600} 
                        height={400} 
                        className="rounded-sm grayscale brightness-75 border border-white/10"
                    />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary p-8 shadow-2xl skew-x-12">
                        <span className="text-5xl font-header text-white block -skew-x-12">25+</span>
                        <span className="text-[10px] font-black text-white uppercase tracking-widest block -skew-x-12">Years Excellence</span>
                    </div>
                </div>
                <div>
                    <h2 className="text-accent text-xs font-bold tracking-[0.4em] uppercase mb-6">Built in Vryburg</h2>
                    <h3 className="text-5xl font-header mb-8 leading-tight">Quarter Century of <br /><span className="text-primary">Signage Mastery</span></h3>
                    <p className="text-gray-400 text-lg mb-8 font-montserrat leading-relaxed">
                        Established at <span className="text-white font-bold">3a Industria St, Vryburg</span>, Taurus Signs has defined the visual landscape of the North West for over 25 years. We combine old-school craftsmanship with modern technology.
                    </p>
                    <p className="text-gray-500 mb-10 font-montserrat italic">
                        &quot;Our signs don&apos;t just mark a location; they represent a commitment to durability in the harsh South African sun.&quot;
                    </p>
                    <div className="flex items-center gap-6">
                        <div className="flex flex-col">
                            <span className="text-3xl font-header text-white">VRYBURG</span>
                            <span className="text-[10px] font-black text-primary uppercase tracking-widest">Base of Operations</span>
                        </div>
                        <div className="h-12 w-[1px] bg-white/10" />
                        <div className="flex flex-col">
                            <span className="text-3xl font-header text-white">NORTH WEST</span>
                            <span className="text-[10px] font-black text-accent uppercase tracking-widest">Regional Leader</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="py-24 bg-secondary relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 border-l-4 border-primary pl-8">
            <div className="max-w-2xl">
                <h2 className="text-accent text-sm font-bold tracking-[0.2em] mb-4 uppercase">Industrial Precision</h2>
                <h3 className="text-4xl md:text-6xl font-header mb-6">High-Impact Branding</h3>
                <p className="text-gray-500 text-lg">Specializing in <span className="text-white font-bold">Vehicle branding North West</span> and compliant safety systems. We engineer visibility for long-term ROI.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-10 bg-black/40 border border-white/5 rounded hover:border-primary/50 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                    <span className="text-6xl font-header">0{index + 1}</span>
                </div>
                <div className="w-14 h-14 bg-primary/20 text-primary rounded-sm flex items-center justify-center mb-8 border border-primary/20 group-hover:bg-primary group-hover:text-white transition-all">
                  {service.icon}
                </div>
                <h4 className="text-2xl font-header mb-4 group-hover:text-accent transition-colors">{service.title}</h4>
                <p className="text-gray-500 leading-relaxed text-sm group-hover:text-gray-300 transition-colors">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Number Plate Focus Section */}
      <section className="py-24 bg-black border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        <div className="container mx-auto px-6 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-16">
                <div className="w-full lg:w-1/2">
                    <div className="p-2 border-2 border-accent rounded-xl inline-block mb-8">
                        <span className="text-accent text-xs font-black uppercase tracking-[0.3em] px-4 py-1 block bg-accent/10">Express Service</span>
                    </div>
                    <h2 className="text-5xl md:text-7xl font-header mb-8 leading-tight">
                        Custom <span className="text-accent">Number Plates</span> <br />
                        While You Wait
                    </h2>
                    <p className="text-xl text-gray-400 mb-10 leading-relaxed">
                        SABS approved and pressed on-site using premium reflective materials. Standard, slimline, and custom sizes available immediately.
                    </p>
                    <div className="grid grid-cols-2 gap-8 mb-12">
                        <div className="flex items-center gap-4">
                            <CheckCircle2 className="text-accent" />
                            <span className="font-bold text-sm uppercase">SABS Approved</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <CheckCircle2 className="text-accent" />
                            <span className="font-bold text-sm uppercase">Pressed in 5 Mins</span>
                        </div>
                    </div>
                    <Link href="/contact" className="btn-accent px-12 py-5 text-lg">
                        Get Your Plates Now
                    </Link>
                </div>
                <div className="w-full lg:w-1/2">
                    <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-accent/5">
                        <Image 
                            src="/images/shopfront.png" 
                            alt="Number Plate Pressing" 
                            fill 
                            className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                        <div className="absolute bottom-8 left-8">
                            <span className="text-white font-header text-3xl">Taurus Express</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}
