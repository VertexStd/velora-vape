"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import VapeSmokeEffect, { type VapeSmokeHandle } from "@/components/effects/VapeSmokeEffect";
import {
  VAPE_HOTSPOTS,
  getObjectContainBounds,
  mapHotspotToContainer,
  type VapeHotspotConfig,
} from "@/lib/image-hotspots";

interface VapeSmokeShowcaseProps {
  imageSrc: string;
  imageAlt: string;
  productName?: string;
  preset?: string;
  hotspot?: VapeHotspotConfig;
  className?: string;
  priority?: boolean;
  showLabel?: boolean;
}

export default function VapeSmokeShowcase({
  imageSrc,
  imageAlt,
  productName,
  preset,
  hotspot,
  className = "",
  priority = false,
  showLabel = false,
}: VapeSmokeShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const smokeRef = useRef<VapeSmokeHandle>(null);
  const [imageSize, setImageSize] = useState({ w: 0, h: 0 });
  const [smokeOrigin, setSmokeOrigin] = useState<{ x: number; y: number } | null>(null);

  const id = preset ?? imageSrc.split("/").pop()?.replace(".png", "") ?? "default";
  const config = hotspot ?? VAPE_HOTSPOTS[id] ?? VAPE_HOTSPOTS.default;

  const recalc = useCallback(() => {
    const el = containerRef.current;
    if (!el || !imageSize.w || !imageSize.h) return;

    const rect = el.getBoundingClientRect();
    const bounds = getObjectContainBounds(rect.width, rect.height, imageSize.w, imageSize.h);
    const smoke = mapHotspotToContainer(bounds, rect.width, rect.height, config.smoke);
    setSmokeOrigin({ x: smoke.x, y: smoke.y });
  }, [imageSize, config]);

  useEffect(() => {
    recalc();
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(recalc);
    ro.observe(el);
    return () => ro.disconnect();
  }, [recalc]);

  useEffect(() => {
    if (!smokeOrigin) return;
    const burst = () => smokeRef.current?.burst(1.8);
    const t1 = setTimeout(burst, 500);
    const interval = setInterval(burst, 3500);
    return () => {
      clearTimeout(t1);
      clearInterval(interval);
    };
  }, [smokeOrigin]);

  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-0 rounded-full bg-purple-600/10 blur-[60px]" />
      <div
        ref={containerRef}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#080808] shadow-[0_0_60px_rgba(168,85,247,0.12)]"
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 480px"
          className="object-contain object-center"
          onLoad={(e) => {
            const img = e.currentTarget;
            setImageSize({ w: img.naturalWidth, h: img.naturalHeight });
          }}
        />
        {smokeOrigin && <VapeSmokeEffect ref={smokeRef} originPx={smokeOrigin} ambient />}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>
      {showLabel && productName && (
        <p className="mt-3 text-center text-sm text-white/50">{productName}</p>
      )}
    </div>
  );
}
