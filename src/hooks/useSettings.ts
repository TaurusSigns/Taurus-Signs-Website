"use client";

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export interface CompanySettings {
  contact_email: string;
  quote_recipient_email: string;
  phone_landline: string;
  phone_whatsapp: string;
  address_physical: string;
  facebook_url: string;
  about_text?: string;
  about_image_url?: string;
  about_subtitle?: string;
  about_title_top?: string;
  about_title_bottom?: string;
  show_about_badge?: boolean;
}

export function useSettings() {
  const [settings, setSettings] = useState<CompanySettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSettings() {
      try {
        const { data } = await supabase
          .from('settings')
          .select('*')
          .single();
        
        if (data) setSettings(data);
      } catch {
        console.error('Error fetching settings');
      } finally {
        setLoading(false);
      }
    }

    fetchSettings();
  }, []);

  return { settings, loading };
}
