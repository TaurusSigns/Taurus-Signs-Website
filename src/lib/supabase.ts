import { createClient } from '@supabase/supabase-js';

// Provide fallback values during build time to prevent "supabaseUrl is required" errors in CI/CD
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Service = {
  id: string;
  title: string;
  description: string;
  image_url: string;
};
