"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  type GlobePosition,
  HOME_GLOBE_POSITIONS,
  ROUTE_GLOBE_POSITIONS,
} from "@/lib/site-data";

interface GlobeContextValue {
  setImmediateTarget: (position: GlobePosition) => void;
  targetRef: React.RefObject<GlobePosition>;
}

const DEFAULT_POSITION: GlobePosition = HOME_GLOBE_POSITIONS[0];

const GlobeContext = createContext<GlobeContextValue | null>(null);

export function GlobeProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const targetRef = useRef<GlobePosition>(
    ROUTE_GLOBE_POSITIONS[pathname] ?? DEFAULT_POSITION
  );

  const setImmediateTarget = useCallback((position: GlobePosition) => {
    targetRef.current = position;
  }, []);

  useEffect(() => {
    if (pathname === "/") {
      const heroPos = HOME_GLOBE_POSITIONS[0];
      if (window.scrollY < 40) {
        targetRef.current = heroPos;
      }
      return;
    }

    targetRef.current = ROUTE_GLOBE_POSITIONS[pathname] ?? {
      top: "30%",
      left: "84%",
      scale: 0.85,
    };
  }, [pathname]);

  return (
    <GlobeContext.Provider value={{ setImmediateTarget, targetRef }}>
      {children}
    </GlobeContext.Provider>
  );
}

export function useGlobePosition() {
  const ctx = useContext(GlobeContext);
  if (!ctx) {
    throw new Error("useGlobePosition must be used within GlobeProvider");
  }
  return ctx;
}
