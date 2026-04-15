import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { data, error } = await supabase
    .from('gallery')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(40);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
export async function POST(request: Request) {
  const passkey = request.headers.get('x-admin-passkey');
  if (passkey !== process.env.NEXT_PUBLIC_ADMIN_PASSKEY) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { title, url, storage_path, category } = await request.json();

  // Check for the 40-image limit before adding
  const { count, error: countError } = await supabase
    .from('gallery')
    .select('*', { count: 'exact', head: true });

  if (countError) return NextResponse.json({ error: countError.message }, { status: 500 });
  if (count && count >= 40) {
    return NextResponse.json({ error: 'Gallery limit reached (40 photos maximum)' }, { status: 400 });
  }

  const { data, error } = await supabase
    .from('gallery')
    .insert([{ title, url, storage_path, category: category || 'Portfolio' }])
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
  const storagePath = searchParams.get('storagePath');

  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

  const idValue = isNaN(Number(id)) ? id : Number(id);
  console.log('[API GALLERY DELETE] Attempting to delete ID:', idValue);

  // 1. Delete from database
  const { error: dbError, count } = await supabase
    .from('gallery')
    .delete({ count: 'exact' })
    .eq('id', idValue);

  if (dbError) {
    console.error('[API GALLERY DELETE] Database error:', dbError.message);
    return NextResponse.json({ error: dbError.message }, { status: 500 });
  }

  if (count === 0) {
    console.warn('[API GALLERY DELETE] No rows deleted. Check RLS policies or ID.');
    return NextResponse.json({ error: 'No record found or permission denied (RLS)' }, { status: 404 });
  }

  console.log('[API GALLERY DELETE] Database deletion success.');

  // 2. Delete from storage if storagePath is provided
  if (storagePath) {
    const { error: storageError } = await supabase.storage
      .from('assets')
      .remove([storagePath]);
    
    if (storageError) console.error('Error removing from storage:', storageError);
  }

  return NextResponse.json({ success: true });
}
