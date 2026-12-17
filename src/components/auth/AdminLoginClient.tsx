'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
  PenSquare,
  LogOut,
  Loader2
} from 'lucide-react';
import Loader from '../common/Loader';
import { useAuth } from './AuthProvider';

export default function AdminLoginClient() {
  const router = useRouter();
  const { user, isLoading, isLoggingOut, setAuthUser, openSuccessModal, logout } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || 'Invalid administrator email or password.');
        return;
      }

      setAuthUser(data.user);
      setPassword('');
      router.refresh();
      openSuccessModal({
        title: `Welcome Back, ${data.user?.fullName || 'Admin'}!`,
        message:
          'You are signed in as GrowthVoice Administrator. You can now create, edit, and manage blogs on the Blogs page.'
      });
    } catch {
      setErrorMsg('Network error while signing in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="relative min-h-screen bg-background text-foreground flex items-center justify-center overflow-hidden pt-28 pb-20 px-4">
      {submitting && <Loader label="SIGNING IN..." />}

      {/* Background Stars & Ambient Glows */}
      <div className="stars stars-sm" />
      <div className="stars stars-md" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(750px circle at 20% 20%, hsl(var(--primary) / 0.16), transparent 60%), radial-gradient(650px circle at 80% 75%, hsl(var(--hero-gradient-end) / 0.14), transparent 60%)'
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 w-full max-w-md rounded-3xl border border-border/80 bg-card/85 p-6 sm:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.55)] backdrop-blur-2xl"
      >
        <div className="mb-6 text-center">
          <span className="announcement-badge mb-3 inline-flex text-xs">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
            Administrator Portal
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Admin <span className="gradient-text">Login</span>
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-muted-foreground">
            Authorized administrator sign-in to create and manage GrowthVoice blogs.
          </p>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-10 text-muted-foreground gap-2 text-sm">
            <Loader2 className="h-4 w-4 animate-spin text-primary" />
            <span>Checking session...</span>
          </div>
        ) : user?.isAdmin ? (
          <div className="space-y-5 text-center">
            <div className="rounded-2xl border border-primary/30 bg-primary/10 p-5">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-base font-bold text-primary-foreground">
                {user.fullName.charAt(0).toUpperCase()}
              </div>
              <p className="text-base font-bold text-foreground">Hi, {user.fullName}</p>
              {user.maskedEmail && (
                <p className="mt-0.5 text-xs text-muted-foreground">{user.maskedEmail}</p>
              )}
              <p className="mt-2 text-xs text-primary font-medium">
                Active Administrator Session
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <Link
                href="/blog"
                className="btn-primary-gradient w-full py-3 text-sm font-semibold inline-flex items-center justify-center gap-2"
              >
                <PenSquare className="h-4 w-4" />
                <span>Go to Blogs &amp; Manage</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                disabled={isLoggingOut}
                onClick={logout}
                className="w-full rounded-xl border border-border/80 bg-secondary/50 py-3 text-sm font-semibold text-foreground transition-colors hover:border-red-500/50 hover:text-red-400 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMsg && (
              <div className="flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-400">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-semibold text-foreground/90"
              >
                Administrator Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="harithangavel26@gmail.com"
                  className="w-full rounded-xl border border-border/80 bg-background/60 py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold text-foreground/90"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter administrator password"
                  className="w-full rounded-xl border border-border/80 bg-background/60 py-2.5 pl-10 pr-10 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary-gradient w-full py-3 text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer mt-2"
            >
              <span>Sign In</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}
      </motion.div>
    </main>
  );
}
