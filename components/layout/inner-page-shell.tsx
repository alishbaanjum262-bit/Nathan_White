import React from "react";
import { RevealBlock, RevealHeading } from "@/components/ui/reveal";
import { BrandButton } from "@/components/ui/brand-button";

interface InnerPageHeaderProps {
  title: string;
  lead: string;
  children?: React.ReactNode;
}

export function InnerPageHeader({ title, lead, children }: InnerPageHeaderProps) {
  return (
    <section className="relative pt-32 pb-14 sm:pt-36 sm:pb-16">
      {/* Soft off-white radial scrim behind text column for readability over the Earth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 75% 70% at 25% 45%, rgba(242,244,246,0.92), rgba(242,244,246,0.45) 70%, transparent)",
        }}
      />
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <RevealHeading
            as="h1"
            immediate
            delay={0.05}
            className="font-heading text-3xl leading-[1.12] font-bold tracking-tight text-[#0B1B26] sm:text-5xl"
          >
            {title}
          </RevealHeading>
          <RevealBlock immediate delay={0.14}>
            <p className="mt-5 text-base leading-relaxed text-[#344957] sm:text-lg">
              {lead}
            </p>
          </RevealBlock>
          {children && (
            <RevealBlock immediate delay={0.22} className="mt-7">
              {children}
            </RevealBlock>
          )}
        </div>
      </div>
    </section>
  );
}

interface ClosingCtaProps {
  heading?: string;
  body?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function ClosingCta({
  heading = "Tell me about your business.",
  body = "Scope and price are confirmed in writing before any paid work begins.",
  primaryLabel = "Start a conversation",
  primaryHref = "/contact",
  secondaryLabel = "See pricing",
  secondaryHref = "/pricing",
}: ClosingCtaProps) {
  return (
    <section className="bg-[#DCE5EA]/70 py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <RevealHeading
              as="h2"
              className="font-heading text-2xl font-bold text-[#0B1B26] sm:text-4xl"
            >
              {heading}
            </RevealHeading>
            <RevealBlock delay={0.1}>
              <p className="mt-4 text-base leading-relaxed text-[#344957]">
                {body}
              </p>
            </RevealBlock>
          </div>
          <RevealBlock delay={0.16} className="flex flex-wrap items-center gap-4">
            <BrandButton href={primaryHref}>{primaryLabel}</BrandButton>
            {secondaryLabel && secondaryHref && (
              <BrandButton href={secondaryHref} variant="secondary">
                {secondaryLabel}
              </BrandButton>
            )}
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
