"use client";

import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { Search, Upload, HelpCircle } from 'lucide-react';

// Curated list of relevant icons for signage/branding
const CURATED_ICONS = [
  // --- Safety & Directional ---
  "AlertTriangle", "AlertCircle", "Info", "HelpCircle", "Ban", "Hand",
  "ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown", "ArrowUpRight", "ArrowDownRight",
  "Triangle", "Circle", "Square", "RectangleVertical", "RectangleHorizontal",
  "Construction", "Footprints", "ParkingSquare",
  
  // --- Branding & Identity ---
  "Shield", "Star", "Award", "BadgeCheck", "Flag", "Bookmark", "Stamp", "Tv",
  
  // --- Logistics & Speed ---
  "Truck", "VenetianMask", "Zap", "Timer", "Rocket", "Plane", "Ship", "Globe",
  
  // --- Technical & Manufacturing ---
  "Layers", "Maximize", "Minimize", "Cpu", "HardDrive", "Database", "Box", "Package",
  "Wrench", "Hammer", "HardHat", "Ruler", "Compass", "Scissors", "Paintbrush", "Pipette",
  "Droplets", "Table", "Grid", "Layout", "Columns", "Rows",
  
  // --- Business & Services ---
  "Briefcase", "ShoppingBag", "ShoppingCart", "Tag", "Ticket", "CreditCard", "Wallet",
  "Building", "Store", "Factory", "Warehouse", "Map", "MapPin",
  "Phone", "Mail", "MessageCircle", "MessageSquare", "Languages", "Users",
  "Presentation", "BarChart", "LineChart", "PieChart", "Activity",
  
  // --- Lifestyle & Leisure ---
  "Shirt", "Camera", "Coffee", "Utensils", "GlassWater", "Wine", "Pizza", "Heart",
  "Sun", "Moon", "Cloud", "Umbrella", "Smile", "Leaf", "Flower2", "Trees",
  
  // --- System & Actions ---
  "Search", "Settings", "Settings2", "Filter", "Sliders", "Lock", "Unlock", "Eye", 
  "Edit", "Edit2", "Save", "Trash2", "X", "Check", "Plus", "Minus", "Hash",
  "ExternalLink", "Link", "Share", "Share2", "Download", "Upload", "RefreshCw",
  "ChevronRight", "ChevronLeft", "ChevronUp", "ChevronDown"
];

interface IconPickerProps {
  value: string; // Current icon name
  onChange: (name: string) => void;
  onUploadToggle: () => void;
}

export default function IconPicker({ value, onChange, onUploadToggle }: IconPickerProps) {
  const [search, setSearch] = useState("");

  const filteredIcons = CURATED_ICONS.filter(name => 
    name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4 font-montserrat">
      <div className="flex justify-between items-center bg-black/40 border border-white/5 p-2 rounded-lg">
        <div className="flex items-center gap-2 flex-1 px-3">
          <Search size={14} className="text-gray-600" />
          <input 
            type="text" 
            placeholder="Search icons..."
            className="bg-transparent border-none text-xs outline-none text-white w-full h-8"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button 
          onClick={onUploadToggle}
          className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-primary transition-all border border-white/5"
        >
          <Upload size={12} /> Custom SVG
        </button>
      </div>

      <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-2 max-h-48 overflow-y-auto custom-scrollbar pr-2 p-2">
        {filteredIcons.map((name) => {
          // Robust dynamic lookup
          //@ts-expect-error - dynamic access
          const IconComponent = Icons[name] || HelpCircle;

          return (
            <button
              key={name}
              onClick={() => onChange(name)}
              className={`p-3 rounded-lg border transition-all flex items-center justify-center hover:bg-white/5 ${value === name ? 'bg-primary/20 border-primary text-primary' : 'bg-transparent border-white/5 text-gray-400 hover:border-white/20'}`}
              title={name}
            >
              {/* Explicit dimensions and stroke to prevent collapse/dots issue */}
              <IconComponent 
                size={18} 
                strokeWidth={2} 
                color="currentColor"
                style={{ width: '18px', height: '18px', display: 'block' }} 
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
