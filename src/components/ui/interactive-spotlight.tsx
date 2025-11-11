'use client';
import React, { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useSpring, useTransform, SpringOptions } from 'framer-motion';
import { cn } from '@/lib/utils';

type SpotlightProps = {
  className?: string;
  size?: number;
  springOptions?: SpringOptions;
};

export function Spotlight({
  className,
  size = 200,
  springOptions = { bounce: 0 },
}: SpotlightProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [parentElement, setParentElement] = useState<HTMLElement | null>(null);

  const mouseX = useSpring(0, springOptions);
  const mouseY = useSpring(0, springOptions);

  const spotlightLeft = useTransform(mouseX, (x) => `${x - size / 2}px`);
  const spotlightTop = useTransform(mouseY, (y) => `${y - size / 2}px`);

  useEffect(() => {
    if (containerRef.current) {
      const parent = containerRef.current.parentElement;
      if (parent) {
        parent.style.position = 'relative';
        parent.style.overflow = 'hidden';
        setParentElement(parent);
      }
    }
  }, []);


  useEffect(() => {
    if (!parentElement) return;

    let raf = 0;

    const update = (clientX: number, clientY: number) => {
      const rect = parentElement.getBoundingClientRect();
      mouseX.set(clientX - rect.left);
      mouseY.set(clientY - rect.top);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => update(e.clientX, e.clientY));
    };

    const onPointerEnter = () => setIsHovered(true);
    const onPointerLeave = () => setIsHovered(false);

    // Listeners en fase de captura
    parentElement.addEventListener('pointermove', onPointerMove, { capture: true });
    parentElement.addEventListener('pointerenter', onPointerEnter, { capture: true });
    parentElement.addEventListener('pointerleave', onPointerLeave, { capture: true });

    // Fallback global: asegura seguimiento incluso sobre canvas/webgl
    const onWindowPointerMove = (e: PointerEvent) => {
      const rect = parentElement.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left && e.clientX <= rect.right &&
        e.clientY >= rect.top && e.clientY <= rect.bottom;

      if (inside) {
        if (!isHovered) setIsHovered(true);
        update(e.clientX, e.clientY);
      } else {
        if (isHovered) setIsHovered(false);
      }
    };
    window.addEventListener('pointermove', onWindowPointerMove, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      parentElement.removeEventListener('pointermove', onPointerMove, { capture: true } as any);
      parentElement.removeEventListener('pointerenter', onPointerEnter, { capture: true } as any);
      parentElement.removeEventListener('pointerleave', onPointerLeave, { capture: true } as any);
      window.removeEventListener('pointermove', onWindowPointerMove as any);
    };
  }, [parentElement, mouseX, mouseY, isHovered]);

  return (
    <motion.div
      ref={containerRef}
      className={cn(
        'pointer-events-none absolute rounded-full bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops),transparent_80%)] blur-xl transition-opacity duration-200',
        'from-[#A88CFF] via-[#A88CFF]/50 to-transparent',
        isHovered ? 'opacity-100' : 'opacity-0',
        className
      )}
      style={{
        width: size,
        height: size,
        left: spotlightLeft,
        top: spotlightTop,
      }}
    />
  );
}
