'use client';

import React, { useEffect, useRef } from 'react';
import createGlobe from 'cobe';

export default function EarthGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  const phiRef = useRef(0.6);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let width = canvas.offsetWidth || 340;
    const onResize = () => {
      if (canvasRef.current) {
        width = canvasRef.current.offsetWidth || 340;
      }
    };
    window.addEventListener('resize', onResize);

    const globe = createGlobe(canvas, {
      devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      width: width * 2,
      height: width * 2,
      phi: 0.6,
      theta: 0.25,
      dark: 1,
      diffuse: 1.4,
      mapSamples: 12000,
      mapBrightness: 6,
      baseColor: [0.06, 0.42, 0.3],      // Emerald Green land/dots
      markerColor: [0.96, 0.62, 0.04],   // Solar Gold (#F59E0B) glowing markers
      glowColor: [0.06, 0.72, 0.51],     // Emerald (#10B981) atmospheric glow
      markers: [
        { location: [22.6167, 31.65], size: 0.09 },   // Toshka, Egypt
        { location: [30.0444, 31.2357], size: 0.06 }, // Cairo
        { location: [40.4168, -3.7038], size: 0.05 }, // Madrid
        { location: [-1.2921, 36.8219], size: 0.06 }, // Nairobi
        { location: [-23.5505, -46.6333], size: 0.05 }, // Sao Paulo
        { location: [35.6762, 139.6503], size: 0.05 }, // Tokyo
      ],
    });

    let rafId = 0;
    const animate = () => {
      if (pointerInteracting.current === null) {
        phiRef.current += 0.004;
      }
      globe.update({
        phi: phiRef.current + pointerInteractionMovement.current,
        width: width * 2,
        height: width * 2,
      });
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      globe.destroy();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div className="relative w-full max-w-[340px] aspect-square mx-auto select-none">
      <canvas
        ref={canvasRef}
        onPointerDown={(e) => {
          pointerInteracting.current = e.clientX - pointerInteractionMovement.current * 150;
          if (canvasRef.current) canvasRef.current.style.cursor = 'grabbing';
        }}
        onPointerUp={() => {
          pointerInteracting.current = null;
          if (canvasRef.current) canvasRef.current.style.cursor = 'grab';
        }}
        onPointerOut={() => {
          pointerInteracting.current = null;
          if (canvasRef.current) canvasRef.current.style.cursor = 'grab';
        }}
        onMouseMove={(e) => {
          if (pointerInteracting.current !== null) {
            const delta = e.clientX - pointerInteracting.current;
            pointerInteractionMovement.current = delta / 150;
          }
        }}
        onTouchMove={(e) => {
          if (pointerInteracting.current !== null && e.touches[0]) {
            const delta = e.touches[0].clientX - pointerInteracting.current;
            pointerInteractionMovement.current = delta / 150;
          }
        }}
        className="w-full h-full cursor-grab touch-none"
      />
    </div>
  );
}
