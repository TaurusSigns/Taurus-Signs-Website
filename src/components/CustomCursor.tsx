"use client";

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Outer circle with spring for "magnetic" feel
  const springConfig = { damping: 20, stiffness: 200 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const [snapTarget, setSnapTarget] = useState<{ x: number, y: number, width: number, height: number } | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      
      const { clientX, clientY } = e;
      
      // Check if we are hovering over a magnetic element
      const target = e.target as HTMLElement;
      const magneticElement = target.closest('a, button, .magnetic');
      
      if (magneticElement) {
        setIsHovering(true);
        const rect = magneticElement.getBoundingClientRect();
        setSnapTarget({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          width: rect.width,
          height: rect.height
        });
        
        // When snapping, the outer cursor moves to the center of the element
        mouseX.set(rect.left + rect.width / 2);
        mouseY.set(rect.top + rect.height / 2);
      } else {
        setIsHovering(false);
        setSnapTarget(null);
        mouseX.set(clientX);
        mouseY.set(clientY);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden lg:block">
      <AnimatePresence>
        {isVisible && (
          <>
            {/* The Main Dot - Always follows mouse exactly */}
            <motion.div
              className="fixed w-1.5 h-1.5 bg-primary rounded-full"
              style={{
                left: mouseX,
                top: mouseY,
                translateX: "-50%",
                translateY: "-50%",
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
            />

            {/* The Heavy Ring - Snaps to elements */}
            <motion.div
              className="fixed rounded-full border border-accent/50"
              style={{
                left: cursorX,
                top: cursorY,
                translateX: "-50%",
                translateY: "-50%",
                width: isHovering ? (snapTarget?.width ? snapTarget.width + 10 : 40) : 40,
                height: isHovering ? (snapTarget?.height ? snapTarget.height + 10 : 40) : 40,
              }}
              animate={{
                scale: isClicking ? 0.8 : 1,
                borderColor: isHovering ? "rgba(0, 255, 255, 1)" : "rgba(0, 255, 255, 0.3)",
                backgroundColor: isHovering ? "rgba(0, 255, 255, 0.05)" : "transparent",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            />

            {/* The Laser Line - Connects them when snapping */}
            {isHovering && (
              <svg className="fixed inset-0 w-full h-full pointer-events-none overflow-visible">
                <motion.line
                  x1={mouseX}
                  y1={mouseY}
                  x2={cursorX}
                  y2={cursorY}
                  stroke="rgba(178, 34, 34, 0.4)" // Primary color with alpha
                  strokeWidth="1"
                  strokeDasharray="4 2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />
              </svg>
            )}
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CustomCursor;
