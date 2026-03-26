"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Maximize2, X, Loader2 } from "lucide-react";

interface GalleryImage {
  id: string;
  title: string;
  url: string;
  created_at: string;
}

export default function GalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch('/api/gallery');
        const data = await res.json();
        if (Array.isArray(data)) {
          setImages(data);
        }
      } catch (err) {
        console.error('Failed to fetch gallery images', err);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <section className="bg-black text-white py-32 relative overflow-hidden border-b border-white/5">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-9xl font-header mb-6 uppercase tracking-tighter">Project <span className="text-primary">Portfolio</span></h1>
            <p className="text-gray-400 text-xl max-w-2xl leading-relaxed font-montserrat uppercase tracking-widest text-xs font-bold">
              A visual record of durability and design. From state-of-the-art vehicle wraps to industrial signage installations.
            </p>
          </motion.div>
        </div>
        
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      </section>

      {/* Main Content */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-6">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-40 gap-6 opacity-30">
              <Loader2 className="animate-spin text-primary" size={48} />
              <p className="text-xs font-black uppercase tracking-[0.6em]">Loading Masterpieces...</p>
            </div>
          ) : images.length > 0 ? (
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
              {images.map((image, idx) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx % 4 * 0.1 }}
                  className="relative group breakout-inside-avoid rounded-2xl overflow-hidden bg-[#111] border border-white/5 cursor-pointer shadow-2xl"
                  onClick={() => setSelectedImage(image)}
                >
                  <div className="relative overflow-hidden">
                    <Image
                      src={image.url}
                      alt={image.title}
                      width={800}
                      height={1000}
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
                    
                    <div className="absolute inset-0 flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <h3 className="text-white text-xl font-header mb-4 uppercase tracking-tight">{image.title}</h3>
                      <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 shadow-lg shadow-primary/40">
                        <Maximize2 size={18} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-40 text-center opacity-20 border-2 border-dashed border-white/5 rounded-[4rem]">
                 <p className="text-4xl font-header uppercase tracking-widest mb-4">Portfolio is Empty</p>
                 <p className="text-sm font-bold uppercase tracking-widest">Our latest work will appear here shortly.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox / Preview */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute top-8 right-8 text-white/50 hover:text-primary transition-colors p-4 bg-white/5 rounded-full backdrop-blur-md z-10"
                onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
            >
                <X size={32} />
            </motion.button>

            <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative max-w-6xl max-h-[85vh] w-full h-full flex flex-col items-center justify-center gap-8"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(178,34,34,0.2)]">
                    <Image 
                        src={selectedImage.url} 
                        alt={selectedImage.title} 
                        fill 
                        className="object-contain"
                        priority
                    />
                </div>
                <div className="text-center">
                    <h2 className="text-3xl md:text-5xl font-header text-white uppercase tracking-tighter mb-2">{selectedImage.title}</h2>
                    <p className="text-primary text-[10px] font-black uppercase tracking-[0.5em]">Taurus Signs Premium Workmanship</p>
                </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .breakout-inside-avoid {
          break-inside: avoid;
        }
      `}</style>
    </div>
  );
}
