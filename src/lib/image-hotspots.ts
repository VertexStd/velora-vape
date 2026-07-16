export interface ImageBounds {
  offsetX: number;
  offsetY: number;
  renderedW: number;
  renderedH: number;
}

export interface Hotspot {
  /** 0–100 within the actual image content */
  x: number;
  y: number;
}

/** Compute rendered image rect for object-contain */
export function getObjectContainBounds(
  containerW: number,
  containerH: number,
  imageW: number,
  imageH: number
): ImageBounds {
  if (!containerW || !containerH || !imageW || !imageH) {
    return { offsetX: 0, offsetY: 0, renderedW: containerW, renderedH: containerH };
  }

  const imageAspect = imageW / imageH;
  const containerAspect = containerW / containerH;

  if (imageAspect > containerAspect) {
    const renderedW = containerW;
    const renderedH = containerW / imageAspect;
    return {
      offsetX: 0,
      offsetY: (containerH - renderedH) / 2,
      renderedW,
      renderedH,
    };
  }

  const renderedH = containerH;
  const renderedW = containerH * imageAspect;
  return {
    offsetX: (containerW - renderedW) / 2,
    offsetY: 0,
    renderedW,
    renderedH,
  };
}

/** Map image-relative hotspot (0-100) to container pixel position */
export function mapHotspotToContainer(
  bounds: ImageBounds,
  containerW: number,
  containerH: number,
  hotspot: Hotspot
): { x: number; y: number; xPercent: number; yPercent: number } {
  const x = bounds.offsetX + (hotspot.x / 100) * bounds.renderedW;
  const y = bounds.offsetY + (hotspot.y / 100) * bounds.renderedH;

  return {
    x,
    y,
    xPercent: containerW ? (x / containerW) * 100 : hotspot.x,
    yPercent: containerH ? (y / containerH) * 100 : hotspot.y,
  };
}

export interface VapeHotspotConfig {
  button: Hotspot;
  smoke: Hotspot;
}

/** Coordinates measured on the actual product images (0-100 within image) */
export const VAPE_HOTSPOTS: Record<string, VapeHotspotConfig> = {
  "aurora-x-pro": {
    button: { x: 63, y: 36 },
    smoke: { x: 50, y: 11 },
  },
  "phantom-s": {
    button: { x: 50, y: 44 },
    smoke: { x: 50, y: 7 },
  },
  "nova-elite": {
    button: { x: 50, y: 50 },
    smoke: { x: 50, y: 7 },
  },
  "eclipse-mini": {
    button: { x: 50, y: 48 },
    smoke: { x: 50, y: 9 },
  },
  default: {
    button: { x: 50, y: 45 },
    smoke: { x: 50, y: 7 },
  },
};
