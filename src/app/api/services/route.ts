import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  
  // Transform data back to frontend format if needed
  // In our schema, we stored it almost identical to the JS objects
  const services = data.map(s => ({
    ...s,
    // has_custom_size is included by ...s and matches the database column and frontend interface
  }));

  return NextResponse.json(services);
}

export async function POST(request: Request) {
  const passkey = request.headers.get('x-admin-passkey');
  if (passkey !== process.env.NEXT_PUBLIC_ADMIN_PASSKEY) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { id, title, description, icon_name, custom_icon_url, image_url, types, variations, sizes, has_custom_size } = body;

  const { data, error } = await supabase
    .from('services')
    .upsert({
      id,
      title,
      description,
      icon_name,
      custom_icon_url,
      image_url,
      types,
      variations,
      sizes,
      has_custom_size,
      updated_at: new Date().toISOString()
    })
    .select();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data[0]);
}

export async function DELETE(request: Request) {
  const passkey = request.headers.get('x-admin-passkey');
  if (passkey !== process.env.NEXT_PUBLIC_ADMIN_PASSKEY) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

  const { error } = await supabase
    .from('services')
    .delete()
    .eq('id', id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
