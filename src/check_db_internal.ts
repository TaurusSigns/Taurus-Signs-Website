
import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';

// Manual env loading because tsx doesn't load .env.local by default
const envPath = path.resolve(process.cwd(), '.env.local');
const envContent = fs.readFileSync(envPath, 'utf8');
envContent.split('\n').forEach(line => {
  const [key, value] = line.split('=');
  if (key && value) {
    process.env[key.trim()] = value.trim().replace(/^"|"$/g, '');
  }
});

import { supabase } from './lib/supabase';


async function checkDb() {
  const { data, error } = await supabase.from('services').select('*');
  if (error) {
    console.error('Error fetching services:', error);
  } else {
    console.log('Current services in DB:', JSON.stringify(data, null, 2));
  }
}

checkDb();
