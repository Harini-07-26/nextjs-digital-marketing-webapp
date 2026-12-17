import type { Metadata } from 'next';
import AdminLoginClient from '@/src/components/auth/AdminLoginClient';

export const metadata: Metadata = {
  title: 'Admin Login | GrowthVoice',
  description: 'Administrator sign-in for GrowthVoice blog management.',
  robots: {
    index: false,
    follow: false
  }
};

export default function AdminLoginPage() {
  return <AdminLoginClient />;
}
