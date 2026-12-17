import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabse/server';
import { getAuthenticatedUser } from '@/lib/auth';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate',
  Pragma: 'no-cache'
};

export async function GET() {
  try {
    const supabase = await createClient();
    const user = await getAuthenticatedUser(supabase);
    return NextResponse.json({ user }, { headers: NO_STORE_HEADERS });
  } catch {
    return NextResponse.json({ user: null }, { headers: NO_STORE_HEADERS });
  }
}
