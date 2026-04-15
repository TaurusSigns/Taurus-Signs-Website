import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { data, error } = await supabase
    .from('settings')
    .select('*')
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const passkey = request.headers.get('x-admin-passkey');
  if (passkey !== process.env.NEXT_PUBLIC_ADMIN_PASSKEY) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const settings = await request.json();

  const { data, error } = await supabase
    .from('settings')
    .update(settings)
    .eq('id', '00000000-0000-0000-0000-000000000000')
    .select();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data[0]);
}
