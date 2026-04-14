
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const envPath = path.resolve(process.cwd(), '.env.local');
const envContent = fs.readFileSync(envPath, 'utf8');
const env = {};
envContent.split('\n').forEach(line => {
  const [key, value] = line.split('=');
  if (key && value) {
    env[key.trim()] = value.trim().replace(/^"|"$/g, '');
  }
});

const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function checkDb() {
  const tables = ['services', 'settings', 'gallery'];
  const cutoff = new Date('2026-03-27T10:17:40+02:00');
  
  console.log('Restoration Cutoff Time:', cutoff.toISOString());

  for (const table of tables) {
    const { data, error } = await supabase.from(table).select('*');
    if (error) {
      console.log(`Table ${table} error:`, error.message);
      continue;
    }
    
    console.log(`\n--- Table: ${table} ---`);
    console.log(`Total records: ${data.length}`);
    
    const newRecords = data.filter(r => r.created_at && new Date(r.created_at) > cutoff);
    console.log(`Records created after cutoff: ${newRecords.length}`);
    
    if (newRecords.length > 0) {
      newRecords.forEach(r => {
        console.log(`- ID: ${r.id}, Title/Label: ${r.title || r.label || 'N/A'}, Created: ${r.created_at}`);
      });
    }

    const modifiedAfter = data.filter(r => r.updated_at && new Date(r.updated_at) > cutoff && (!r.created_at || new Date(r.created_at) < cutoff));
    console.log(`Records modified after cutoff: ${modifiedAfter.length}`);
    if (modifiedAfter.length > 0) {
        modifiedAfter.forEach(r => {
            console.log(`- ID: ${r.id}, Modified: ${r.updated_at}`);
        });
    }
  }
}

checkDb();
