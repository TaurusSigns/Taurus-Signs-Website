"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import { Send, Ruler, Upload, X, ArrowRight } from "lucide-react";

const QuoteForm = () => {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    signType: initialService,
    width: "",
    height: "",
    details: "",
  });

  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors({ ...errors, image: "Image must be less than 5MB" });
        return;
      }
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      const newErrors = { ...errors };
      delete newErrors.image;
      setErrors(newErrors);
    }
  };

  const removeImage = () => {
    setImage(null);
    setImagePreview(null);
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.email.match(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/)) newErrors.email = "Valid email is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.signType) newErrors.signType = "Please select a signage type";
    if (!formData.width || isNaN(Number(formData.width))) newErrors.width = "Required (number)";
    if (!formData.height || isNaN(Number(formData.height))) newErrors.height = "Required (number)";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API call and log data including the image file
    console.log("Submitting Quote Data:", formData, "Attached Image:", image);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-black/80 p-8 md:p-16 rounded shadow-2xl text-center border-2 border-primary backdrop-blur-xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary" />
        <div className="relative w-32 h-32 md:w-48 md:h-48 mx-auto mb-8">
          <Image 
            src="/images/logo.png" 
            alt="Taurus Signs Official Logo" 
            fill 
            className="object-contain"
          />
        </div>
        <h2 className="text-4xl md:text-5xl font-header mb-6 uppercase tracking-tight">Request Received</h2>
        <p className="text-gray-400 mb-10 text-lg font-montserrat max-w-lg mx-auto leading-relaxed">
          Thank you, <span className="text-white font-bold">{formData.name}</span>. Our industrial specialists in Vryburg are reviewing your requirements and will contact you within 24 hours.
        </p>
        <button 
          onClick={() => {
            setSubmitted(false);
            setFormData({ ...formData, name: "", email: "", phone: "", width: "", height: "", details: "" });
            setImage(null);
            setImagePreview(null);
          }}
          className="btn-primary px-12 py-4"
        >
          New Quote Request
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white/5 p-6 md:p-12 rounded border border-white/5 relative overflow-hidden backdrop-blur-sm shadow-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 mb-10">
        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Full Name</label>
          <input 
            type="text" 
            placeholder="e.g. John Doe"
            className={`p-4 bg-white/5 border ${errors.name ? 'border-primary' : 'border-white/10'} rounded focus:border-accent outline-none transition-all text-white font-montserrat w-full`}
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
          {errors.name && <span className="text-[10px] text-primary font-bold uppercase">{errors.name}</span>}
        </div>
        
        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Email Address</label>
          <input 
            type="email" 
            placeholder="e.g. john@company.com"
            className={`p-4 bg-white/5 border ${errors.email ? 'border-primary' : 'border-white/10'} rounded focus:border-accent outline-none transition-all text-white font-montserrat w-full`}
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
           {errors.email && <span className="text-[10px] text-primary font-bold uppercase">{errors.email}</span>}
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Phone Number</label>
          <input 
            type="tel" 
            placeholder="+27..."
            className={`p-4 bg-white/5 border ${errors.phone ? 'border-primary' : 'border-white/10'} rounded focus:border-accent outline-none transition-all text-white font-montserrat w-full`}
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
          />
          {errors.phone && <span className="text-[10px] text-primary font-bold uppercase">{errors.phone}</span>}
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Signage Type</label>
          <div className="relative">
            <select 
                className={`p-4 bg-black border ${errors.signType ? 'border-primary' : 'border-white/10'} rounded focus:border-accent outline-none transition-all text-white font-montserrat appearance-none w-full`}
                value={formData.signType}
                onChange={(e) => setFormData({...formData, signType: e.target.value})}
            >
                <option value="">Select a service</option>
                <option value="chromadek">Chromadek / ACM</option>
                <option value="vehicle">Vehicle Branding</option>
                <option value="shopfront">Shopfront Signage</option>
                <option value="safety">Safety Signs Compliance</option>
                <option value="plates">Number Plates</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                <ArrowRight className="rotate-90 w-4 h-4" />
            </div>
          </div>
          {errors.signType && <span className="text-[10px] text-primary font-bold uppercase">{errors.signType}</span>}
        </div>
      </div>

      <div className="mb-10 p-6 md:p-8 bg-black/40 rounded border border-white/5">
        <div className="flex items-center gap-3 mb-8">
          <Ruler size={18} className="text-accent" />
          <h3 className="font-header uppercase tracking-widest text-lg text-white">Project Dimensions</h3>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Width (mm)</label>
            <input 
                type="text" 
                placeholder="0"
                className={`p-4 bg-white/5 border ${errors.width ? 'border-primary' : 'border-white/10'} rounded focus:border-accent outline-none transition-all text-white font-montserrat`}
                value={formData.width}
                onChange={(e) => setFormData({...formData, width: e.target.value})}
            />
            {errors.width && <span className="text-[9px] text-primary uppercase font-bold">{errors.width}</span>}
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Height (mm)</label>
            <input 
                type="text" 
                placeholder="0"
                className={`p-4 bg-white/5 border ${errors.height ? 'border-primary' : 'border-white/10'} rounded focus:border-accent outline-none transition-all text-white font-montserrat`}
                value={formData.height}
                onChange={(e) => setFormData({...formData, height: e.target.value})}
            />
             {errors.height && <span className="text-[9px] text-primary uppercase font-bold">{errors.height}</span>}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        <div className="flex flex-col gap-3">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Reference Image</label>
            <div className="relative h-full min-h-[160px]">
                <input 
                    type="file" 
                    accept="image/*"
                    onChange={handleImageChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                />
                <div className={`absolute inset-0 border-2 border-dashed ${errors.image ? 'border-primary/50 bg-primary/5' : 'border-white/10 bg-white/5'} rounded flex flex-col items-center justify-center p-6 text-center transition-all group-hover:bg-white/10 group-hover:border-accent/30`}>
                    {imagePreview ? (
                        <div className="relative w-full h-full">
                            <Image src={imagePreview} alt="Preview" fill className="object-contain rounded" />
                            <button 
                                type="button" 
                                onClick={(e) => { e.stopPropagation(); removeImage(); }}
                                className="absolute -top-2 -right-2 bg-primary p-1 rounded-full text-white z-30 shadow-lg hover:bg-red-600 transition-colors"
                            >
                                <X size={16} />
                            </button>
                        </div>
                    ) : (
                        <>
                            <Upload className="text-gray-500 mb-3 group-hover:text-accent transition-colors" />
                            <p className="text-xs text-gray-500 font-montserrat mb-1">Upload reference image</p>
                            <p className="text-[9px] text-gray-600 uppercase tracking-widest">Max 5MB (PNG, JPG)</p>
                        </>
                    )}
                </div>
            </div>
            {errors.image && <span className="text-[10px] text-primary font-bold uppercase">{errors.image}</span>}
        </div>

        <div className="flex flex-col gap-3">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Additional Details</label>
            <textarea 
                rows={6}
                placeholder="Describe your project requirements, color preferences, or specific material needs..."
                className="w-full p-4 bg-white/5 border border-white/10 rounded focus:border-accent outline-none transition-all text-white font-montserrat resize-none h-full"
                value={formData.details}
                onChange={(e) => setFormData({...formData, details: e.target.value})}
            />
        </div>
      </div>

      <button 
        type="submit" 
        disabled={isSubmitting}
        className="btn-primary w-full py-5 text-xl group relative overflow-hidden"
      >
        <div className="relative z-10 flex items-center justify-center">
            {isSubmitting ? "Processing Request..." : "Submit Project Requirements"}
            {!isSubmitting && <Send className="ml-3 w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
        </div>
        {isSubmitting && <div className="absolute inset-0 bg-primary/20 animate-pulse" />}
      </button>
    </form>
  );
};

export default function QuotePage() {
  return (
    <div className="bg-background min-h-screen">
       {/* Header */}
       <section className="bg-black text-white py-32 relative overflow-hidden border-b border-white/5">
         <div className="absolute inset-0 opacity-10 pointer-events-none bull-watermark">
            <span className="text-[30rem] font-header leading-none">TAURUS</span>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <h1 className="text-6xl md:text-9xl font-header mb-6 uppercase tracking-tighter">Get a <span className="text-primary">Quote</span></h1>
          <p className="text-gray-400 text-xl max-w-2xl leading-relaxed font-montserrat">
            Industrial-grade estimates for high-impact projects. Precision in every detail.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <Suspense fallback={<div className="h-96 w-full animate-pulse bg-white/5 rounded" />}>
            <QuoteForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
