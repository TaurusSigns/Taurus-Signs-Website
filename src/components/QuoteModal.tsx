"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, MessageSquare, Loader2, Plus } from "lucide-react";
import { useModal } from "@/context/ModalContext";
import { useSettings } from "@/hooks/useSettings";
import { supabase } from "@/lib/supabase";

const QuoteModal = () => {
  const { isQuoteModalOpen, closeQuoteModal, selectedService } = useModal();
  const { settings } = useSettings();

  const [personalInfo, setPersonalInfo] = useState({
    name: "",
    whatsapp: "",
    email: "",
    requirements: selectedService ? `I am interested in ${selectedService}.` : "",
  });

  const [attachments, setAttachments] = useState<{ name: string; url: string; storagePath: string }[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isQuoteModalOpen) {
      setSubmitted(false);
      setErrors({});
      setPersonalInfo(prev => ({
          ...prev,
          requirements: selectedService ? `I am interested in ${selectedService}.` : "",
      }));
      setAttachments([]);

      document.body.style.overflow = 'hidden';
      // Push state to history to enable back button closure
      window.history.pushState({ modal: 'quote' }, '');
      
      const handlePopState = () => closeQuoteModal();
      window.addEventListener('popstate', handlePopState);
      
      return () => {
        window.removeEventListener('popstate', handlePopState);
        document.body.style.overflow = 'unset';
      };
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isQuoteModalOpen, closeQuoteModal, selectedService]);

  const uploadFiles = async (selectedFiles: FileList) => {
    setIsUploading(true);
    const newAttachments = [...attachments];
    
    try {
      for (let i = 0; i < selectedFiles.length; i++) {
        const selectedFile = selectedFiles[i];
        
        // 10MB Limit per file
        if (selectedFile.size > 10 * 1024 * 1024) {
          alert(`File "${selectedFile.name}" is too large. Max size is 10MB.`);
          continue;
        }

        const fileExt = selectedFile.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2, 11)}_${Date.now()}.${fileExt}`;
        const filePath = `quotes/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('assets')
          .upload(filePath, selectedFile);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from('assets')
          .getPublicUrl(filePath);

        newAttachments.push({ 
            name: selectedFile.name, 
            url: publicUrl,
            storagePath: filePath
        });
      }
      
      setAttachments(newAttachments);
    } catch (err) {
      console.error("Upload Error:", err);
      alert("An error occurred during upload. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const removeAttachment = (index: number) => {
      setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!personalInfo.requirements.trim()) {
        newErrors.requirements = "Please tell us what you need";
    }
    
    if (!personalInfo.whatsapp.trim() && !personalInfo.email.trim()) {
        newErrors.contact = "Please provide either a WhatsApp number or an Email address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setErrors({});
    
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...personalInfo,
          attachments: attachments
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send inquiry');
      }

      setIsSubmitting(false);
      setSubmitted(true);
    } catch (err) {
      console.error("Submission Error:", err);
      setErrors({ submit: "There was an error sending your request. Please try again or contact us directly." });
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isQuoteModalOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-2 md:p-4 bg-black/90 backdrop-blur-xl overflow-y-auto"
          onClick={(e) => e.target === e.currentTarget && closeQuoteModal()}
        >
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 30 }}
            className="relative w-full max-w-2xl bg-black border border-white/10 rounded-2xl shadow-[0_0_100px_rgba(178,34,34,0.3)] overflow-hidden my-auto"
          >
            {/* Premium Header */}
            <div className="bg-primary py-8 px-6 md:px-10 relative overflow-hidden border-b border-white/10">
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20" />
                <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
                <div className="relative z-10 flex justify-between items-center">
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <div className="h-1 w-10 bg-accent rounded-full" />
                            <span className="text-[10px] text-white font-black uppercase tracking-[0.4em]">Taurus Systems</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-header text-white uppercase tracking-tighter">Inquiry</h2>
                    </div>
                    <button 
                        onClick={closeQuoteModal}
                        className="p-3 hover:bg-white/10 rounded-full transition-all text-white border border-white/10 hover:border-white/30"
                    >
                        <X size={24} />
                    </button>
                </div>
            </div>

            <div className="flex flex-col h-auto bg-black/95">
                {submitted ? (
                    <div className="flex-grow flex flex-col items-center justify-center p-10 text-center">
                         <div className="relative w-32 h-32 md:w-48 md:h-48 mx-auto mb-8">
                            <Image 
                                src="/images/logo.png" 
                                alt="Taurus Signs Official Logo" 
                                fill 
                                className="object-contain"
                            />
                        </div>
                        <h2 className="text-4xl md:text-5xl font-header mb-6 uppercase tracking-tight text-white">Request Received</h2>
                        <p className="text-gray-400 mb-10 text-lg font-montserrat max-w-lg mx-auto leading-relaxed text-center">
                            Thank you{personalInfo.name ? `, ${personalInfo.name}` : ''}. Your request has been sent successfully. Our team will review your requirements and contact you shortly.
                        </p>
                        <button 
                            onClick={closeQuoteModal}
                            className="btn-primary px-12 py-4 shadow-xl shadow-primary/20"
                        >
                            Return to Site
                        </button>
                    </div>
                ) : (
                    <div className="p-6 md:p-10 custom-scrollbar">
                        <div className="text-center mb-8">
                            <p className="text-gray-400 text-sm font-montserrat">Fill out the details below to request a quote or submit an inquiry.</p>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-1">Your Name (Optional)</label>
                                    <input 
                                        type="text" 
                                        placeholder="E.g. John Doe"
                                        className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:border-accent text-white outline-none transition-all"
                                        value={personalInfo.name}
                                        onChange={(e) => setPersonalInfo({...personalInfo, name: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className={`text-[10px] font-black uppercase ${errors.contact ? 'text-primary' : 'text-gray-500'} tracking-widest ml-1`}>
                                        WhatsApp Number {!personalInfo.email && '*'}
                                    </label>
                                    <input 
                                        type="tel" 
                                        placeholder="E.g. 082 123 4567"
                                        className={`w-full bg-white/5 border ${errors.contact ? 'border-primary' : 'border-white/10'} p-4 rounded-xl focus:border-accent text-white outline-none transition-all`}
                                        value={personalInfo.whatsapp}
                                        onChange={(e) => setPersonalInfo({...personalInfo, whatsapp: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className={`text-[10px] font-black uppercase ${errors.contact ? 'text-primary' : 'text-gray-500'} tracking-widest ml-1`}>
                                        Email Address {!personalInfo.whatsapp && '*'}
                                    </label>
                                    <input 
                                        type="email" 
                                        placeholder="your@email.com"
                                        className={`w-full bg-white/5 border ${errors.contact ? 'border-primary' : 'border-white/10'} p-4 rounded-xl focus:border-accent text-white outline-none transition-all`}
                                        value={personalInfo.email}
                                        onChange={(e) => setPersonalInfo({...personalInfo, email: e.target.value})}
                                    />
                                </div>
                            </div>
                            {errors.contact && <p className="text-[10px] text-primary ml-1">{errors.contact}</p>}

                            <div className="space-y-1">
                                <label className="text-[10px] font-black uppercase text-accent tracking-widest ml-1">Describe what you need *</label>
                                <textarea
                                    placeholder="Tell us about the signage, quantities, dimensions, or any specific requirements..."
                                    className={`w-full h-32 p-4 bg-white/5 border ${errors.requirements ? 'border-primary' : 'border-white/10'} rounded-xl focus:border-accent text-white outline-none font-montserrat text-sm resize-none transition-all`}
                                    value={personalInfo.requirements}
                                    onChange={(e) => setPersonalInfo({...personalInfo, requirements: e.target.value})}
                                />
                                {errors.requirements && <p className="text-[10px] text-primary">{errors.requirements}</p>}
                            </div>

                            <div className="space-y-1">
                                <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-1">Upload Artwork / Photos (Optional)</label>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl group hover:border-accent/50 transition-all">
                                        <input 
                                            type="file" 
                                            id="file-upload"
                                            multiple
                                            disabled={isUploading}
                                            className="hidden"
                                            onChange={(e) => {
                                                const selectedFiles = e.target.files;
                                                if (selectedFiles && selectedFiles.length > 0) uploadFiles(selectedFiles);
                                            }}
                                        />
                                        <label htmlFor="file-upload" className={`flex items-center gap-2 text-sm transition-colors ${isUploading ? 'text-gray-600' : 'cursor-pointer text-gray-400 hover:text-white'}`}>
                                            {isUploading ? <Loader2 className="animate-spin w-5 h-5" /> : <Plus className="w-5 h-5" />}
                                            {isUploading ? "Uploading..." : "Click to attach files (Max 10MB per file)"}
                                        </label>
                                    </div>

                                    {attachments.length > 0 && (
                                        <div className="grid grid-cols-1 gap-2">
                                            {attachments.map((file, idx) => (
                                                <div key={idx} className="flex items-center justify-between p-3 bg-white/5 border border-white/10 rounded-xl">
                                                    <span className="text-[10px] text-gray-400 font-medium truncate max-w-[200px]">{file.name}</span>
                                                    <button 
                                                        type="button"
                                                        onClick={() => removeAttachment(idx)}
                                                        className="text-primary hover:text-white text-[10px] font-black uppercase tracking-widest px-2"
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {errors.submit && (
                                <div className="p-3 bg-primary/10 border border-primary/20 rounded text-[10px] text-primary text-center font-bold uppercase tracking-widest">
                                    {errors.submit}
                                </div>
                            )}

                            <div className="pt-4 border-t border-white/10">
                                <button 
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`w-full py-5 text-sm font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-3 rounded-xl transition-all ${isSubmitting ? 'bg-white/10 text-gray-400 cursor-not-allowed' : 'bg-primary text-white hover:bg-primary-light shadow-[0_10px_30px_rgba(178,34,34,0.3)] hover:shadow-[0_10px_40px_rgba(178,34,34,0.5)] active:scale-95'}`}
                                >
                                    {isSubmitting ? <Loader2 className="animate-spin w-5 h-5" /> : <MessageSquare size={18} />}
                                    {isSubmitting ? "Sending Request..." : "Submit Inquiry"}
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default QuoteModal;
