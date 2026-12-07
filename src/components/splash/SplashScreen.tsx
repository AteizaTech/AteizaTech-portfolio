'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { ParticleBackground } from '@/components/animations/ParticleBackground';
import { IntroAnimation } from '@/components/splash/IntroAnimation';
import { BrandReveal } from '@/components/splash/BrandReveal';

type SplashPhase = 'idle' | 'particles' | 'network' | 'reveal' | 'closing';

const SPLASH_SEEN_KEY = 'ateizatech-splash-seen';

export function SplashScreen() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<SplashPhase>('idle');
  const [mounted, setMounted] = useState(false);

  const finishSplash = useCallback(() => {
    setPhase('closing');
    try {
      window.sessionStorage.setItem(SPLASH_SEEN_KEY, '1');
    } catch {
      // Ignore storage failures in restricted contexts
    }
    window.setTimeout(() => {
      document.documentElement.removeAttribute('data-splash');
      setPhase('idle');
    }, 360);
  }, []);

  const startSequence = useCallback(() => {
    document.documentElement.setAttribute('data-splash', 'active');
    setPhase('particles');

    const t1 = window.setTimeout(() => setPhase('network'), 180);
    const t2 = window.setTimeout(() => setPhase('reveal'), 820);
    const t3 = window.setTimeout(() => finishSplash(), 2450);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [finishSplash]);

  useEffect(() => {
    setMounted(true);
    let cleanupTimers: (() => void) | undefined;

    let shouldRun = false;
    try {
      const isHome = window.location.pathname === '/';
      const seen = window.sessionStorage.getItem(SPLASH_SEEN_KEY) === '1';
      const reduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const preMarked = document.documentElement.getAttribute('data-splash') === 'active';
      shouldRun = !reduced && ((isHome && !seen) || preMarked);
    } catch {
      shouldRun = false;
    }

    if (shouldRun) {
      cleanupTimers = startSequence();
    } else {
      document.documentElement.removeAttribute('data-splash');
    }

    const handleReplay = () => {
      if (cleanupTimers) cleanupTimers();
      cleanupTimers = startSequence();
    };

    window.addEventListener('ateizatech:replay-splash', handleReplay);
    return () => {
      if (cleanupTimers) cleanupTimers();
      window.removeEventListener('ateizatech:replay-splash', handleReplay);
    };
  }, [startSequence]);

  useEffect(() => {
    if (pathname !== '/' && phase !== 'idle') {
      finishSplash();
    }
  }, [pathname, phase, finishSplash]);

  useEffect(() => {
    if (phase === 'idle') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishSplash();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, finishSplash]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="AteizaTech animated introduction"
      className={`ateiza-splash-shell fixed inset-0 z-[90] flex-col items-center justify-center overflow-hidden bg-[#050807] px-6 transition-opacity duration-300 ${
        phase === 'closing' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 subtle-grid-bg opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(16,185,129,0.16),transparent_60%)]"
      />

      {mounted && phase !== 'idle' ? (
        <>
          <ParticleBackground density="medium" />

          <div className="relative z-10 flex w-full max-w-2xl flex-col items-center justify-center gap-4">
            <IntroAnimation phase={phase} />
            <BrandReveal visible={phase === 'reveal' || phase === 'closing'} />
          </div>

          <button
            type="button"
            onClick={finishSplash}
            className="fixed bottom-8 right-6 z-20 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-emerald-400/25 bg-[#101A16]/85 px-4 py-2 font-mono text-xs text-[#6EE7B7] backdrop-blur-md transition-colors hover:border-emerald-400/60 hover:bg-emerald-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:right-10"
          >
            <span>Skip Intro</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </>
      ) : null}
    </div>
  );
}
