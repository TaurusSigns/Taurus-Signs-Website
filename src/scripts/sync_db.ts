
import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';
import { services } from '../data/services';

// Manual env loading
const envPath = path.resolve(process.cwd(), '.env.local');
const envContent = fs.readFileSync(envPath, 'utf8');
envContent.split('\n').forEach(line => {
  const [key, value] = line.split('=');
  if (key && value) {
    process.env[key.trim()] = value.trim().replace(/^"|"$/g, '');
  }
});

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function sync() {
  console.log('--- Starting Database Restoration ---');
  
  // 1. Prepare data
  const processedServices = services.map(s => ({
    id: s.id,
    title: s.title,
    description: s.description,
    icon_name: (s.icon as { displayName?: string; name?: string }).displayName || (s.icon as { displayName?: string; name?: string }).name || 'Shield',
    image_url: s.image,
    types: s.types,
    variations: s.variations,
    sizes: s.sizes,
    has_custom_size: s.hasCustomSize || false,
    updated_at: new Date().toISOString()
  }));

  console.log(`Prepared ${processedServices.length} original services.`);

  // 2. Clear table
  console.log('Cleaning existing services...');
  const { error: deleteError } = await supabase.from('services').delete().neq('id', 'temp-id-to-allow-delete-all');
  if (deleteError) {
    console.error('Error clearing table:', deleteError.message);
    return;
  }

  // 3. Insert fresh data
  console.log('Inserting original records...');
  const { data, error: insertError } = await supabase.from('services').insert(processedServices).select();
  
  if (insertError) {
    console.error('Error inserting records:', insertError.message);
    return;
  }

  console.log('Successfully restored services table.');
  console.log(`Inserted ${data.length} records.`);
  console.log('--- Restoration Complete ---');
}

sync();
