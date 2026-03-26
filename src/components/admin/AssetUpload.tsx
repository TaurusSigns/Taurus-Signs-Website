"use client";

import React, { useState, useRef } from 'react';
import { Upload, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import Image from 'next/image';

interface AssetUploadProps {
  label: string;
  value: string;
  onUpload: (url: string) => void;
  folder: 'images' | 'icons';
  accept?: string;
  isSVG?: boolean;
}

export default function AssetUpload({ label, value, onUpload, folder, accept = "image/*", isSVG = false }: AssetUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sanitizeSVG = (svgContent: string): string => {
    // Basic sanitization for SVGs
    // Removes scripts, event handlers, and common XSS vectors
    return svgContent
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
      .replace(/on\w+="[^"]*"/gi, "")
      .replace(/on\w+='[^']*'/gi, "")
      .replace(/on\w+=\S+/gi, "")
      .replace(/href="javascript:[^"]*"/gi, "")
      .replace(/xlink:href="javascript:[^"]*"/gi, "");
  };

  const uploadFile = async (file: File) => {
    setUploading(true);
    setError(null);

    try {
      let fileToUpload = file;

      // Sanitize if it's an SVG
      if (isSVG && file.type === "image/svg+xml") {
        const content = await file.text();
        const sanitized = sanitizeSVG(content);
        fileToUpload = new File([sanitized], file.name, { type: "image/svg+xml" });
      }

      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2, 11)}.${fileExt}`;
      const filePath = `${folder}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('assets')
        .upload(filePath, fileToUpload);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('assets')
        .getPublicUrl(filePath);

      onUpload(publicUrl);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to upload");
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) {
      uploadFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="space-y-3">
      <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">{label}</label>
      
      <div 
        className={`relative group border-2 border-dashed rounded-xl transition-all h-32 flex flex-col items-center justify-center p-4 text-center cursor-pointer ${dragActive ? 'border-primary bg-primary/5' : 'border-white/5 hover:border-white/10 bg-black/40'}`}
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input 
          ref={fileInputRef}
          type="file" 
          className="hidden" 
          accept={accept}
          onChange={(e) => e.target.files?.[0] && uploadFile(e.target.files[0])}
        />

        {value ? (
          <div className="absolute inset-0 p-4 flex items-center justify-center bg-black/80 rounded-xl group-hover:bg-black/90 transition-all overflow-hidden">
             {isSVG ? (
               <Image 
                 src={value} 
                 width={48} 
                 height={48} 
                 className="h-full w-auto object-contain filter invert brightness-200" 
                 alt="Icon Preview" 
                 unoptimized
               />
             ) : (
               <div className="relative h-full w-full">
                 <Image src={value} alt="Preview" fill className="object-contain" />
               </div>
             )}
             <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
               <div className="bg-white/10 p-4 rounded-full backdrop-blur-md border border-white/20">
                 <Upload size={20} className="text-white" />
               </div>
             </div>
          </div>
        ) : (
          <>
            {uploading ? (
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                <span className="text-[10px] uppercase font-bold text-gray-400">Uploading...</span>
              </div>
            ) : (
              <>
                <Upload size={24} className="text-gray-600 mb-2 group-hover:text-primary transition-colors" />
                <span className="text-[10px] uppercase font-bold text-gray-500 tracking-widest leading-normal">Drag & Drop or Click to Upload</span>
              </>
            )}
          </>
        )}

        {error && (
          <div className="absolute -bottom-6 left-0 right-0 flex items-center justify-center gap-1 text-[10px] text-primary font-bold">
            <AlertCircle size={10} /> {error}
          </div>
        )}
      </div>
    </div>
  );
}
