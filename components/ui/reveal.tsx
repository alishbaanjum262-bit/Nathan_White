"use client";

import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";

const STANDARD_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealHeadingProps {
  as?: "h1" | "h2" | "h3";
  className?: string;
  children: React.ReactNode;
  immediate?: boolean;
  delay?: number;
}

/**
 * Masked reveal heading. Observes the unshifted heading element itself
 * so IntersectionObserver fires reliably on every viewport.
 */
export function RevealHeading({
  as = "h2",
  className,
  children,
  immediate = false,
  delay = 0,
}: RevealHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const inView = useInView(headingRef, { once: true, amount: "some" });
  const visible = immediate || inView;

  const content = (
    <motion.span
      className="inline-block"
      initial={{ y: "100%", opacity: 0 }}
      animate={visible ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
      transition={{ duration: 0.55, delay, ease: STANDARD_EASE }}
    >
      {children}
    </motion.span>
  );

  const mergedClass = cn("overflow-hidden pb-1.5 -mb-1.5", className);

  if (as === "h1") {
    return (
      <h1 ref={headingRef} className={mergedClass}>
        {content}
      </h1>
    );
  }

  if (as === "h3") {
    return (
      <h3 ref={headingRef} className={mergedClass}>
        {content}
      </h3>
    );
  }

  return (
    <h2 ref={headingRef} className={mergedClass}>
      {content}
    </h2>
  );
}

export function RevealBlock({
  className,
  children,
  delay = 0,
  immediate = false,
}: {
  className?: string;
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
}) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay, ease: STANDARD_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: STANDARD_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 14 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: STANDARD_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
