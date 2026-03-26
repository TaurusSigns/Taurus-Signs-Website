import React from "react";
import { Shield, Truck, Zap, AlertTriangle, Hash, Flag, Maximize, FileText, Star, Shirt, Layers } from "lucide-react";

export interface ServiceOption {
  label: string;
  value: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType; // Lucide icon
  image: string;
  types: ServiceOption[];
  variations: ServiceOption[];
  sizes: ServiceOption[];
  hasCustomSize?: boolean;
}

export const services: Service[] = [
  {
    id: "industrial",
    title: "Industrial & Rigid Signage",
    description: "Durable Chromadek (Steel) and ACM (Aluminum Composite) for outdoor and warehouse signage.",
    icon: Shield,
    image: "/images/Industrial Signage.png",
    types: [
      { label: "Chromadek (Epoxy Coated Steel)", value: "chromadek" },
      { label: "ACM / C-Bond (Premium Aluminum Composite)", value: "acm" },
      { label: "Correx (Lightweight Fluted Plastic)", value: "correx" },
      { label: "PVC Rigid (Semi-Flexible Foam)", value: "pvc" },
    ],
    variations: [
      { label: "Flat Sheet (Direct Fix)", value: "flat" },
      { label: "Mounted on Square Tubing Frame", value: "frame" },
      { label: "Double-Sided on Poles", value: "poles" },
      { label: "Folded edges (Tray Sign)", value: "tray" },
    ],
    sizes: [
      { label: "Standard Sheet (2450mm x 1225mm)", value: "2450x1225" },
      { label: "Half Sheet (1225mm x 1225mm)", value: "1225x1225" },
      { label: "Large Format (3000mm x 1225mm)", value: "3000x1225" },
      { label: "Small / A-Frame Size (600mm x 900mm)", value: "600x900" },
      { label: "Custom Dimensions", value: "custom" },
    ],
    hasCustomSize: true,
  },
  {
    id: "fleet",
    title: "Vehicle & Fleet Branding",
    description: "Door decals, full wraps, and magnetic signs using premium South African vinyl standards.",
    icon: Truck,
    image: "/images/Fleet Branding.png",
    types: [
      { label: "Door & Tailgate Decals (Simple Branding)", value: "decals" },
      { label: "Partial Wrap (Half Vehicle)", value: "partial" },
      { label: "Full Wrap (Color Change or Printed)", value: "full" },
      { label: "Magnetic Signs (Removable)", value: "magnets" },
      { label: "Contravision (One-way Vision on Windows)", value: "window" },
    ],
    variations: [
      { label: "Standard Polymeric Vinyl (5-7 Years)", value: "polymeric" },
      { label: "Premium Cast Wrap Vinyl (9-12 Years)", value: "cast" },
      { label: "Reflective Vinyl (High Visibility)", value: "reflective" },
      { label: "Matte Finish", value: "matte" },
    ],
    sizes: [
      { label: "Small / Hatchback / Sedan", value: "car" },
      { label: "Bakkie / SUV", value: "bakkie" },
      { label: "Panel Van / Transit", value: "van" },
      { label: "Truck / Trailer", value: "truck" },
      { label: "Specific Fleet Dimensions", value: "custom" },
    ],
    hasCustomSize: true,
  },
  {
    id: "illuminated",
    title: "Illuminated & 3D Fabrication",
    description: "Premium back-lit lightboxes and 3D laser-cut lettering for high-impact branding.",
    icon: Zap,
    image: "/images/Illuminated & 3D.png",
    types: [
      { label: "Fabricated 3D Acrylic Letters", value: "3d-acrylic" },
      { label: "3D Stainless Steel Letters", value: "3d-steel" },
      { label: "LED Backlit Lightbox", value: "lightbox" },
      { label: "Neon Flex Signs", value: "neon" },
      { label: "Vista System (Modular Directional)", value: "vista" },
    ],
    variations: [
      { label: "Halo Effect (Back-lit)", value: "halo" },
      { label: "Face-lit (Front Illumination)", value: "face" },
      { label: "Non-Illuminated (Solid 3D)", value: "solid" },
      { label: "Aluminum Extrusion (For Lightboxes)", value: "extrusion" },
    ],
    sizes: [
      { label: "Small (Up to 500mm)", value: "small" },
      { label: "Medium (500mm - 1200mm)", value: "medium" },
      { label: "Large (Building Scale)", value: "large" },
      { label: "Custom Size", value: "custom" },
    ],
    hasCustomSize: true,
  },
  {
    id: "safety",
    title: "Health & Safety (SABS)",
    description: "SANS 1186-1 compliant symbolic safety signs for industrial and commercial use.",
    icon: AlertTriangle,
    image: "/images/Health & Safety.png",
    types: [
      { label: "Mandatory (Blue/White - Required Action)", value: "mandatory" },
      { label: "Warning (Yellow/Black - Potential Hazard)", value: "warning" },
      { label: "Prohibitory (Red/White - No Entry/Smoking)", value: "prohibitory" },
      { label: "Fire Equipment (Red/Signage - Extinguishers)", value: "fire" },
      { label: "Emergency / Safe Area (Green/White)", value: "emergency" },
    ],
    variations: [
      { label: "ABS Plastic (Outdoor Durable)", value: "abs" },
      { label: "Chromadek (High Durability Steel)", value: "chromadek" },
      { label: "Vinyl Sticker Only", value: "vinyl" },
      { label: "Photoluminescent (Glow in the dark)", value: "glow" },
    ],
    sizes: [
      { label: "Standard (190mm x 190mm)", value: "190x190" },
      { label: "Standard (290mm x 290mm)", value: "290x290" },
      { label: "Standard (440mm x 440mm)", value: "440x440" },
      { label: "Directional (150mm x 300mm)", value: "150x300" },
      { label: "SANS Evacuation Plan (A3/A2 Size)", value: "custom" },
    ],
    hasCustomSize: true,
  },
  {
    id: "plates",
    title: "Express Number Plates",
    description: "SABS-approved acrylic and aluminum number plates pressed while you wait.",
    icon: Hash,
    image: "/images/Express Numberplates.png",
    types: [
      { label: "High-Gloss Acrylic (SABS)", value: "acrylic" },
      { label: "Aluminum (Embossed SABS)", value: "aluminum" },
    ],
    variations: [
      { label: "White (Front/Standard)", value: "white" },
      { label: "Yellow (Rear/Standard)", value: "yellow" },
    ],
    sizes: [
      { label: "Standard (520mm x 113mm)", value: "standard" },
      { label: "Square (250mm x 205mm)", value: "square" },
      { label: "Motorcycle (190mm x 230mm)", value: "motorcycle" },
      { label: "Caravan (250mm x 165mm)", value: "caravan" },
    ],
    hasCustomSize: false,
  },
  {
    id: "window",
    title: "Window Graphics & Frosting",
    description: "Professional sandblast frosting and promotional window branding.",
    icon: Layers,
    image: "/images/Window Graphics.png",
    types: [
      { label: "Sandblast / Frosting (Privacy)", value: "frosting" },
      { label: "Contra Vision (One-way perforated)", value: "contravision" },
      { label: "Vinyl Cut Lettering", value: "cut-out" },
      { label: "Full Color Window Prints", value: "prints" },
    ],
    variations: [
      { label: "Standard Frosting", value: "std-frost" },
      { label: "Pattern Cut Frosting", value: "cut-frost" },
      { label: "Block-out Vinyl (Total Privacy)", value: "blockout" },
    ],
    sizes: [
      { label: "Custom Dimensions", value: "custom" },
    ],
    hasCustomSize: true,
  },
  {
    id: "outdoor",
    title: "Outdoor Branding & Flags",
    description: "Events branding including telescopics, gazebos, and sharkfin flags.",
    icon: Flag,
    image: "/images/Outdoor Media.png",
    types: [
      { label: "Telescopic Flags", value: "telescopic" },
      { label: "Sharkfin Flags", value: "sharkfin" },
      { label: "Branded Gazebo (3m x 3m)", value: "gazebo" },
      { label: "Banner Walls", value: "walls" },
      { label: "Pop-up Banners", value: "pop-up" },
    ],
    variations: [
      { label: "Single-Sided Print", value: "single" },
      { label: "Double-Sided Print", value: "double" },
      { label: "Standard Ground Spike", value: "spike" },
      { label: "Cross Base with Water Bag", value: "base" },
    ],
    sizes: [
      { label: "2m Height / Small", value: "2m" },
      { label: "3m Height / Medium", value: "3m" },
      { label: "4m Height / Large", value: "4m" },
      { label: "Custom Package", value: "custom" },
    ],
    hasCustomSize: true,
  },
  {
    id: "banners",
    title: "Banners & Display Stands",
    description: "Large format PVC banners and retractable exhibition roll-up stands.",
    icon: Maximize,
    image: "/images/Large Format Banners.png",
    types: [
      { label: "Standard PVC Banner", value: "pvc" },
      { label: "Mesh Banner (For High Wind)", value: "mesh" },
      { label: "Roll-up / Pull-up Banner", value: "rollup" },
      { label: "X-Frame Banner", value: "x-frame" },
    ],
    variations: [
      { label: "With Eyelets (Standard)", value: "eyelets" },
      { label: "With Hem & Rope", value: "rope" },
      { label: "Economy Stand", value: "economy" },
      { label: "Executive Stand (Heavy Base)", value: "executive" },
    ],
    sizes: [
      { label: "Standard Roll-up (850mm x 2000mm)", value: "std-rollup" },
      { label: "Standard A-Size (e.g. 2m x 1m)", value: "2x1" },
      { label: "Over-sized (3m x 1m +)", value: "large" },
      { label: "Custom Dimensions", value: "custom" },
    ],
    hasCustomSize: true,
  },
  {
    id: "stationery",
    title: "Business Stationery & Print",
    description: "Premium business cards, flyers, and corporate folders for professional branding.",
    icon: FileText,
    image: "/images/Business Stationery.png",
    types: [
      { label: "Business Cards (Standard 90x50mm)", value: "biz-cards" },
      { label: "Flyers (A5/A6 Promotions)", value: "flyers" },
      { label: "Corporate Folders (A4)", value: "folders" },
      { label: "Letterheads & Invoices", value: "letterheads" },
      { label: "Brochures / Catalogues", value: "brochures" },
    ],
    variations: [
      { label: "Standard 350gsm Matte", value: "matte" },
      { label: "350gsm with Gloss Lamination", value: "gloss" },
      { label: "Velvet Touch Finish", value: "velvet" },
      { label: "Spot UV / Foiling", value: "uv" },
    ],
    sizes: [
      { label: "Standard Business Card (90mm x 50mm)", value: "biz-size" },
      { label: "A5 (148mm x 210mm)", value: "a5" },
      { label: "A4 (210mm x 297mm)", value: "a4" },
      { label: "Custom Print Run", value: "custom" },
    ],
    hasCustomSize: true,
  },
  {
    id: "event",
    title: "Event & Decor Signage",
    description: "Personalized wedding boards, photo props, and large event seating plans.",
    icon: Star,
    image: "/images/Event Signage.png",
    types: [
      { label: "Welcome Boards (Wedding/Party)", value: "welcome" },
      { label: "Seating Plans (Large Display)", value: "seating" },
      { label: "Custom Name Cut-outs (Acrylic/Wood)", value: "names" },
      { label: "Photo Booth Props", value: "props" },
    ],
    variations: [
      { label: "White Foam Board (5mm)", value: "foam" },
      { label: "Clear Acrylic (Glass-look)", value: "acrylic" },
      { label: "Natural MDF Wood", value: "wood" },
      { label: "Vinyl Sticker on Rigid Board", value: "sticker-board" },
    ],
    sizes: [
      { label: "Standard A1 (594mm x 841mm)", value: "a1" },
      { label: "Standard A2 (420mm x 594mm)", value: "a2" },
      { label: "Table Top (A4 / A5)", value: "small" },
      { label: "Custom Dimension", value: "custom" },
    ],
    hasCustomSize: true,
  },
  {
    id: "apparel",
    title: "Apparel & Branded Gifting",
    description: "Custom branded t-shirts, hoodies, and personalized mugs using HTV and sublimation.",
    icon: Shirt,
    image: "/images/Apparel & Gifting.png",
    types: [
      { label: "T-Shirts (Crew Neck)", value: "tshirt" },
      { label: "Hoodies & Sweaters", value: "hoodie" },
      { label: "Branded Caps", value: "cap" },
      { label: "Personalized Mugs", value: "mug" },
      { label: "Corporate Workwear / Overalls", value: "workwear" },
    ],
    variations: [
      { label: "Heat Transfer Vinyl (Standard)", value: "htv" },
      { label: "Sublimation (Full Color for Mugs/Polyester)", value: "sublimation" },
      { label: "Screen Printing (For Bulk Orders)", value: "screen" },
      { label: "Embroidery (Premium)", value: "embroidery" },
    ],
    sizes: [
      { label: "Adult (S, M, L, XL, XXL)", value: "adult" },
      { label: "Kiddies (Various Ages)", value: "kids" },
      { label: "Mixed / Specific Sizes", value: "custom" },
      { label: "Standard One-Size (Caps/Mugs)", value: "standard" },
    ],
    hasCustomSize: false,
  },
];
