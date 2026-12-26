import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { InnerPageHeader, ClosingCta } from "@/components/layout/inner-page-shell";
import {
  RevealBlock,
  RevealHeading,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/reveal";
import { BrandButton } from "@/components/ui/brand-button";

export const metadata: Metadata = {
  title: "Technology & Automation",
  description:
    "Advanced WordPress and WooCommerce, custom software and apps, technical discovery, software architecture, API integrations and business process automation.",
};

const TECH_AREAS = [
  {
    title: "Advanced WordPress and WooCommerce",
    body: "Structured stores, custom functionality, performance cleanup and dependable site architecture when standard templates fall short.",
  },
  {
    title: "Custom software and apps",
    body: "Purpose-built tools and web applications scoped around a real operational need rather than bloated off-the-shelf subscriptions.",
  },
  {
    title: "Technical discovery and planning",
    body: "Clear requirement mapping, feasibility review and milestone planning before committing budget to engineering.",
  },
  {
    title: "Software architecture",
    body: "Clean data models, integration boundaries and maintainable system design tailored to the size of your team.",
  },
  {
    title: "API integrations",
    body: "Connecting existing tools, forms, CRMs and data sources reliably so information flows without manual copy-paste.",
  },
  {
    title: "Business process automation & AI-powered solutions",
    body: "Reducing repetitive administrative steps with dependable workflows and carefully scoped AI capabilities where they solve a clear problem.",
  },
];

export default function TechnologyPage() {
  return (
    <div>
      <InnerPageHeader
        title="Technology and automation that fit the problem."
        lead="From technical discovery and software architecture to API integrations, advanced WordPress and business process automation, scoped after listening first."
      >
        <BrandButton href="/contact">Start technical discovery</BrandButton>
      </InnerPageHeader>

      <section className="bg-[#E7ECEF]/80 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <RevealHeading
            as="h2"
            className="font-heading text-2xl font-bold text-[#0B1B26] sm:text-4xl"
          >
            Capabilities
          </RevealHeading>

          <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TECH_AREAS.map((area) => (
              <StaggerItem
                key={area.title}
                className="rounded-xl bg-[#FFFFFF] p-7 shadow-xs ring-1 ring-[#0B1B26]/10 transition-all duration-300 hover:-translate-y-1 hover:ring-[#1C7896]/60"
              >
                <h3 className="font-heading text-xl font-semibold text-[#0B1B26]">
                  {area.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#344957]">
                  {area.body}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-12">
          <RevealBlock className="rounded-xl bg-[#FFFFFF] p-8 shadow-xs ring-1 ring-[#1C7896]/30 lg:col-span-6">
            <p className="text-xs font-medium text-[#1C7896]">Pricing</p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#0B1B26]">
              Quoted after discovery
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#344957]">
              Technical work varies widely in complexity. We review your current
              stack, requirements and constraints first, then issue a written scope
              and price.
            </p>
          </RevealBlock>

          <RevealBlock
            delay={0.1}
            className="rounded-xl bg-[#FFFFFF] p-8 shadow-xs ring-1 ring-[#0B1B26]/10 lg:col-span-6"
          >
            <h2 className="font-heading text-xl font-semibold text-[#0B1B26]">
              How delivery is structured
            </h2>
            <ul className="mt-5 space-y-4 text-sm leading-relaxed text-[#344957] sm:text-base">
              <li className="flex items-start gap-3">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#1C7896]"
                />
                <span>
                  Delivered with independent technical partners where appropriate.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#1C7896]"
                />
                <span>
                  You know who is involved and what each milestone covers before
                  work begins.
                </span>
              </li>
            </ul>
          </RevealBlock>
        </div>
      </section>

      <ClosingCta
        heading="Have a technical bottleneck or integration in mind?"
        body="Describe what systems you use today and where manual effort slows you down."
      />
    </div>
  );
}
