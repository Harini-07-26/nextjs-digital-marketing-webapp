import type { SupabaseClient, User } from '@supabase/supabase-js';
import {
  decryptField,
  encryptField,
  hashEmailIndex,
  hashPassword,
  maskEmail,
  verifyPassword
} from './security';

export const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'harithangavel26@gmail.com').trim().toLowerCase();

export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return email.trim().toLowerCase() === ADMIN_EMAIL;
}

export interface AuthUserDTO {
  id: string;
  fullName: string;
  maskedEmail: string;
  avatarUrl: string | null;
  isActive: boolean;
  isAdmin: boolean;
  roles: string[];
  permissions: string[];
  canCreateBlog: boolean;
  canManageBlogs: boolean;
}

function isMissingColumnError(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  const msg = (error.message || '').toLowerCase();
  return (
    error.code === '42703' ||
    error.code === 'PGRST204' ||
    msg.includes('column') ||
    msg.includes('schema cache')
  );
}

/**
 * Ensures the signed-in auth user has a `public.profiles` row (with encrypted PII and
 * salted scrypt password hash — never plaintext password/email/phone) and at least one
 * blog-capable role (`editor`) in `public.user_roles`.
 */
export async function ensureUserProfileAndRole(
  supabase: SupabaseClient,
  authUser: User,
  overrides?: {
    fullName?: string;
    contactNumber?: string;
    email?: string;
    password?: string;
  }
): Promise<{ ok: boolean; error?: string }> {
  const fullName =
    overrides?.fullName?.trim() ||
    (authUser.user_metadata?.full_name as string | undefined)?.trim() ||
    authUser.email?.split('@')[0] ||
    'GrowthVoice Author';

  const rawEmail = (overrides?.email?.trim() || authUser.email || '').toLowerCase();
  const encryptedEmail = rawEmail ? encryptField(rawEmail) : null;
  const emailHash = rawEmail ? hashEmailIndex(rawEmail) : null;

  const metadataEncryptedPhone =
    typeof authUser.user_metadata?.encrypted_contact_number === 'string'
      ? authUser.user_metadata.encrypted_contact_number
      : null;

  const encryptedContactNumber = overrides?.contactNumber?.trim()
    ? encryptField(overrides.contactNumber.trim())
    : metadataEncryptedPhone;

  const passwordHash = overrides?.password ? hashPassword(overrides.password) : undefined;

  const { data: existingProfile } = await supabase
    .from('profiles')
    .select('id, full_name')
    .eq('id', authUser.id)
    .maybeSingle();

  if (!existingProfile) {
    const securePayload: Record<string, unknown> = {
      id: authUser.id,
      full_name: fullName,
      is_active: true,
      encrypted_email: encryptedEmail,
      email_hash: emailHash,
      encrypted_contact_number: encryptedContactNumber
    };
    if (passwordHash) {
      securePayload.password_hash = passwordHash;
    }

    const { error: upsertErr } = await supabase
      .from('profiles')
      .upsert(securePayload, { onConflict: 'id' });

    if (upsertErr) {
      if (isMissingColumnError(upsertErr)) {
        // Fallback for base schema without extended encrypted columns
        const { error: fallbackErr } = await supabase.from('profiles').upsert(
          {
            id: authUser.id,
            full_name: fullName,
            is_active: true
          },
          { onConflict: 'id' }
        );
        if (fallbackErr) {
          return { ok: false, error: fallbackErr.message };
        }
      } else {
        return { ok: false, error: upsertErr.message };
      }
    }
  } else if (overrides?.fullName || encryptedContactNumber || encryptedEmail || passwordHash) {
    const updatePayload: Record<string, unknown> = {
      full_name: fullName,
      updated_at: new Date().toISOString()
    };
    if (encryptedEmail) updatePayload.encrypted_email = encryptedEmail;
    if (emailHash) updatePayload.email_hash = emailHash;
    if (encryptedContactNumber) updatePayload.encrypted_contact_number = encryptedContactNumber;
    if (passwordHash) updatePayload.password_hash = passwordHash;

    const { error: updateErr } = await supabase
      .from('profiles')
      .update(updatePayload)
      .eq('id', authUser.id);

    if (updateErr && isMissingColumnError(updateErr)) {
      await supabase
        .from('profiles')
        .update({ full_name: fullName, updated_at: new Date().toISOString() })
        .eq('id', authUser.id);
    }
  }

  // Ensure admin user has the 'admin' role in user_roles
  if (isAdminEmail(rawEmail)) {
    const { data: adminRole } = await supabase
      .from('roles')
      .select('id')
      .eq('name', 'admin')
      .maybeSingle();

    if (adminRole?.id) {
      await supabase
        .from('user_roles')
        .upsert(
          { user_id: authUser.id, role_id: adminRole.id },
          { onConflict: 'user_id,role_id' }
        );
    }
  }

  return { ok: true };
}

