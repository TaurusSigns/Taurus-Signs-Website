"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useModal } from "@/context/ModalContext";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { openQuoteModal, openContactModal } = useModal();

  const navLinks = [
    { name: "Home", href: "/#" },
    { name: "Services", href: "/#services" },
    { name: "Gallery", href: "/gallery" },
  ];

  return (
    <>
    <header className="fixed w-full top-0 z-[60]">
      {/* Priority Banner */}
      <div className="bg-accent text-accent-foreground py-2 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-white/10 animate-pulse" />
        <p className="text-xs md:text-sm font-black uppercase tracking-[0.2em] relative z-10 flex items-center justify-center gap-2">
            <span className="animate-bounce">⚡</span>
            SABS Approved Number Plates Made in 5 Minutes in Store!
            <span className="animate-bounce">⚡</span>
        </p>
      </div>

      <nav className="w-full glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="flex items-center gap-3 group">
                <div className="relative w-16 h-16 md:w-20 md:h-20 transition-transform group-hover:scale-105">
                  <Image 
                    src="/images/logo.png" 
                    alt="Taurus Signs Official Logo" 
                    fill 
                    className="object-contain"
                    priority
                  />
                </div>
              </Link>
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-xs font-bold uppercase tracking-widest hover:text-accent transition-colors p-2 magnetic"
                >
                  {link.name}
                </Link>
              ))}
              <button
                onClick={() => openContactModal()}
                className="text-xs font-bold uppercase tracking-widest hover:text-accent transition-colors p-2 magnetic"
              >
                Contact
              </button>
              <button
                onClick={() => openQuoteModal()}
                className="px-6 py-2 bg-primary text-white font-bold rounded text-[10px] uppercase tracking-widest hover:bg-primary/80 transition-all border border-white/10 magnetic"
              >
                Get a Quote
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
                <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-foreground focus:outline-none p-2"
                >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden glass animate-in slide-in-from-top duration-300 border-t border-white/5">
            <div className="px-4 pt-4 pb-12 space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-xl font-header uppercase tracking-wider hover:text-accent transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <button
                onClick={() => {
                  setIsOpen(false);
                  openContactModal();
                }}
                className="block w-full py-4 text-white text-center font-bold uppercase tracking-widest bg-white/5 rounded border border-white/10"
              >
                Contact Us
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  openQuoteModal();
                }}
                className="block w-full py-4 bg-primary text-white text-center font-bold uppercase tracking-widest rounded transition-colors"
              >
                Get a Quote
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
    </>
  );
};

export default Navbar;
