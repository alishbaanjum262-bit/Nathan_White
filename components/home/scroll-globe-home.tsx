"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Globe as GlobeIcon, Mail } from "lucide-react";
import {
  HOME_GLOBE_POSITIONS,
  INSIGHTS_LIST,
  SERVICES_LIST,
  SITE_INFO,
  WORK_WEBSITES,
  type GlobePosition,
} from "@/lib/site-data";
import { useGlobePosition } from "@/components/globe/globe-context";
import { BrandButton } from "@/components/ui/brand-button";
import {
  RevealBlock,
  RevealHeading,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const SECTION_LABELS = [
  "Hero",
  "About",
  "Services",
  "AI visibility",
  "Work",
  "Insights",
  "Contact",
];

const HERO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function getSafePosition(index: number): GlobePosition {
  if (HOME_GLOBE_POSITIONS.length === 0) {
    return { top: "50%", left: "50%", scale: 1 };
  }
  const safeIndex = Math.max(0, Math.min(index, HOME_GLOBE_POSITIONS.length - 1));
  return HOME_GLOBE_POSITIONS[safeIndex];
}

export function ScrollGlobeHome() {
  const { setImmediateTarget } = useGlobePosition();
  const sectionRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeSection, setActiveSection] = useState<number>(0);

  const homeInsights = INSIGHTS_LIST.slice(0, 3);

  const computeScrollGlobe = useCallback(() => {
    const sections = sectionRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const viewportCenter = window.scrollY + window.innerHeight * 0.5;
    const centers = sections.map((el) => {
      const rect = el.getBoundingClientRect();
      return window.scrollY + rect.top + rect.height * 0.5;
    });

    let nearestIdx = 0;
    let nearestDist = Infinity;
    for (let i = 0; i < centers.length; i++) {
      const dist = Math.abs(viewportCenter - centers[i]);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearestIdx = i;
      }
    }
    setActiveSection((prev) => (prev === nearestIdx ? prev : nearestIdx));

    if (viewportCenter <= centers[0]) {
      setImmediateTarget(getSafePosition(0));
      return;
    }

    const lastIdx = centers.length - 1;
    if (viewportCenter >= centers[lastIdx]) {
      setImmediateTarget(getSafePosition(lastIdx));
      return;
    }

    for (let i = 0; i < lastIdx; i++) {
      const start = centers[i];
      const end = centers[i + 1];
      if (viewportCenter >= start && viewportCenter <= end) {
        const span = Math.max(end - start, 1);
        const progress = Math.max(0, Math.min(1, (viewportCenter - start) / span));
        const fromPos = getSafePosition(i);
        const toPos = getSafePosition(i + 1);

        const top = lerp(parseFloat(fromPos.top), parseFloat(toPos.top), progress);
        const left = lerp(
          parseFloat(fromPos.left),
          parseFloat(toPos.left),
          progress
        );
        const scale = lerp(fromPos.scale, toPos.scale, progress);

        setImmediateTarget({
          top: `${top.toFixed(2)}%`,
          left: `${left.toFixed(2)}%`,
          scale,
        });
        return;
      }
    }
  }, [setImmediateTarget]);

  useEffect(() => {
    computeScrollGlobe();
    window.addEventListener("scroll", computeScrollGlobe, { passive: true });
    window.addEventListener("resize", computeScrollGlobe, { passive: true });
    return () => {
      window.removeEventListener("scroll", computeScrollGlobe);
      window.removeEventListener("resize", computeScrollGlobe);
    };
  }, [computeScrollGlobe]);

  const scrollToSection = (index: number) => {
    const targetEl = sectionRefs.current[index];
    if (!targetEl) return;
    targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="relative w-full">
      {/* Right-side section indicator dots on desktop */}
      <nav
        aria-label="Home section progress"
        className="fixed top-1/2 right-6 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        {SECTION_LABELS.map((label, idx) => {
          const isActive = activeSection === idx;
          return (
            <button
              key={label}
              type="button"
              onClick={() => scrollToSection(idx)}
              aria-label={`Jump to ${label} section`}
              aria-current={isActive ? "true" : undefined}
              className="group flex items-center gap-3 py-0.5 focus-visible:outline-none"
            >
              <span
                className={cn(
                  "text-xs font-medium transition-opacity duration-300",
                  isActive
                    ? "text-[#0B1B26] opacity-100"
                    : "text-[#5B7282] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                )}
              >
                {label}
              </span>
              <span
                className={cn(
                  "block rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  "group-focus-visible:ring-2 group-focus-visible:ring-[#1C7896]",
                  isActive
                    ? "h-2.5 w-2.5 bg-[#1C7896]"
                    : "h-2 w-2 bg-[#5B7282]/45 group-hover:bg-[#1C7896]"
                )}
              />
            </button>
          );
        })}
      </nav>

      {/* 1. HERO (centered, isolate wrapper, ash-white/off-white background) */}
      <section
        ref={(el) => {
          sectionRefs.current[0] = el;
        }}
        className="relative isolate flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#F2F4F6]/65 px-5 pt-28 pb-24 text-center sm:px-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div
            className="absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full opacity-[0.2]"
            style={{
              background:
                "radial-gradient(closest-side, #2D93B2 0%, #DCE5EA 55%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 50% at 50% 42%, rgba(242,244,246,0.82), rgba(242,244,246,0.3) 72%, transparent)",
            }}
          />
        </div>

        <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
          <h1 className="font-heading text-4xl leading-[1.12] font-bold tracking-tight sm:text-6xl lg:text-[4.25rem]">
            <span className="block overflow-hidden pb-1.5 -mb-1.5">
              <motion.span
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.05, ease: HERO_EASE }}
                className="inline-block text-[#0B1B26]"
              >
                AI can recommend your business.
              </motion.span>
            </span>
            <span className="mt-1.5 block overflow-hidden pb-1.5 -mb-1.5">
              <motion.span
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.12, ease: HERO_EASE }}
                className="inline-block text-[#1C7896]"
              >
                But is it getting you right?
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: HERO_EASE }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#344957] sm:text-lg"
          >
            I&apos;m Nathan White, founder of Blanco Advisory. I help businesses get
            found online, explain what they do and make it easy to get in touch.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: HERO_EASE }}
            className="mt-9 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
          >
            <BrandButton href="/contact" magnetic className="w-full sm:w-auto">
              Start a conversation
            </BrandButton>
            <BrandButton
              href="/work"
              variant="secondary"
              magnetic
              className="w-full sm:w-auto"
            >
              See the work
            </BrandButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.3, ease: HERO_EASE }}
            className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-medium tracking-[0.24em] text-[#5B7282] uppercase sm:text-xs"
          >
            <span>AI VISIBILITY</span>
            <span>CUSTOMER DISCOVERY</span>
            <span>BLANCOADVISORY.COM</span>
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT (transparent background, Earth 50% / 78% / 1.2, single Nathan portrait) */}
      <section
        ref={(el) => {
          sectionRefs.current[1] = el;
        }}
        className="relative flex min-h-[78vh] w-full items-center bg-transparent py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 72% 75% at 28% 50%, rgba(242,244,246,0.94), rgba(242,244,246,0.55) 68%, transparent)",
          }}
        />
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <RevealBlock className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl bg-[#FFFFFF] p-2.5 shadow-sm ring-1 ring-[#0B1B26]/10">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#E7ECEF]">
                <Image
                  src="/nathan.jpg"
                  alt="Nathan White, Founder of Blanco Advisory"
                  fill
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover object-top"
                />
              </div>
              <div className="px-2 pt-3 pb-1">
                <p className="font-heading text-base font-semibold text-[#0B1B26]">
                  {SITE_INFO.founder}
                </p>
                <p className="text-xs text-[#5B7282]">
                  Founder, {SITE_INFO.name}
                </p>
              </div>
            </div>
          </RevealBlock>

          <div className="max-w-xl lg:col-span-5">
            <RevealHeading
              as="h2"
              className="font-heading text-3xl font-bold text-[#0B1B26] sm:text-5xl"
            >
              Founder-led, plain-English work.
            </RevealHeading>
            <RevealBlock delay={0.1}>
              <p className="mt-6 text-base leading-relaxed text-[#344957] sm:text-lg">
                More than 15 years in public service taught me that accountability,
                documentation and attention to detail matter. I bring the same
                approach to client work: a clear scope, honest answers and practical
                recommendations.
              </p>
            </RevealBlock>
            <RevealBlock delay={0.18} className="mt-8">
              <BrandButton href="/about" variant="secondary">
                Read my story
              </BrandButton>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 3. SERVICES (--surface semi-transparent, Earth 50% / 16% / 1.1) */}
      <section
        ref={(el) => {
          sectionRefs.current[2] = el;
        }}
        className="relative w-full bg-[#E7ECEF]/80 py-24 sm:py-32"
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <RevealHeading
                as="h2"
                className="font-heading text-3xl font-bold text-[#0B1B26] sm:text-5xl"
              >
                Three ways I can help.
              </RevealHeading>
            </div>
            <RevealBlock delay={0.1}>
              <Link
                href="/services"
                className="relative inline-flex items-center gap-1.5 py-1 text-sm font-medium text-[#1C7896] after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#1C7896] after:transition-transform after:duration-300 hover:text-[#0B1B26] hover:after:scale-x-100 focus-visible:text-[#0B1B26] focus-visible:after:scale-x-100 focus-visible:outline-none"
              >
                Compare all services
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </RevealBlock>
          </div>

          <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-3">
            {SERVICES_LIST.map((service) => (
              <StaggerItem key={service.slug}>
                <Link
                  href={service.href}
                  className="group relative flex h-full flex-col justify-between rounded-xl bg-[#FFFFFF]/95 p-7 shadow-xs ring-1 ring-[#0B1B26]/10 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:ring-[#1C7896]/60 focus-visible:-translate-y-1 focus-visible:ring-2 focus-visible:ring-[#1C7896] focus-visible:outline-none"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-heading text-xl font-semibold text-[#0B1B26] sm:text-2xl">
                        {service.title}
                      </h3>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0 text-[#1C7896] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#344957] sm:text-base">
                      {service.summary}
                    </p>
                  </div>

                  <p className="mt-6 text-xs font-medium text-[#5B7282]">
                    {service.pricingNote}
                  </p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4. AI VISIBILITY (--deep semi-transparent, Earth 40% / 82% / 1.6) */}
      <section
        ref={(el) => {
          sectionRefs.current[3] = el;
        }}
        className="relative flex min-h-[82vh] w-full items-center bg-[#DCE5EA]/65 py-24 sm:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 68% 75% at 28% 50%, rgba(242,244,246,0.9), rgba(242,244,246,0.4) 68%, transparent)",
          }}
        />
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <RevealHeading
              as="h2"
              className="font-heading text-3xl font-bold text-[#0B1B26] sm:text-5xl"
            >
              What is AI telling your customers?
            </RevealHeading>

            <StaggerGroup className="mt-8 space-y-4">
              {[
                "15 to 20 real buyer questions on ChatGPT and Google AI Mode",
                "Comparison with three competitors you choose",
                "Dated evidence log, prioritized recommendations and a walkthrough",
              ].map((point) => (
                <StaggerItem
                  key={point}
                  className="flex items-start gap-3.5 rounded-lg bg-[#FFFFFF]/95 px-5 py-4 shadow-xs ring-1 ring-[#0B1B26]/10"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1C7896]"
                  />
                  <span className="text-sm leading-relaxed text-[#0B1B26] sm:text-base">
                    {point}
                  </span>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <RevealBlock delay={0.2} className="mt-8">
              <BrandButton href="/services/ai-visibility">
                How the assessment works
              </BrandButton>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 5. WORK (transparent background, Earth 18% / 86% / 0.85) */}
      <section
        ref={(el) => {
          sectionRefs.current[4] = el;
        }}
        className="relative w-full bg-transparent py-24 sm:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 35% 40%, rgba(242,244,246,0.92), rgba(242,244,246,0.5) 70%, transparent)",
          }}
        />
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <RevealHeading
                as="h2"
                className="font-heading text-3xl font-bold text-[#0B1B26] sm:text-5xl"
              >
                Work you can visit.
              </RevealHeading>
            </div>
            <RevealBlock delay={0.1}>
              <BrandButton href="/work" variant="secondary">
                See all work
              </BrandButton>
            </RevealBlock>
          </div>

          <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-3">
            {WORK_WEBSITES.map((site) => (
              <StaggerItem key={site.id}>
                <article className="group flex h-full flex-col justify-between rounded-xl bg-[#FFFFFF]/95 p-7 shadow-xs ring-1 ring-[#0B1B26]/10 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:ring-[#1C7896]/60 focus-within:-translate-y-1 focus-within:ring-2 focus-within:ring-[#1C7896]">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#1C7896]">
                      <GlobeIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{site.domain}</span>
                    </div>
                    <h3 className="mt-3 font-heading text-xl font-semibold text-[#0B1B26]">
                      {site.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#344957]">
                      {site.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4">
                    <span className="text-xs font-medium text-[#5B7282]">
                      {site.label}
                    </span>
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative inline-flex items-center gap-1.5 py-0.5 text-sm font-medium text-[#1C7896] after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#1C7896] after:transition-transform after:duration-300 hover:text-[#0B1B26] hover:after:scale-x-100 focus-visible:text-[#0B1B26] focus-visible:after:scale-x-100 focus-visible:outline-none"
                    >
                      Visit site
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 6. INSIGHTS (--surface semi-transparent, Earth 55% / 14% / 1.0) */}
      <section
        ref={(el) => {
          sectionRefs.current[5] = el;
        }}
        className="relative w-full bg-[#E7ECEF]/80 py-24 sm:py-32"
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <RevealHeading
                as="h2"
                className="font-heading text-3xl font-bold text-[#0B1B26] sm:text-5xl"
              >
                Notes on AI search.
              </RevealHeading>
            </div>
            <RevealBlock delay={0.1}>
              <BrandButton href="/insights" variant="secondary">
                Read the insights
              </BrandButton>
            </RevealBlock>
          </div>

          <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-3">
            {homeInsights.map((article) => (
              <StaggerItem key={article.id}>
                <article className="group flex h-full flex-col justify-between rounded-xl bg-[#FFFFFF]/95 p-7 shadow-xs ring-1 ring-[#0B1B26]/10 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:ring-[#1C7896]/60 focus-within:-translate-y-1 focus-within:ring-2 focus-within:ring-[#1C7896]">
                  <div>
                    <p className="text-xs font-medium text-[#1C7896]">
                      {article.topic}
                    </p>
                    <h3 className="mt-2 font-heading text-xl font-semibold text-[#0B1B26]">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#344957]">
                      {article.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4">
                    <a
                      href={article.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative inline-flex items-center gap-1.5 py-0.5 text-sm font-medium text-[#1C7896] after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#1C7896] after:transition-transform after:duration-300 hover:text-[#0B1B26] hover:after:scale-x-100 focus-visible:text-[#0B1B26] focus-visible:after:scale-x-100 focus-visible:outline-none"
                    >
                      Read on LinkedIn
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 7. CONTACT (fade into --deep 70%, Earth 102% / 50% / 2.0) */}
      <section
        ref={(el) => {
          sectionRefs.current[6] = el;
        }}
        className="relative flex min-h-[76vh] w-full items-center py-24 sm:py-32"
        style={{
          background:
            "linear-gradient(to bottom, rgba(242,244,246,0.2) 0%, rgba(220,229,234,0.75) 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 50% 45%, rgba(242,244,246,0.88), transparent 80%)",
          }}
        />
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center sm:px-8">
          <RevealHeading
            as="h2"
            className="font-heading text-3xl font-bold text-[#0B1B26] sm:text-5xl"
          >
            Tell me about your business.
          </RevealHeading>
          <RevealBlock delay={0.1}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#344957] sm:text-lg">
              Scope and price are confirmed in writing before any paid work begins.
            </p>
          </RevealBlock>
          <RevealBlock
            delay={0.18}
            className="mt-9 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
          >
            <BrandButton
              href={`mailto:${SITE_INFO.email}`}
              external
              className="w-full sm:w-auto"
            >
              <span className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Nathan
              </span>
            </BrandButton>
            <BrandButton
              href={SITE_INFO.linkedinPersonal}
              external
              variant="secondary"
              className="w-full sm:w-auto"
            >
              Connect on LinkedIn
            </BrandButton>
          </RevealBlock>
          <RevealBlock delay={0.24} className="mt-5">
            <Link
              href="/contact"
              className="relative inline-block py-0.5 text-sm text-[#5B7282] after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#1C7896] after:transition-transform after:duration-300 hover:text-[#0B1B26] hover:after:scale-x-100 focus-visible:text-[#0B1B26] focus-visible:after:scale-x-100 focus-visible:outline-none"
            >
              Or use the inquiry form on the Contact page
            </Link>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
