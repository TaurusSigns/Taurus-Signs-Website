"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ArrowRight, Plus, MessageSquare, Loader2 } from "lucide-react";
import { useModal } from "@/context/ModalContext";
import { getIcon } from "@/lib/icons";
import { Service } from "@/lib/supabase";
import { useSettings } from "@/hooks/useSettings";
import { supabase } from "@/lib/supabase";

interface QuoteItem {
  id: string;
  serviceId: string;
  type: string;
  variation: string;
  size: string;
  customWidth: string;
  customHeight: string;
  details: string;
  file?: {
    name: string;
    url: string; 
  };
}

type QuoteStep = "service" | "type" | "variation" | "size" | "details";

const QuoteFormInternal = ({ selectedService, closeQuoteModal, services }: { selectedService: string, closeQuoteModal: () => void, services: Service[] }) => {
  const { settings } = useSettings();
  const [personalInfo, setPersonalInfo] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [items, setItems] = useState<QuoteItem[]>([]);
  const [currentStep, setCurrentStep] = useState<QuoteStep>(() => 
    selectedService ? "type" : "service"
  );
  
  const [draftItem, setDraftItem] = useState<Partial<QuoteItem>>(() => {
    const service = services.find(s => s.title === selectedService) || services[0];
    if (!service) return {};
    return {
      serviceId: service.id,
      type: service.types[0]?.value || "",
      variation: service.variations[0]?.value || "",
      size: service.sizes[0]?.value || "",
      customWidth: "",
      customHeight: "",
      details: "",
    };
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const uploadQuoteFile = async (file: File) => {
    setIsUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2, 11)}_${Date.now()}.${fileExt}`;
      const filePath = `quotes/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('assets')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('assets')
        .getPublicUrl(filePath);

      updateDraft({ 
        file: { 
            name: file.name, 
            url: publicUrl 
        } 
      });
    } catch (err) {
      console.error("Upload Error:", err);
      alert("Failed to upload attachment. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };



  const nextStep = () => {
    const steps: QuoteStep[] = ["service", "type", "variation", "size", "details"];
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1]);
    }
  };

  const prevStep = () => {
    const steps: QuoteStep[] = ["service", "type", "variation", "size", "details"];
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  };

  const addToQuote = () => {
    const newItem: QuoteItem = {
      id: draftItem.id || Math.random().toString(36).substring(2, 9),
      serviceId: draftItem.serviceId!,
      type: draftItem.type || "",
      variation: draftItem.variation || "",
      size: draftItem.size || "",
      customWidth: draftItem.customWidth || "",
      customHeight: draftItem.customHeight || "",
      details: draftItem.details || "",
      file: draftItem.file
    };

    if (draftItem.id) {
       // Updating existing item
       setItems(items.map(it => it.id === draftItem.id ? newItem : it));
    } else {
       // Adding new item
       setItems([...items, newItem]);
    }
    
    // Reset for next item but stay on details/summary view? 
    // Actually, user wants to see the list. Let's reset step to 'service' if they want to add more.
    setDraftItem({
      serviceId: services[0].id,
      type: services[0].types[0]?.value || "",
      variation: services[0].variations[0]?.value || "",
      size: services[0].sizes[0]?.value || "",
      customWidth: "",
      customHeight: "",
      details: "",
    });
    setCurrentStep("service");
  };

  const editItem = (item: QuoteItem) => {
    setDraftItem(item);
    setCurrentStep("type"); // Start from type selection for the chosen service
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const updateDraft = (updates: Partial<QuoteItem>) => {
    setDraftItem(prev => {
      const updated = { ...prev, ...updates };
      if (updates.serviceId) {
        const newService = services.find(s => s.id === updates.serviceId)!;
        updated.type = newService.types[0]?.value || "";
        updated.variation = newService.variations[0]?.value || "";
        updated.size = newService.sizes[0]?.value || "";
        updated.customWidth = "";
        updated.customHeight = "";
      }
      return updated;
    });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!personalInfo.name.trim()) newErrors.name = "Full name is required";
    if (!personalInfo.phone.trim()) newErrors.phone = "Phone number is required";
    if (items.length === 0) newErrors.items = "Please add at least one product to your quote";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setErrors({});
    
    try {
      // Enrich items with labels for the email
      const enrichedItems = items.map(item => {
        const service = services.find(s => s.id === item.serviceId);
        const typeLabel = service?.types.find(t => t.value === item.type)?.label || item.type;
        const varLabel = service?.variations.find(v => v.value === item.variation)?.label || item.variation;
        const sizeLabel = service?.sizes.find(s => s.value === item.size)?.label || item.size;
        
        return {
          ...item,
          serviceTitle: service?.title || "Unknown Product",
          type: typeLabel,
          variation: varLabel,
          size: sizeLabel
        };
      });

      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          personalInfo,
          items: enrichedItems
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send quote');
      }

      setIsSubmitting(false);
      setSubmitted(true);
    } catch (err) {
      console.error("Submission Error:", err);
      setErrors({ submit: "There was an error sending your quote. Please try again or contact us directly." });
      setIsSubmitting(false);
    }
  };

  const selectedServiceData = services.find(s => s.id === draftItem.serviceId) || services[0];

  return (
    <div className="flex flex-col h-[85vh] bg-black/95">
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
                    Thank you, <span className="text-white font-bold">{personalInfo.name}</span>. Your multi-product quote request has been sent to us. Our team will review the details and contact you shortly{settings?.contact_email ? ` at ${settings.contact_email}` : ''}.
                </p>
                <button 
                    onClick={closeQuoteModal}
                    className="btn-primary px-12 py-4 shadow-xl shadow-primary/20"
                >
                    Return to Site
                </button>
            </div>
        ) : (
            <>
                {/* Step Indicator */}
                <div className="px-6 py-4 bg-white/5 border-b border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Process</span>
                        <div className="flex gap-1">
                            {["service", "type", "variation", "size", "details"].map((step, i) => {
                                const steps = ["service", "type", "variation", "size", "details"];
                                const isActive = steps.indexOf(currentStep) >= i;
                                return (
                                    <div 
                                        key={step} 
                                        className={`h-1 w-8 rounded-full transition-all duration-500 ${isActive ? 'bg-primary shadow-[0_0_10px_rgba(178,34,34,0.5)]' : 'bg-white/10'}`} 
                                    />
                                );
                            })}
                        </div>
                    </div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">
                        Step {["service", "type", "variation", "size", "details"].indexOf(currentStep) + 1} of 5
                    </span>
                </div>

                {/* Questionnaire Content */}
                <div className="flex-grow overflow-y-auto p-6 md:p-10 custom-scrollbar">
                    {services.length === 0 ? (
                        <div className="flex items-center justify-center h-full text-gray-500 font-header uppercase tracking-widest animate-pulse">
                            Configuring Product Engine...
                        </div>
                    ) : (
                        <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="max-w-3xl mx-auto"
                        >
                            {currentStep === "service" && (
                                <div className="space-y-8">
                                    <div className="text-center mb-10">
                                        <h3 className="text-3xl font-header text-white uppercase tracking-tighter mb-2">Select a Product</h3>
                                        <p className="text-gray-500 text-sm font-montserrat">Choose the category of signage you require.</p>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {services.map((s) => (
                                            <button
                                                key={s.id}
                                                onClick={() => { updateDraft({ serviceId: s.id }); nextStep(); }}
                                                className={`flex items-center gap-4 p-6 rounded-lg border transition-all text-left group ${draftItem.serviceId === s.id ? 'bg-primary/20 border-primary' : 'bg-white/5 border-white/10 hover:border-white/30'}`}
                                            >
                                                <div className={`p-3 rounded-full ${draftItem.serviceId === s.id ? 'bg-primary text-white' : 'bg-white/10 text-gray-400 group-hover:text-white'}`}>
                                                    {s.custom_icon_url ? (
                                                        <Image 
                                                            src={s.custom_icon_url} 
                                                            width={24} 
                                                            height={24} 
                                                            className={`object-contain ${draftItem.serviceId === s.id ? 'invert-0' : 'invert'}`} 
                                                            alt=""
                                                            unoptimized
                                                        />
                                                    ) : (
                                                        React.createElement(getIcon(s.icon_name), { size: 24 })
                                                    )}
                                                </div>
                                                <div>
                                                    <h4 className="font-header text-white uppercase tracking-widest text-sm">{s.title}</h4>
                                                    <p className="text-gray-500 text-[10px] font-montserrat line-clamp-1">{s.description}</p>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {currentStep === "type" && (
                                <div className="space-y-8">
                                    <div className="text-center mb-10">
                                        <h3 className="text-3xl font-header text-white uppercase tracking-tighter mb-2">Select Option</h3>
                                        <p className="text-gray-500 text-sm font-montserrat">What specific type of {selectedServiceData.title} do you need?</p>
                                    </div>
                                    <div className="flex flex-col gap-3">
                                        {selectedServiceData.types.map((t) => (
                                            <button
                                                key={t.value}
                                                onClick={() => { updateDraft({ type: t.value }); nextStep(); }}
                                                className={`flex items-center justify-between p-6 rounded-lg border transition-all text-left ${draftItem.type === t.value ? 'bg-primary/20 border-primary' : 'bg-white/5 border-white/10 hover:border-white/30'}`}
                                            >
                                                <span className="text-white font-montserrat font-medium">{t.label}</span>
                                                <div className={`w-6 h-6 rounded-full border flex items-center justify-center ${draftItem.type === t.value ? 'border-accent bg-accent/20' : 'border-white/20'}`}>
                                                    {draftItem.type === t.value && <div className="w-2.5 h-2.5 bg-accent rounded-full" />}
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {currentStep === "variation" && (
                                <div className="space-y-8">
                                    <div className="text-center mb-10">
                                        <h3 className="text-3xl font-header text-white uppercase tracking-tighter mb-2">Specifications</h3>
                                        <p className="text-gray-500 text-sm font-montserrat">Choose the application or finish.</p>
                                    </div>
                                    <div className="flex flex-col gap-3">
                                        {selectedServiceData.variations.map((v) => (
                                            <button
                                                key={v.value}
                                                onClick={() => { updateDraft({ variation: v.value }); nextStep(); }}
                                                className={`flex items-center justify-between p-6 rounded-lg border transition-all text-left ${draftItem.variation === v.value ? 'bg-primary/20 border-primary' : 'bg-white/5 border-white/10 hover:border-white/30'}`}
                                            >
                                                <span className="text-white font-montserrat font-medium">{v.label}</span>
                                                <div className={`w-6 h-6 rounded-full border flex items-center justify-center ${draftItem.variation === v.value ? 'border-accent bg-accent/20' : 'border-white/20'}`}>
                                                    {draftItem.variation === v.value && <div className="w-2.5 h-2.5 bg-accent rounded-full" />}
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {currentStep === "size" && (
                                <div className="space-y-8">
                                    <div className="text-center mb-10">
                                        <h3 className="text-3xl font-header text-white uppercase tracking-tighter mb-2">Select Size</h3>
                                        <p className="text-gray-500 text-sm font-montserrat">Choose a standard size or specify custom dimensions.</p>
                                    </div>
                                    <div className="flex flex-col gap-3">
                                        {selectedServiceData.sizes.map((s) => (
                                            <button
                                                key={s.value}
                                                onClick={() => { updateDraft({ size: s.value }); if (s.value !== "custom") nextStep(); }}
                                                className={`flex items-center justify-between p-6 rounded-lg border transition-all text-left ${draftItem.size === s.value ? 'bg-primary/20 border-primary' : 'bg-white/5 border-white/10 hover:border-white/30'}`}
                                            >
                                                <span className="text-white font-montserrat font-medium">{s.label}</span>
                                                <div className={`w-6 h-6 rounded-full border flex items-center justify-center ${draftItem.size === s.value ? 'border-accent bg-accent/20' : 'border-white/20'}`}>
                                                    {draftItem.size === s.value && <div className="w-2.5 h-2.5 bg-accent rounded-full" />}
                                                </div>
                                            </button>
                                        ))}

                                        {selectedServiceData.has_custom_size && (
                                            <button
                                                onClick={() => updateDraft({ size: "custom" })}
                                                className={`flex items-center justify-between p-6 rounded-lg border transition-all text-left ${draftItem.size === "custom" ? 'bg-primary/20 border-primary' : 'bg-white/5 border-white/10 hover:border-white/30'}`}
                                            >
                                                <span className="text-white font-montserrat font-medium">Custom dimensions / Special size</span>
                                                <div className={`w-6 h-6 rounded-full border flex items-center justify-center ${draftItem.size === "custom" ? 'border-accent bg-accent/20' : 'border-white/20'}`}>
                                                    {draftItem.size === "custom" && <div className="w-2.5 h-2.5 bg-accent rounded-full" />}
                                                </div>
                                            </button>
                                        )}

                                        {draftItem.size === "custom" && (
                                            <motion.div 
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                className="mt-4 p-6 bg-accent/5 border border-accent/20 rounded-lg flex flex-col gap-4"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className="flex flex-col gap-1 flex-1">
                                                        <label className="text-[10px] font-black uppercase text-accent tracking-widest">Width (mm)</label>
                                                        <input 
                                                            type="text" 
                                                            placeholder="e.g. 1000"
                                                            className="p-3 bg-black border border-white/10 rounded focus:border-accent text-white outline-none"
                                                            value={draftItem.customWidth}
                                                            onChange={(e) => updateDraft({ customWidth: e.target.value })}
                                                        />
                                                    </div>
                                                    <div className="flex flex-col gap-1 flex-1">
                                                        <label className="text-[10px] font-black uppercase text-accent tracking-widest">Height (mm)</label>
                                                        <input 
                                                            type="text" 
                                                            placeholder="e.g. 500"
                                                            className="p-3 bg-black border border-white/10 rounded focus:border-accent text-white outline-none"
                                                            value={draftItem.customHeight}
                                                            onChange={(e) => updateDraft({ customHeight: e.target.value })}
                                                        />
                                                    </div>
                                                </div>
                                                <button 
                                                    onClick={nextStep}
                                                    disabled={!draftItem.customWidth || !draftItem.customHeight}
                                                    className="btn-primary w-full py-3 text-xs"
                                                >
                                                    Confirm Dimensions
                                                </button>
                                            </motion.div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {currentStep === "details" && (
                                <div className="space-y-8">
                                    <div className="text-center mb-10">
                                        <h3 className="text-3xl font-header text-white uppercase tracking-tighter mb-2">Final Details</h3>
                                        <p className="text-gray-500 text-sm font-montserrat">Any special requirements or instructions for this item?</p>
                                    </div>
                                    <div className="space-y-6">
                                        <textarea
                                            placeholder="Example: Need it applied to a brick wall. Include our company logo in the center..."
                                            className="w-full h-32 p-6 bg-white/5 border border-white/10 rounded-lg focus:border-accent text-white outline-none font-montserrat text-sm resize-none"
                                            value={draftItem.details}
                                            onChange={(e) => updateDraft({ details: e.target.value })}
                                        />
                                        
                                        <div className="flex flex-col gap-2">
                                            <label className="text-[10px] font-black uppercase text-accent tracking-widest">Attach File (Optional)</label>
                                              <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-lg group hover:border-accent/50 transition-all">
                                                <input 
                                                    type="file" 
                                                    id="file-upload"
                                                    disabled={isUploading}
                                                    className="hidden"
                                                    onChange={(e) => {
                                                        const file = e.target.files?.[0];
                                                        if (file) uploadQuoteFile(file);
                                                    }}
                                                />
                                                <label htmlFor="file-upload" className={`flex items-center gap-2 text-xs transition-colors ${isUploading ? 'text-gray-600' : 'cursor-pointer text-gray-400 hover:text-white'}`}>
                                                    {isUploading ? <Loader2 className="animate-spin w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                                    {isUploading ? "Syncing to Cloud..." : (draftItem.file ? `Change File: ${draftItem.file.name}` : "Upload logo / reference image")}
                                                </label>
                                                {draftItem.file && (
                                                    <button 
                                                        onClick={() => updateDraft({ file: undefined })}
                                                        className="text-primary hover:text-white text-[10px] font-bold uppercase"
                                                    >
                                                        Remove
                                                    </button>
                                                )}
                                            </div>
                                        </div>

                                        <div className="bg-white/5 p-6 rounded-lg border border-white/10">
                                            <h4 className="text-[10px] font-black uppercase tracking-widest text-accent mb-4 text-center">Summary of Chosen Options</h4>
                                            <div className="grid grid-cols-2 gap-4 text-[11px] text-center">
                                                <div className="text-gray-500">Service: <span className="text-white">{selectedServiceData.title}</span></div>
                                                <div className="text-gray-500">Type: <span className="text-white">{selectedServiceData.types.find(t => t.value === draftItem.type)?.label}</span></div>
                                                <div className="text-gray-500">Variation: <span className="text-white">{selectedServiceData.variations.find(v => v.value === draftItem.variation)?.label}</span></div>
                                                <div className="text-gray-500">Size: <span className="text-white">{draftItem.size === "custom" ? `${draftItem.customWidth}x${draftItem.customHeight}mm` : selectedServiceData.sizes.find(s => s.value === draftItem.size)?.label}</span></div>
                                            </div>
                                        </div>

                                        <button 
                                            onClick={addToQuote}
                                            className="btn-primary w-full py-6 text-xl flex items-center justify-center gap-4 group shadow-[0_20px_40px_rgba(178,34,34,0.3)]"
                                        >
                                            <Plus className="w-6 h-6" />
                                            <span>{draftItem.id ? "Update Product in Quote" : "Add to Quote Bundle"}</span>
                                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                    )}
                </div>

                {/* Footer Navigation & Summary List */}
                <div className="p-6 bg-black border-t border-white/10">
                    <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-center">
                        {/* Control Buttons */}
                        <div className="flex-shrink-0 flex items-center gap-4">
                            {currentStep !== "service" && (
                                <button 
                                    onClick={prevStep}
                                    className="px-6 py-3 border border-white/20 rounded hover:bg-white/5 text-xs text-white uppercase tracking-widest transition-all"
                                >
                                    Back
                                </button>
                            )}
                        </div>

                        {/* List of Added Items */}
                        <div className="flex-grow flex flex-col gap-4 w-full">
                            <div className="flex justify-between items-center">
                                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Items in Bundle ({items.length})</h4>
                                {errors.items && <span className="text-[10px] text-primary font-bold animate-pulse">{errors.items}</span>}
                            </div>
                            
                            <div className="flex flex-wrap gap-2 max-h-[100px] overflow-y-auto pr-2 custom-scrollbar">
                                {items.length === 0 ? (
                                    <div className="text-[10px] text-gray-600 italic">No products added yet... Use the steps above.</div>
                                ) : (
                                    items.map((item) => {
                                        const svc = services.find(s => s.id === item.serviceId);
                                        const typeLabel = svc?.types.find(t => t.value === item.type)?.label || item.type;
                                        const varLabel = svc?.variations.find(v => v.value === item.variation)?.label || item.variation;
                                        
                                        return (
                                            <div key={item.id} className="group/item flex items-center gap-2">
                                                <button 
                                                    onClick={() => editItem(item)}
                                                    className="bg-white/5 border border-white/10 px-3 py-2 rounded flex items-center gap-3 hover:border-accent hover:bg-accent/5 transition-all text-left"
                                                >
                                                    <div className="flex flex-col">
                                                        <span className="text-[11px] text-white font-montserrat uppercase tracking-wider font-bold">{svc?.title}</span>
                                                        <span className="text-[9px] text-gray-500 group-hover/item:text-accent transition-colors">
                                                            {typeLabel} • {varLabel}
                                                        </span>
                                                        {item.file && <span className="text-[8px] text-accent mt-0.5">📎 {item.file.name}</span>}
                                                    </div>
                                                </button>
                                                <button 
                                                    onClick={() => removeItem(item.id)} 
                                                    className="text-gray-600 hover:text-primary transition-colors p-2"
                                                    title="Remove item"
                                                >
                                                    <X size={14} />
                                                </button>
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </div>

                        {/* Submit Section */}
                        <div className="flex-shrink-0 flex flex-col gap-4 min-w-[300px] w-full md:w-auto">
                            {/* Personal Info Miniform - Only shown when items > 0 */}
                            {items.length > 0 && (
                                <div className="grid grid-cols-2 gap-2">
                                    <input 
                                        type="text" 
                                        required
                                        placeholder="Your Name *"
                                        className={`p-2 bg-white/5 border ${errors.name ? 'border-primary' : 'border-white/10'} rounded text-xs text-white outline-none focus:border-accent transition-all`}
                                        value={personalInfo.name}
                                        onChange={(e) => setPersonalInfo({...personalInfo, name: e.target.value})}
                                    />
                                    <input 
                                        type="tel" 
                                        required
                                        placeholder="Phone Number *"
                                        className={`p-2 bg-white/5 border ${errors.phone ? 'border-primary' : 'border-white/10'} rounded text-xs text-white outline-none focus:border-accent transition-all`}
                                        value={personalInfo.phone}
                                        onChange={(e) => setPersonalInfo({...personalInfo, phone: e.target.value})}
                                    />
                                </div>
                            )}

                            {errors.submit && (
                                <div className="p-3 bg-primary/10 border border-primary/20 rounded text-[10px] text-primary text-center font-bold animate-shake uppercase tracking-widest">
                                    {errors.submit}
                                </div>
                            )}

                            <button 
                                onClick={handleSubmit}
                                disabled={isSubmitting || items.length === 0}
                                className={`w-full py-4 text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-3 rounded transition-all ${items.length > 0 ? 'bg-accent text-white hover:bg-white hover:text-black shadow-[0_10px_30px_rgba(255,165,0,0.2)]' : 'bg-white/5 text-gray-600 cursor-not-allowed'}`}
                            >
                                <MessageSquare size={18} />
                                {isSubmitting ? "Sending..." : "Submit Quote Request"}
                            </button>
                        </div>
                    </div>
                </div>
            </>
        )}
    </div>
  );
};

const QuoteModal = () => {
  const { isQuoteModalOpen, closeQuoteModal, selectedService } = useModal();

  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    if (isQuoteModalOpen) {
      document.body.style.overflow = 'hidden';
      fetch('/api/services')
        .then(res => res.json())
        .then(data => setServices(data))
        .catch(err => console.error("Error fetching services:", err));

      // Push state to history to enable back button closure
      window.history.pushState({ modal: 'quote' }, '');
      
      const handlePopState = () => {
        closeQuoteModal();
      };

      window.addEventListener('popstate', handlePopState);
      
      return () => {
        window.removeEventListener('popstate', handlePopState);
        document.body.style.overflow = 'unset';
      };
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isQuoteModalOpen, closeQuoteModal]);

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
            className="relative w-full max-w-5xl bg-black border border-white/10 rounded-2xl shadow-[0_0_100px_rgba(178,34,34,0.3)] overflow-hidden my-auto"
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
                        <h2 className="text-3xl md:text-4xl font-header text-white uppercase tracking-tighter">Precision Quote Request</h2>
                    </div>
                    <button 
                        onClick={closeQuoteModal}
                        className="p-3 hover:bg-white/10 rounded-full transition-all text-white border border-white/10 hover:border-white/30"
                    >
                        <X size={24} />
                    </button>
                </div>
            </div>

            <QuoteFormInternal 
                key={isQuoteModalOpen ? selectedService || 'open' : 'closed'} 
                selectedService={selectedService} 
                closeQuoteModal={closeQuoteModal} 
                services={services}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default QuoteModal;

