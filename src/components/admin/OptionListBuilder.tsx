"use client";

import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface Option {
  label: string;
  value: string;
}

interface OptionListBuilderProps {
  title: string;
  options: Option[];
  onChange: (options: Option[]) => void;
  accentColor?: string;
}

export default function OptionListBuilder({ title, options = [], onChange, accentColor = "primary" }: OptionListBuilderProps) {
  const addOption = () => {
    onChange([...options, { label: "", value: "" }]);
  };

  const updateOption = (index: number, label: string) => {
    const newOptions = [...options];
    const slug = label
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
    
    newOptions[index] = { label, value: slug };
    onChange(newOptions);
  };

  const removeOption = (index: number) => {
    onChange(options.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">{title}</label>
        <button 
          onClick={addOption}
          className={`text-[10px] font-bold uppercase tracking-widest text-${accentColor} hover:brightness-125 flex items-center gap-1 transition-all`}
        >
          <Plus size={12} /> Add Row
        </button>
      </div>

      <div className="space-y-2">
        {options.map((opt, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 group"
          >
            <div className="flex-1">
              <input 
                type="text" 
                placeholder={`Enter ${title.toLowerCase()}`}
                className="w-full bg-black/40 border border-white/5 p-3 rounded-xl text-xs outline-none focus:border-primary/40 text-white font-medium transition-all"
                value={opt.label}
                onChange={(e) => updateOption(idx, e.target.value)}
              />
            </div>
            <button 
              onClick={() => removeOption(idx)}
              className="p-3 text-gray-600 hover:text-primary transition-colors opacity-0 group-hover:opacity-100 bg-white/5 rounded-xl border border-white/5"
            >
              <Trash2 size={14} />
            </button>
          </motion.div>
        ))}

        {options.length === 0 && (
          <div className="py-4 border border-dashed border-white/5 rounded text-center text-gray-600 text-[10px] uppercase tracking-widest">
            No {title.toLowerCase()} added
          </div>
        )}
      </div>
    </div>
  );
}
