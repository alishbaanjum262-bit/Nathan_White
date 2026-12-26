"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { Globe } from "@/components/ui/globe";
import { useGlobePosition } from "@/components/globe/globe-context";

function parsePercent(value: string, fallback: number): number {
  const num = parseFloat(value);
  return Number.isFinite(num) ? num : fallback;
}

export function PersistentGlobe() {
  const { targetRef } = useGlobePosition();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const currentRef = useRef({ top: 105, left: 50, scale: 1.8 });

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    currentRef.current = {
      top: parsePercent(targetRef.current.top, 50),
      left: parsePercent(targetRef.current.left, 50),
      scale: targetRef.current.scale,
    };

    let rafId: number | null = null;
    let lastTime = performance.now();

    const applyTransform = (topPct: number, leftPct: number, scale: number) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isMobile = vw < 768;

      const xPx = (leftPct / 100) * vw;
      const yPx = (topPct / 100) * vh;
      const responsiveScale = isMobile ? Math.min(scale * 0.68, 1.3) : scale;

      el.style.transform = `translate3d(${xPx.toFixed(2)}px, ${yPx.toFixed(2)}px, 0) translate(-50%, -50%) scale(${responsiveScale.toFixed(4)})`;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const goalTop = parsePercent(targetRef.current.top, 50);
      const goalLeft = parsePercent(targetRef.current.left, 50);
      const goalScale = targetRef.current.scale;

      if (prefersReducedMotion) {
        currentRef.current.top = goalTop;
        currentRef.current.left = goalLeft;
        currentRef.current.scale = goalScale;
      } else {
        const alpha = 1 - Math.exp(-7.5 * dt);
        currentRef.current.top += (goalTop - currentRef.current.top) * alpha;
        currentRef.current.left += (goalLeft - currentRef.current.left) * alpha;
        currentRef.current.scale += (goalScale - currentRef.current.scale) * alpha;
      }

      applyTransform(
        currentRef.current.top,
        currentRef.current.left,
        currentRef.current.scale
      );

      rafId = window.requestAnimationFrame(tick);
    };

    const handleResize = () => {
      applyTransform(
        currentRef.current.top,
        currentRef.current.left,
        currentRef.current.scale
      );
    };

    window.addEventListener("resize", handleResize);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [prefersReducedMotion, targetRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        ref={wrapperRef}
        className="pointer-events-none absolute top-0 left-0 w-[270px] opacity-35 will-change-transform sm:w-[340px] md:w-[440px] md:opacity-90 lg:w-[500px]"
        style={{
          transform: "translate3d(50vw, 105vh, 0) translate(-50%, -50%) scale(1.8)",
        }}
      >
        <Globe reducedMotion={prefersReducedMotion} />
      </div>
    </div>
  );
}
