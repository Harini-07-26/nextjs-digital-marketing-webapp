import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabse/server';
import { verifySameOrigin } from '@/lib/security';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate',
  Pragma: 'no-cache'
};

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden request origin.' }, { status: 403, headers: NO_STORE_HEADERS });
  }

  try {
    const supabase = await createClient();
    await supabase.auth.signOut();
    return NextResponse.json({ success: true }, { headers: NO_STORE_HEADERS });
  } catch {
    return NextResponse.json({ error: 'Failed to sign out.' }, { status: 500, headers: NO_STORE_HEADERS });
  }
}
