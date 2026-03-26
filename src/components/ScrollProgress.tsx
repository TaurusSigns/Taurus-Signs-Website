"use client";

import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  
  // Create a smooth spring for the progress bar
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      {/* Vertical Progress Line (Right Side) */}
      <motion.div
        className="fixed right-0 top-0 bottom-0 w-1 bg-accent/20 z-[100] origin-top"
        style={{ scaleY }}
      />
      
      {/* Neon Glow Dot at the end of the line */}
      <motion.div
        className="fixed right-[-4px] w-3 h-3 bg-accent rounded-full z-[101] shadow-[0_0_15px_rgba(0,255,255,0.8)]"
        style={{ 
          top: useTransform(scaleY, [0, 1], ["0%", "100%"]),
          translateY: "-50%"
        }}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.8, 1, 0.8]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Subtle Horizontal progress bar (Alternative for mobile) */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 bg-accent z-[100] origin-left lg:hidden"
        style={{ scaleX: scrollYProgress }}
      />
    </>
  );
};

export default ScrollProgress;
