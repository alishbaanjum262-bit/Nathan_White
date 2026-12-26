"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface BrandButtonBaseProps {
  variant?: "primary" | "secondary";
  magnetic?: boolean;
  showArrow?: boolean;
  className?: string;
  children: React.ReactNode;
}

type BrandButtonLinkProps = BrandButtonBaseProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
  type?: never;
  disabled?: never;
};

type BrandButtonNativeProps = BrandButtonBaseProps & {
  href?: undefined;
  external?: never;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

export type BrandButtonProps = BrandButtonLinkProps | BrandButtonNativeProps;

export function BrandButton({
  variant = "primary",
  magnetic = false,
  showArrow = true,
  className,
  children,
  ...rest
}: BrandButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!magnetic || !ref.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setOffset({
      x: Math.max(-6, Math.min(6, relX * 12)),
      y: Math.max(-6, Math.min(6, relY * 12)),
    });
  };

  const handleMouseLeave = () => {
    if (magnetic) {
      setOffset({ x: 0, y: 0 });
    }
  };

  const sharedClasses = cn(
    "group relative isolate inline-flex h-12 items-center justify-center gap-2.5 overflow-hidden rounded-lg px-6 text-sm font-medium tracking-[-0.01em] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C7896] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F4F6]",
    "hover:-translate-y-0.5 focus-visible:-translate-y-0.5 active:scale-[0.98]",
    variant === "primary"
      ? "bg-[#1C7896] text-[#FFFFFF]"
      : "bg-[#FFFFFF] text-[#0B1B26] shadow-xs ring-1 ring-[#0B1B26]/15 hover:ring-[#1C7896] focus-visible:ring-[#1C7896]",
    className
  );

  const wipeLayer =
    variant === "primary" ? (
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 origin-left scale-x-0 bg-[#2D93B2] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
      />
    ) : (
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 translate-y-full bg-[#DCE5EA] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0"
      />
    );

  const innerContent = (
    <>
      {wipeLayer}
      <span className="relative z-10 inline-flex items-center gap-2.5">
        <span>{children}</span>
        {showArrow && (
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-focus-visible:translate-x-1"
          />
        )}
      </span>
    </>
  );

  const magneticStyle =
    magnetic && (offset.x !== 0 || offset.y !== 0)
      ? { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }
      : undefined;

  if ("href" in rest && rest.href) {
    if (rest.external) {
      return (
        <a
          ref={(el) => {
            ref.current = el;
          }}
          href={rest.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={rest.onClick}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={magneticStyle}
          className={sharedClasses}
        >
          {innerContent}
        </a>
      );
    }

    return (
      <Link
        ref={(el) => {
          ref.current = el;
        }}
        href={rest.href}
        onClick={rest.onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={magneticStyle}
        className={sharedClasses}
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      ref={(el) => {
        ref.current = el;
      }}
      type={rest.type ?? "button"}
      disabled={rest.disabled}
      onClick={rest.onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={magneticStyle}
      className={cn(sharedClasses, "disabled:pointer-events-none disabled:opacity-50")}
    >
      {innerContent}
    </button>
  );
}
