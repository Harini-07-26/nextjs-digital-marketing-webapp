import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabse/server';
import {
  ensureUserProfileAndRole,
  getAuthenticatedUser,
  isAdminEmail,
  verifyAndSyncProfilePassword
} from '@/lib/auth';
import { checkRateLimit } from '@/lib/rate-limit';
import { getClientIp, verifySameOrigin } from '@/lib/security';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate',
  Pragma: 'no-cache'
};

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden request origin.' }, { status: 403, headers: NO_STORE_HEADERS });
  }

  try {
    const body = await request.json();
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    if (!password) {
      return NextResponse.json(
        { error: 'Please enter your password.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    if (!isAdminEmail(email)) {
      return NextResponse.json(
        { error: 'Access denied. Only the authorized administrator can sign in.' },
        { status: 403, headers: NO_STORE_HEADERS }
      );
    }

    const ip = getClientIp(request);
    const rate = checkRateLimit(`login:${ip}:${email}`, 8, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: `Too many login attempts. Please try again in ${rate.retryAfterSeconds}s.` },
        {
          status: 429,
          headers: { ...NO_STORE_HEADERS, 'Retry-After': String(rate.retryAfterSeconds) }
        }
      );
    }

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error || !data.user) {
      const msg = (error?.message || '').toLowerCase();
      const isEmailNotConfirmed = msg.includes('email not confirmed');
      return NextResponse.json(
        {
          error: isEmailNotConfirmed
            ? 'Please verify your email address before signing in.'
            : 'Invalid administrator email or password.',
          code: isEmailNotConfirmed ? 'EMAIL_NOT_CONFIRMED' : 'INVALID_CREDENTIALS'
        },
        { status: 401, headers: NO_STORE_HEADERS }
      );
    }

    // Verify protected scrypt password hash stored in public.profiles via constant-time comparison
    const passwordValid = await verifyAndSyncProfilePassword(supabase, data.user, password);
    if (!passwordValid) {
      await supabase.auth.signOut();
      return NextResponse.json(
        { error: 'Invalid email or password.' },
        { status: 401, headers: NO_STORE_HEADERS }
      );
    }

    await ensureUserProfileAndRole(supabase, data.user, { email });
    const user = await getAuthenticatedUser(supabase);

    return NextResponse.json({ user }, { headers: NO_STORE_HEADERS });
  } catch {
    return NextResponse.json(
      { error: 'Unable to sign in right now. Please try again.' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
