"use client";

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'left' | 'right' | 'up' | 'down';
}

const SectionReveal = ({ children, className = "", direction = 'up' }: SectionRevealProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-10% 0px -10% 0px" });

  const variants = {
    hidden: {
      clipPath: direction === 'up' ? 'inset(100% 0% 0% 0%)' : 
                 direction === 'down' ? 'inset(0% 0% 100% 0%)' :
                 direction === 'left' ? 'inset(0% 0% 0% 100%)' :
                 'inset(0% 100% 0% 0%)',
      opacity: 0,
    },
    visible: {
      clipPath: 'inset(0% 0% 0% 0%)',
      opacity: 1,
    }
  };

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        variants={variants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ 
          duration: 1.2, 
          ease: [0.22, 1, 0.36, 1], // Industrial smooth ease
          opacity: { duration: 0.5 }
        }}
      >
        {children}
      </motion.div>
      
      {/* Mechanical Reveal Edge (The Shutter Line) */}
      <motion.div
        className="absolute bg-accent/30 z-20 pointer-events-none"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={{
          hidden: { 
            top: direction === 'up' ? "100%" : 0,
            left: direction === 'left' ? "100%" : 0,
            right: direction === 'right' ? "100%" : 0,
            bottom: direction === 'down' ? "100%" : 0,
            width: (direction === 'left' || direction === 'right') ? "2px" : "100%",
            height: (direction === 'up' || direction === 'down') ? "2px" : "100%",
            opacity: 0
          },
          visible: { 
            top: 0, 
            left: 0,
            opacity: [0, 1, 0],
            transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
          }
        }}
      />
    </div>
  );
};

export default SectionReveal;
