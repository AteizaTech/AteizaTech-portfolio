'use client';

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface ParticleBackgroundProps {
  className?: string;
  density?: 'low' | 'medium';
  showConnections?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export function ParticleBackground({
  className,
  density = 'low',
  showConnections = true,
}: ParticleBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    const initParticles = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 300);
      height = Math.max(rect.height, 240);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 768;
      const baseCount = density === 'medium' ? (isMobile ? 18 : 38) : isMobile ? 12 : 24;

      particles = Array.from({ length: baseCount }, (_, idx) => {
        const seedA = ((idx * 73 + 19) % 100) / 100;
        const seedB = ((idx * 41 + 53) % 100) / 100;
        const angle = ((idx * 137.5) % 360) * (Math.PI / 180);
        const speed = 0.16 + ((idx % 5) * 0.05);
        return {
          x: seedA * width,
          y: seedB * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 1.2 + (idx % 3) * 0.65,
          alpha: 0.25 + ((idx % 4) * 0.12),
        };
      });
    };

    const drawFrame = (stepMovement: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains('dark');
      const nodeRgb = isDark ? '52, 211, 153' : '5, 150, 105';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (stepMovement) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${nodeRgb}, ${p.alpha})`;
        ctx.fill();

        if (showConnections) {
          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const dx = p.x - q.x;
            const dy = p.y - q.y;
            const distSq = dx * dx + dy * dy;
            const maxDist = 135;
            if (distSq < maxDist * maxDist) {
              const opacity = (1 - Math.sqrt(distSq) / maxDist) * (isDark ? 0.18 : 0.12);
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = `rgba(${nodeRgb}, ${opacity.toFixed(3)})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }
      }
    };

    initParticles();
    drawFrame(false);

    if (!prefersReduced) {
      const render = () => {
        drawFrame(true);
        animationFrameId = window.requestAnimationFrame(render);
      };
      animationFrameId = window.requestAnimationFrame(render);
    }

    const handleResize = () => {
      initParticles();
      drawFrame(false);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [mounted, density, showConnections]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
    />
  );
}
