import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type ServiceOption = {
  label: string;
  value: string;
};

export type Service = {
  id: string;
  title: string;
  description: string;
  icon_name: string;
  custom_icon_url?: string;
  image_url: string;
  types: ServiceOption[];
  variations: ServiceOption[];
  sizes: ServiceOption[];
  has_custom_size: boolean;
};
