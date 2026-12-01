'use client';

import Link from 'next/link';
import { createElement, useEffect, useState } from 'react';
import { useAppSelector } from '@/store/hooks';

const LINKS = [
  { href: '/', label: 'Dashboard' },
  { href: '/surveys', label: 'Surveys' },
  { href: '/quotas', label: 'Quotas' },
  { href: '/architecture', label: 'Architecture' },
];

export function Navbar() {
  const [pathname, setPathname] = useState('');
  const isLiveBackend = useAppSelector(
    (state: { survey: { isLiveBackend: boolean } }) => state.survey.isLiveBackend,
  );

  useEffect(() => {
    const updatePathname = () => setPathname(window.location.pathname);
    updatePathname();
    window.addEventListener('popstate', updatePathname);
    return () => window.removeEventListener('popstate', updatePathname);
  }, []);

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="font-bold text-lg text-indigo-600">
            MarketPulse Surveys
          </Link>

          <nav className="flex items-center gap-2">
            {LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setPathname(link.href)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {createElement(
          'span',
          {
            className: `text-xs font-medium px-3 py-1 rounded-full border ${
            isLiveBackend
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-amber-50 text-amber-700 border-amber-200'
            }`,
          },
          isLiveBackend ? 'Backend Connected' : 'Backend Disconnected',
        )}
      </div>
    </header>
  );
}
