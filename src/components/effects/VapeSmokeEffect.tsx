"use client";

import {
  useRef,
  useEffect,
  useCallback,
  useImperativeHandle,
  forwardRef,
} from "react";

interface SmokeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  life: number;
  maxLife: number;
}

export interface VapeSmokeHandle {
  burst: (intensity?: number) => void;
}

interface VapeSmokeEffectProps {
  originPx?: { x: number; y: number } | null;
  ambient?: boolean;
  className?: string;
}

const VapeSmokeEffect = forwardRef<VapeSmokeHandle, VapeSmokeEffectProps>(
  function VapeSmokeEffect({ originPx, ambient = true, className = "" }, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<SmokeParticle[]>([]);
    const animRef = useRef(0);
    const burstRef = useRef(0);
    const originRef = useRef(originPx);

    originRef.current = originPx;

    const spawnParticle = useCallback(
      (w: number, h: number, burst = false): SmokeParticle => {
        const origin = originRef.current ?? { x: w / 2, y: h * 0.1 };
        return {
          x: origin.x + (Math.random() - 0.5) * (burst ? 28 : 14),
          y: origin.y + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * (burst ? 1.2 : 0.5),
          vy: -1 - Math.random() * (burst ? 2.5 : 1),
          size: burst ? 30 + Math.random() * 60 : 20 + Math.random() * 40,
          opacity: burst ? 0.18 + Math.random() * 0.22 : 0.1 + Math.random() * 0.14,
          life: 0,
          maxLife: burst ? 160 + Math.random() * 100 : 220 + Math.random() * 160,
        };
      },
      []
    );

    const burst = useCallback((intensity = 1) => {
      burstRef.current = 70 * intensity;
    }, []);

    useImperativeHandle(ref, () => ({ burst }), [burst]);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d", { alpha: true });
      if (!ctx) return;

      const resize = () => {
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener("resize", resize);

      let ambientTimer = 0;

      const animate = () => {
        const rect = canvas.getBoundingClientRect();
        const w = rect.width;
        const h = rect.height;
        ctx.clearRect(0, 0, w, h);

        if (burstRef.current > 0) {
          const count = Math.min(burstRef.current, 14);
          for (let i = 0; i < count; i++) {
            particlesRef.current.push(spawnParticle(w, h, true));
          }
          burstRef.current -= count;
        }

        if (ambient && originRef.current) {
          ambientTimer++;
          if (ambientTimer % 10 === 0 && particlesRef.current.length < 55) {
            particlesRef.current.push(spawnParticle(w, h, false));
          }
        }

        for (let i = particlesRef.current.length - 1; i >= 0; i--) {
          const p = particlesRef.current[i];
          p.life++;
          p.x += p.vx + Math.sin(p.life * 0.04) * 0.35;
          p.y += p.vy;
          p.size += 0.4;
          p.vx *= 0.985;

          const lifeRatio = p.life / p.maxLife;
          const fadeIn = Math.min(lifeRatio * 3, 1);
          const fadeOut = Math.max(1 - (lifeRatio - 0.45) / 0.55, 0);
          const alpha = p.opacity * fadeIn * fadeOut;

          if (p.life >= p.maxLife || alpha < 0.003) {
            particlesRef.current.splice(i, 1);
            continue;
          }

          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
          grad.addColorStop(0.25, `rgba(230, 220, 245, ${alpha * 0.75})`);
          grad.addColorStop(0.55, `rgba(190, 170, 230, ${alpha * 0.35})`);
          grad.addColorStop(1, "rgba(140, 120, 200, 0)");

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        }

        animRef.current = requestAnimationFrame(animate);
      };

      animate();

      return () => {
        window.removeEventListener("resize", resize);
        cancelAnimationFrame(animRef.current);
      };
    }, [ambient, spawnParticle]);

    return (
      <canvas
        ref={canvasRef}
        className={`pointer-events-none absolute inset-0 z-10 h-full w-full ${className}`}
        aria-hidden="true"
      />
    );
  }
);

export default VapeSmokeEffect;
