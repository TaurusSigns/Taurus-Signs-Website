"use client";

import { MessageCircle } from "lucide-react";

import { formatWhatsAppNumber } from "@/lib/phoneUtils";
import { useSettings } from "@/hooks/useSettings";

const WhatsAppButton = () => {
  const { settings, loading } = useSettings();
  
  if (loading || !settings) return null;

  const phoneNumber = formatWhatsAppNumber(settings.phone_whatsapp);
  const message = "Hi Taurus Signs, I would like to inquire about your signage services.";
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all group flex items-center justify-center"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle size={28} className="fill-current" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-3 transition-all duration-500 ease-in-out whitespace-nowrap font-bold">
        Chat with us
      </span>
    </a>
  );
};

export default WhatsAppButton;