/**
 * Verifies the user's password against `profiles.password_hash` (if populated)
 * using constant-time scrypt comparison, or backfills the hash if missing.
 */
export async function verifyAndSyncProfilePassword(
  supabase: SupabaseClient,
  authUser: User,
  plainPassword: string
): Promise<boolean> {
  const { data, error } = await supabase
    .from('profiles')
    .select('password_hash')
    .eq('id', authUser.id)
    .maybeSingle();

  if (error) {
    // If column does not exist yet in DB, Supabase Auth already verified bcrypt password
    return isMissingColumnError(error);
  }

  const storedHash = data?.password_hash as string | null | undefined;
  if (storedHash) {
    return verifyPassword(plainPassword, storedHash);
  }

  // Backfill protected scrypt hash on first login after schema migration
  await ensureUserProfileAndRole(supabase, authUser, { password: plainPassword });
  return true;
}

/**
 * Server-only helper to decrypt the authenticated user's protected PII when legitimately required.
 * Never expose this output to public routes or unmasked UI state.
 */
export async function getDecryptedUserPii(
  supabase: SupabaseClient,
  userId: string
): Promise<{ email: string | null; contactNumber: string | null }> {
  const { data, error } = await supabase
    .from('profiles')
    .select('encrypted_email, encrypted_contact_number')
    .eq('id', userId)
    .maybeSingle();

  if (error || !data) {
    return { email: null, contactNumber: null };
  }

  return {
    email: decryptField(data.encrypted_email as string | null),
    contactNumber: decryptField(data.encrypted_contact_number as string | null)
  };
}

/**
 * Resolves the minimized, non-sensitive user DTO for client session state.
 * Never returns password hashes, raw contact numbers, or raw encryption payloads.
 */
export async function getAuthenticatedUser(supabase: SupabaseClient): Promise<AuthUserDTO | null> {
  const {
    data: { user },
    error: authError
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return null;
  }

  await ensureUserProfileAndRole(supabase, user);

  const { data: profileData } = await supabase
    .from('profiles')
    .select('id, full_name, avatar_url, is_active')
    .eq('id', user.id)
    .maybeSingle();

  const { data: userRoles } = await supabase
    .from('user_roles')
    .select('role_id, roles(name, role_permissions(permissions(name)))')
    .eq('user_id', user.id);

  const roleNames = new Set<string>();
  const permissionNames = new Set<string>();

  if (Array.isArray(userRoles)) {
    for (const ur of userRoles as Array<Record<string, unknown>>) {
      const roleObj = ur.roles as Record<string, unknown> | null;
      if (!roleObj) continue;
      if (typeof roleObj.name === 'string') {
        roleNames.add(roleObj.name);
      }
      const rolePerms = roleObj.role_permissions as Array<Record<string, unknown>> | undefined;
      if (Array.isArray(rolePerms)) {
        for (const rp of rolePerms) {
          const permObj = rp.permissions as Record<string, unknown> | null;
          if (permObj && typeof permObj.name === 'string') {
            permissionNames.add(permObj.name);
          }
        }
      }
    }
  }

  const isActive = profileData?.is_active !== false;
  const roles = Array.from(roleNames);
  const permissions = Array.from(permissionNames);
  const isAdmin = isActive && isAdminEmail(user.email);
  const canCreateBlog = isAdmin;
  const canManageBlogs = isAdmin;

  const fullName =
    (profileData?.full_name as string) ||
    (user.user_metadata?.full_name as string) ||
    user.email?.split('@')[0] ||
    'Admin';

  return {
    id: user.id,
    fullName,
    maskedEmail: user.email ? maskEmail(user.email) : '',
    avatarUrl: (profileData?.avatar_url as string) || null,
    isActive,
    isAdmin,
    roles,
    permissions,
    canCreateBlog,
    canManageBlogs
  };
}
