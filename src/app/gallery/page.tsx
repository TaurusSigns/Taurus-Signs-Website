"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { Maximize2 } from "lucide-react";

const projects = [
  { id: 1, title: "Retail Shopfront", category: "Shopfront", image: "/images/shopfront.png" },
  { id: 2, title: "Delivery Fleet", category: "Vehicle", image: "/images/vehicle.png" },
  { id: 3, title: "Industrial Billboard", category: "Chromadek", image: "/images/chromadek.png" },
  { id: 4, title: "Safety Protocol Signs", category: "Safety", image: "/images/hero.png" },
  { id: 5, title: "Restaurant Branding", category: "Shopfront", image: "/images/shopfront.png" },
  { id: 6, title: "Premium Van Wrap", category: "Vehicle", image: "/images/vehicle.png" },
  { id: 7, title: "Construction Yard", category: "Safety", image: "/images/hero.png" },
  { id: 8, title: "Office ACM Panel", category: "Chromadek", image: "/images/chromadek.png" },
];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Chromadek", "Vehicle", "Shopfront", "Safety"];

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="bg-background">
      {/* Header */}
      <section className="bg-black text-white py-32 relative overflow-hidden border-b border-white/5">
        <div className="container mx-auto px-6">
          <h1 className="text-6xl md:text-9xl font-header mb-6 uppercase tracking-tighter">Project <span className="text-primary">Portfolio</span></h1>
          <p className="text-gray-400 text-xl max-w-2xl leading-relaxed font-montserrat">
            A visual record of durability and design. From state-of-the-art vehicle wraps to industrial signage installations.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 border-b border-white/5 sticky top-22 z-40 bg-black/90 backdrop-blur-md">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-2 rounded-sm text-[10px] font-bold uppercase tracking-[0.2em] transition-all ${
                  filter === cat 
                    ? "bg-accent text-accent-foreground shadow-lg shadow-accent/20" 
                    : "bg-white/5 text-gray-500 hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="group relative aspect-square rounded-sm overflow-hidden bg-[#111] border border-white/5"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
                <div className="absolute inset-0 flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-accent text-[10px] font-black uppercase tracking-[0.3em] mb-2">
                    {project.category}
                  </span>
                  <h3 className="text-white text-2xl font-header mb-4">{project.title}</h3>
                  <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 size={18} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
