"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function LoadingScreen() {
  // Initialize to "loading" to avoid the sync setState in useEffect
  // We'll hide it later if needed, but since we want it on every refresh now, 
  // "loading" is a safe starting state for the client.
  const [loadingState, setLoadingState] = useState<"loading" | "hidden">("loading");

  useEffect(() => {
    // Show on every mount/refresh for maximum brand impact
    const timer = setTimeout(() => {
      setLoadingState("hidden");
    }, 4500);

    return () => clearTimeout(timer);
  }, []);

  if (loadingState === "hidden") return null;

  return (
    <AnimatePresence mode="wait">
      {loadingState === "loading" && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            scale: 1.1,
            filter: "blur(20px)",
            transition: { duration: 1, ease: [0.43, 0.13, 0.23, 0.96] } 
          }}
          className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Industrial Grid Background */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

          <div className="relative w-full max-w-lg px-8">
            {/* CNC Plotter Line (The Laser) */}
            <motion.div
              initial={{ left: "-5%" }}
              animate={{ left: "105%" }}
              transition={{ duration: 2.5, delay: 1, ease: "linear" }}
              className="absolute top-0 bottom-0 w-1 bg-primary z-20 shadow-[0_0_20px_#ff0000]"
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primary rotate-45 blur-sm" />
            </motion.div>

            {/* Logo Container with CLIP reveal */}
            <div className="relative h-40 flex items-center justify-center mb-12">
              {/* Ghost/Silhouette Logo (Dull version) */}
              <div className="opacity-10 grayscale brightness-50">
                <Image src="/images/logo.png" alt="Taurus Signs" width={240} height={120} className="object-contain" />
              </div>

              {/* Revealed Web/Vibrant Logo */}
              <motion.div
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0% 0 0)" }}
                transition={{ duration: 2.5, delay: 1, ease: "linear" }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <Image src="/images/logo.png" alt="Taurus Signs" width={240} height={120} className="object-contain" />
              </motion.div>
            </div>

            {/* Status Section */}
            <div className="space-y-4">
              <div className="flex justify-between text-[10px] font-header tracking-[0.3em] uppercase text-accent mb-2">
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  CNC Precision Build
                </motion.span>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 3.5 }}
                  className="text-white"
                >
                  Verified 100%
                </motion.span>
              </div>

              {/* Progress Bar Body */}
              <div className="h-1 w-full bg-white/5 relative rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 3, delay: 0.5, ease: "easeInOut" }}
                  className="absolute top-0 left-0 h-full bg-primary"
                />
              </div>

              <div className="flex flex-col items-center">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 }}
                  className="text-[9px] text-gray-500 uppercase tracking-[0.5em] font-montserrat"
                >
                  {/* Rotating status text */}
                  <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, times: [0, 0.5, 1] }}
                  >
                    Engineering Visibility...
                  </motion.span>
                </motion.p>
              </div>
            </div>
          </div>

          {/* Decorative Corner Borders */}
          <div className="absolute top-10 left-10 w-20 h-20 border-t-2 border-l-2 border-white/10" />
          <div className="absolute bottom-10 right-10 w-20 h-20 border-b-2 border-r-2 border-white/10" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
