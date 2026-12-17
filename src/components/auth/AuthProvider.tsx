'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode
} from 'react';
import { useRouter } from 'next/navigation';
import type { AuthUserDTO } from '@/lib/auth';
import Loader from '../common/Loader';
import AuthSuccessModal from './AuthSuccessModal';

export interface AuthSuccessState {
  title: string;
  message: string;
}

interface AuthContextValue {
  user: AuthUserDTO | null;
  isLoading: boolean;
  isLoggingOut: boolean;
  successModal: AuthSuccessState | null;
  openSuccessModal: (state: AuthSuccessState) => void;
  closeSuccessModal: () => void;
  setAuthUser: (user: AuthUserDTO | null) => void;
  refreshUser: () => Promise<AuthUserDTO | null>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<AuthUserDTO | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [successModal, setSuccessModal] = useState<AuthSuccessState | null>(null);

  const refreshUser = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me', { cache: 'no-store' });
      if (!res.ok) {
        setUser(null);
        return null;
      }
      const data = await res.json();
      setUser(data.user ?? null);
      return (data.user ?? null) as AuthUserDTO | null;
    } catch {
      setUser(null);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/auth/me', { cache: 'no-store' });
        const data = res.ok ? await res.json() : { user: null };
        if (!cancelled) {
          setUser(data.user ?? null);
        }
      } catch {
        if (!cancelled) {
          setUser(null);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const openSuccessModal = useCallback((state: AuthSuccessState) => {
    setSuccessModal(state);
  }, []);

  const closeSuccessModal = useCallback(() => {
    setSuccessModal(null);
  }, []);

  const logout = useCallback(async () => {
    setIsLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      setUser(null);
      router.refresh();
      setIsLoggingOut(false);
    }
  }, [router]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isLoggingOut,
        successModal,
        openSuccessModal,
        closeSuccessModal,
        setAuthUser: setUser,
        refreshUser,
        logout
      }}
    >
      {children}
      {isLoggingOut && <Loader label="SIGNING OUT..." />}
      <AuthSuccessModal />
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
