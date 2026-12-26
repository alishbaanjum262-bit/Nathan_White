"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Mail } from "lucide-react";
import { FOOTER_COLUMNS, SITE_INFO } from "@/lib/site-data";
import { BrandButton } from "@/components/ui/brand-button";

interface LiveClocks {
  fontana: string;
  newYork: string;
  local: string;
  year: number;
}

function formatClock(date: Date, timeZone?: string): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    ...(timeZone ? { timeZone } : {}),
  }).format(date);
}

export function SiteFooter() {
  const router = useRouter();
  const [emailInput, setEmailInput] = useState("");
  const [clocks, setClocks] = useState<LiveClocks>({
    fontana: "--:--",
    newYork: "--:--",
    local: "--:--",
    year: 2026,
  });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setClocks({
        fontana: formatClock(now, "America/Los_Angeles"),
        newYork: formatClock(now, "America/New_York"),
        local: formatClock(now),
        year: now.getFullYear(),
      });
    };

    update();
    const interval = window.setInterval(update, 30000);
    return () => window.clearInterval(interval);
  }, []);

  const handleFooterEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = emailInput.trim();
    const target = trimmed
      ? `/contact?email=${encodeURIComponent(trimmed)}`
      : "/contact";
    router.push(target);
  };

  return (
    <footer className="relative z-10 bg-[#E7ECEF] pt-12 pb-8 text-[#344957] sm:pt-14">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* Top row: Brand + Email CTA left, 3 link columns right */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C7896]"
            >
              <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-[#01121C]">
                <Image
                  src="/logo.png"
                  alt="Blanco Advisory logo"
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </span>
              <span className="font-heading text-lg font-semibold text-[#0B1B26]">
                {SITE_INFO.name}
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-base leading-relaxed text-[#344957]">
              Helping businesses get found, build trust and work smarter.
            </p>

            <form
              onSubmit={handleFooterEmailSubmit}
              className="mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
              aria-label="Start an inquiry with your email"
            >
              <label htmlFor="footer-email" className="sr-only">
                Your email address
              </label>
              <input
                id="footer-email"
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="you@company.com"
                className="h-12 flex-1 rounded-lg bg-[#FFFFFF] px-4 text-sm text-[#0B1B26] ring-1 ring-[#0B1B26]/15 placeholder:text-[#5B7282] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C7896]"
              />
              <BrandButton type="submit" className="shrink-0">
                Get in touch
              </BrandButton>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-8">
            <div>
              <h2 className="font-heading text-sm font-semibold text-[#0B1B26]">
                Services
              </h2>
              <ul className="mt-4 space-y-3">
                {FOOTER_COLUMNS.services.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="relative inline-block py-0.5 text-sm text-[#344957] transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#1C7896] after:transition-transform after:duration-300 hover:text-[#0B1B26] hover:after:scale-x-100 focus-visible:text-[#0B1B26] focus-visible:after:scale-x-100 focus-visible:outline-none"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-sm font-semibold text-[#0B1B26]">
                Company
              </h2>
              <ul className="mt-4 space-y-3">
                {FOOTER_COLUMNS.company.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="relative inline-block py-0.5 text-sm text-[#344957] transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#1C7896] after:transition-transform after:duration-300 hover:text-[#0B1B26] hover:after:scale-x-100 focus-visible:text-[#0B1B26] focus-visible:after:scale-x-100 focus-visible:outline-none"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-heading text-sm font-semibold text-[#0B1B26]">
                Resources
              </h2>
              <ul className="mt-4 space-y-3">
                {FOOTER_COLUMNS.resources.map((link) => (
                  <li key={link.href}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative inline-block py-0.5 text-sm text-[#344957] transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#1C7896] after:transition-transform after:duration-300 hover:text-[#0B1B26] hover:after:scale-x-100 focus-visible:text-[#0B1B26] focus-visible:after:scale-x-100 focus-visible:outline-none"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="relative inline-block py-0.5 text-sm text-[#344957] transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#1C7896] after:transition-transform after:duration-300 hover:text-[#0B1B26] hover:after:scale-x-100 focus-visible:text-[#0B1B26] focus-visible:after:scale-x-100 focus-visible:outline-none"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Status + Live Clocks */}
        <div className="mt-10 flex flex-col gap-4 pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3 text-sm text-[#344957]">
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[#1C7896]"
            />
            <span>{SITE_INFO.remoteLine}</span>
          </div>

          <div
            aria-label="Current local times"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#5B7282] sm:text-sm"
          >
            <div>
              <span>Fontana: </span>
              <span className="font-medium tabular-nums text-[#0B1B26]">
                {clocks.fontana}
              </span>
            </div>
            <div>
              <span>New York: </span>
              <span className="font-medium tabular-nums text-[#0B1B26]">
                {clocks.newYork}
              </span>
            </div>
            <div>
              <span>Your time: </span>
              <span className="font-medium tabular-nums text-[#0B1B26]">
                {clocks.local}
              </span>
            </div>
          </div>
        </div>

        {/* Giant NATHAN wordmark rising into view on scroll with mirrored fade reflection */}
        <div aria-hidden="true" className="mt-8 overflow-hidden select-none">
          <motion.div
            initial={{ y: "36%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <span className="block w-full text-center font-heading text-[clamp(3.2rem,14.5vw,10.5rem)] leading-[0.84] font-bold tracking-[-0.04em] text-[#0B1B26]">
              NATHAN
            </span>
            <span
              className="mt-1 block w-full -scale-y-100 text-center font-heading text-[clamp(3.2rem,14.5vw,10.5rem)] leading-[0.84] font-bold tracking-[-0.04em] text-[#1C7896]/25"
              style={{
                maskImage: "linear-gradient(to top, rgba(0,0,0,0.4), transparent 70%)",
                WebkitMaskImage:
                  "linear-gradient(to top, rgba(0,0,0,0.4), transparent 70%)",
              }}
            >
              NATHAN
            </span>
          </motion.div>
        </div>

        {/* Bottom row */}
        <div className="mt-8 flex flex-col gap-4 pt-6 text-xs text-[#5B7282] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
            <span>
              &copy; {clocks.year} {SITE_INFO.name}
            </span>
            <span>Not a law firm and does not provide legal advice.</span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/privacy"
              className="text-[#5B7282] transition-colors hover:text-[#0B1B26] focus-visible:text-[#0B1B26]"
            >
              Privacy
            </Link>
            <a
              href={SITE_INFO.linkedinPersonal}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nathan White on LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#FFFFFF] text-[#344957] ring-1 ring-[#0B1B26]/10 transition-colors hover:text-[#1C7896] focus-visible:ring-[#1C7896]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
            </a>
            <a
              href={`mailto:${SITE_INFO.email}`}
              aria-label={`Email ${SITE_INFO.email}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#FFFFFF] text-[#344957] ring-1 ring-[#0B1B26]/10 transition-colors hover:text-[#1C7896] focus-visible:ring-[#1C7896]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
