'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Loader from './Loader';

function normalizePath(path: string): string {
  if (!path) return '/';
  const cleaned = path.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export default function RouteChangeLoader() {
  const pathname = usePathname();
  const currentPath = normalizePath(pathname || '/');
  const [loadingFromPath, setLoadingFromPath] = useState<string | null>(null);

  const isNavigating = loadingFromPath !== null && loadingFromPath === currentPath;

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a') as HTMLAnchorElement | null;
      if (!anchor) return;

      const rawHref = anchor.getAttribute('href');
      if (
        !rawHref ||
        rawHref.startsWith('#') ||
        rawHref.startsWith('mailto:') ||
        rawHref.startsWith('tel:') ||
        rawHref.startsWith('javascript:')
      ) {
        return;
      }

      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      try {
        const nextUrl = new URL(anchor.href, window.location.href);
        if (nextUrl.origin !== window.location.origin) return;

        const fromPath = normalizePath(window.location.pathname);
        const toPath = normalizePath(nextUrl.pathname);

        // Only show loader when the pathname itself changes (ignore same-page / hash navigation)
        if (toPath !== fromPath) {
          setLoadingFromPath(fromPath);
        }
      } catch {
        // Ignore malformed URLs
      }
    };

    document.addEventListener('click', handleClick, true);
    return () => {
      document.removeEventListener('click', handleClick, true);
    };
  }, []);

  // Safety fallback so loader can never get stuck if navigation is aborted or fails
  useEffect(() => {
    if (!isNavigating) return;
    const timer = window.setTimeout(() => {
      setLoadingFromPath(null);
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [isNavigating]);

  if (!isNavigating) return null;

  return <Loader />;
}
