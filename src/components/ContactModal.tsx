"use client";

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Phone, MessageSquare, Mail, MapPin, 
  ExternalLink, Globe, Facebook
} from 'lucide-react';
import { useModal } from '@/context/ModalContext';
import { useSettings } from '@/hooks/useSettings';
import Image from 'next/image';
import { formatWhatsAppNumber } from '@/lib/phoneUtils';

const ContactModal = () => {
  const { isContactModalOpen, closeContactModal } = useModal();
  const { settings, loading } = useSettings();

  useEffect(() => {
    if (isContactModalOpen) {
      document.body.style.overflow = 'hidden';
      
      // Push state to history to enable back button closure
      window.history.pushState({ modal: 'contact' }, '');
      
      const handlePopState = () => {
        closeContactModal();
      };

      window.addEventListener('popstate', handlePopState);
      
      return () => {
        window.removeEventListener('popstate', handlePopState);
        document.body.style.overflow = 'unset';
      };
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isContactModalOpen, closeContactModal]);

  const googleMapsUrl = settings ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address_physical + " Taurus Signs")}` : "#";

  return (
    <AnimatePresence>
      {isContactModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 overflow-y-auto py-20 bg-black/90 backdrop-blur-xl">
            {/* Backdrop (clickable area outside modal) */}
            <div 
                onClick={closeContactModal}
                className="absolute inset-0 cursor-pointer"
            />
            
            {/* Modal content */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                className="relative w-full max-w-4xl bg-zinc-900 rounded-[2.5rem] border border-white/10 shadow-[0_0_100px_rgba(178,34,34,0.15)] overflow-hidden my-auto"
            >
                {/* Close button */}
                <button 
                    onClick={closeContactModal}
                    className="absolute top-6 right-6 p-4 bg-white/5 hover:bg-white/10 rounded-2xl text-gray-400 hover:text-white transition-all z-20 shadow-xl"
                    title="Close Contact Menu"
                >
                    <X size={24} />
                </button>

                <div className="flex flex-col md:flex-row min-h-[400px]">
                    {/* Left Column: Visual/Brand */}
                    <div className="w-full md:w-80 bg-zinc-800/30 p-10 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-white/5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-5">
                            <span className="text-8xl font-header leading-none">T</span>
                        </div>
                        <div className="relative w-32 h-32 mb-8">
                        <Image src="/images/logo.png" alt="Taurus Signs" fill className="object-contain" />
                        </div>
                        <h2 className="text-3xl font-header uppercase tracking-tighter text-center mb-2">Connect <br /><span className="text-primary">With Us</span></h2>
                        <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em] text-center">Engineered for Reliability</p>
                        <div className="mt-12 flex gap-4">
                            {settings?.facebook_url && (
                                <a href={settings.facebook_url} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all"><Facebook size={20} /></a>
                            )}
                            <div className="p-3 bg-white/5 rounded-xl opacity-20"><Globe size={20} /></div>
                        </div>
                    </div>

                    {/* Right Column: Contact Cards */}
                    <div className="flex-1 p-8 md:p-12">
                    {loading || !settings ? (
                        <div className="flex flex-col items-center justify-center py-20 opacity-20">
                            <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mb-4" />
                            <p className="text-[10px] uppercase font-bold tracking-widest">Bridging Connection...</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Landline */}
                            <div className="bg-zinc-800/40 border border-white/5 p-6 rounded-3xl group hover:border-primary/30 transition-all">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="p-3 bg-primary/10 text-primary rounded-xl"><Phone size={20} /></div>
                                    <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">Call Office</h3>
                                </div>
                                <a href={`tel:${settings.phone_landline.replace(/\s+/g, '')}`} className="text-xl font-header text-white group-hover:text-primary transition-colors">{settings.phone_landline}</a>
                            </div>

                            {/* WhatsApp */}
                            <div className="bg-zinc-800/40 border border-white/5 p-6 rounded-3xl group hover:border-accent/30 transition-all shadow-lg group-hover:shadow-accent/5">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="p-3 bg-accent/10 text-accent rounded-xl"><MessageSquare size={20} /></div>
                                    <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">WhatsApp</h3>
                                </div>
                                <a href={`https://wa.me/${formatWhatsAppNumber(settings.phone_whatsapp)}`} target="_blank" rel="noopener noreferrer" className="text-xl font-header text-white group-hover:text-accent transition-colors">Start Chat <ExternalLink size={14} className="inline ml-1 opacity-50" /></a>
                            </div>

                            {/* Email */}
                            <div className="bg-zinc-800/40 border border-white/5 p-6 rounded-3xl group hover:border-primary/30 transition-all md:col-span-2">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="p-3 bg-primary/10 text-primary rounded-xl"><Mail size={20} /></div>
                                    <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">Official Email</h3>
                                </div>
                                <a href={`mailto:${settings.contact_email}`} className="text-lg font-bold text-white group-hover:text-primary transition-colors break-all">{settings.contact_email}</a>
                            </div>

                            {/* Address/Map */}
                            <div className="bg-zinc-800/40 border border-white/5 p-8 rounded-[2rem] group hover:border-accent/30 transition-all md:col-span-2">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="p-3 bg-accent/10 text-accent rounded-xl"><MapPin size={22} /></div>
                                    <div>
                                        <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">Our Workshop</h3>
                                        <p className="text-white font-bold leading-relaxed">{settings.address_physical}</p>
                                    </div>
                                </div>
                                <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="w-full bg-white/5 group-hover:bg-accent group-hover:text-black py-4 rounded-2xl flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest transition-all">
                                    Open In Google Maps <ExternalLink size={14} />
                                </a>
                            </div>
                        </div>
                    )}
                    </div>
                </div>
            </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;
