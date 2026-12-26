import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { InnerPageHeader, ClosingCta } from "@/components/layout/inner-page-shell";
import {
  RevealBlock,
  RevealHeading,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/reveal";
import { BrandButton } from "@/components/ui/brand-button";
import { SERVICES_LIST, SITE_INFO } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Blanco Advisory",
  description:
    "Find what's missing. Blanco Advisory helps businesses improve how potential customers find, understand and contact them online.",
};

export default function BlancoAdvisoryPage() {
  return (
    <div>
      <InnerPageHeader
        title="Find what's missing."
        lead="Blanco Advisory helps businesses improve how potential customers find, understand and contact them online."
      >
        <div className="flex flex-wrap gap-4">
          <BrandButton href={SITE_INFO.websiteUrl} external>
            Visit blancoadvisory.com
          </BrandButton>
          <BrandButton
            href={SITE_INFO.linkedinCompany}
            external
            variant="secondary"
          >
            LinkedIn company page
          </BrandButton>
        </div>
      </InnerPageHeader>

      <section className="bg-[#E7ECEF]/80 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-5">
              <h2 className="font-heading text-2xl font-bold text-[#0B1B26] sm:text-3xl">
                Founder-led and evidence first
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#344957]">
                Every recommendation starts with observable facts: what AI systems
                actually say when asked real buyer questions, what sources appear,
                and where a visitor runs into confusion or friction trying to get
                in touch.
              </p>
              <div className="mt-6 rounded-xl bg-[#FFFFFF] p-5 shadow-xs ring-1 ring-[#0B1B26]/10">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1C7896]"
                  />
                  <p className="text-sm leading-relaxed font-medium text-[#0B1B26]">
                    No promises of AI rankings or placement.
                  </p>
                </div>
                <p className="mt-2 pl-8 text-xs leading-relaxed text-[#5B7282]">
                  Search engines and AI assistants evolve constantly. Blanco
                  Advisory provides documented observations and practical work, never
                  guaranteed positions or artificial traffic claims.
                </p>
              </div>
            </RevealBlock>

            <div className="lg:col-span-7">
              <RevealHeading
                as="h2"
                className="font-heading text-xl font-semibold text-[#0B1B26]"
              >
                Core practice areas
              </RevealHeading>
              <StaggerGroup className="mt-6 grid gap-5 sm:grid-cols-2">
                {SERVICES_LIST.map((service) => (
                  <StaggerItem key={service.slug}>
                    <Link
                      href={service.href}
                      className="group flex h-full flex-col justify-between rounded-xl bg-[#FFFFFF] p-6 shadow-xs ring-1 ring-[#0B1B26]/10 transition-all duration-300 hover:-translate-y-1 hover:ring-[#1C7896]/60 focus-visible:-translate-y-1 focus-visible:ring-2 focus-visible:ring-[#1C7896] focus-visible:outline-none"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-heading text-lg font-semibold text-[#0B1B26]">
                            {service.title}
                          </h3>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 text-[#1C7896] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#344957]">
                          {service.detail}
                        </p>
                      </div>
                      <p className="mt-4 text-xs text-[#5B7282]">
                        {service.pricingNote}
                      </p>
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
