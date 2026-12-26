import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { InnerPageHeader, ClosingCta } from "@/components/layout/inner-page-shell";
import {
  RevealBlock,
  RevealHeading,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/reveal";
import { BrandButton } from "@/components/ui/brand-button";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Clear pricing for Blanco Advisory: websites from $700 + $50/month, $750 founding-client AI visibility assessment, and technology quoted after discovery.",
};

const PRICING_TIERS = [
  {
    name: "Websites",
    price: "From $700",
    cadence: "+ $50 / month hosting and care",
    summary:
      "Standard one-page websites designed to clearly explain what you do, work smoothly on phones and make contacting you effortless.",
    notes: [
      "Larger multi-page sites quoted separately",
      "Full redesigns and e-commerce quoted separately",
      "Clear written scope before build starts",
    ],
    href: "/services/web-design",
    cta: "Website details",
  },
  {
    name: "AI visibility assessment",
    price: "$750",
    cadence: "Founding-client price (first 3 paying clients)",
    summary:
      "One-time independent assessment across ChatGPT and Google AI Mode testing 15 to 20 real buyer questions against three competitors.",
    notes: [
      "Includes dated evidence log and written findings",
      "Prioritized recommendations and live walkthrough",
      "Not an ongoing SEO retainer; no guarantees",
    ],
    href: "/services/ai-visibility",
    cta: "Assessment details",
  },
  {
    name: "Technology and automation",
    price: "Quoted after discovery",
    cadence: "Custom engineering, integrations & workflows",
    summary:
      "Advanced WordPress and WooCommerce, custom software and apps, technical discovery, software architecture, API integrations and process automation.",
    notes: [
      "Scoped after reviewing existing tools and needs",
      "Independent technical partners involved when appropriate",
      "Full transparency on who is involved before start",
    ],
    href: "/services/technology",
    cta: "Technology details",
  },
];

export default function PricingPage() {
  return (
    <div>
      <InnerPageHeader
        title="Plain-English pricing."
        lead="Standard scopes have straightforward starting rates. Custom engineering and integrations are scoped openly after a conversation."
      >
        <BrandButton href="/contact">Request a written scope</BrandButton>
      </InnerPageHeader>

      <section className="bg-[#E7ECEF]/80 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <StaggerGroup className="grid gap-6 md:grid-cols-3">
            {PRICING_TIERS.map((tier) => (
              <StaggerItem key={tier.name}>
                <article className="group flex h-full flex-col justify-between rounded-xl bg-[#FFFFFF] p-7 shadow-xs ring-1 ring-[#0B1B26]/10 transition-all duration-300 hover:-translate-y-1 hover:ring-[#1C7896]/60 sm:p-8">
                  <div>
                    <h2 className="font-heading text-xl font-semibold text-[#0B1B26]">
                      {tier.name}
                    </h2>
                    <p className="mt-3 font-heading text-3xl font-bold text-[#0B1B26]">
                      {tier.price}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#1C7896]">
                      {tier.cadence}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#344957]">
                      {tier.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5 pt-4">
                      {tier.notes.map((note) => (
                        <li key={note} className="flex items-start gap-2.5">
                          <CheckCircle2
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#1C7896]"
                          />
                          <span className="text-sm text-[#344957]">{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <Link
                      href={tier.href}
                      className="relative inline-flex items-center gap-1.5 py-0.5 text-sm font-medium text-[#1C7896] after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#1C7896] after:transition-transform after:duration-300 hover:text-[#0B1B26] hover:after:scale-x-100 focus-visible:text-[#0B1B26] focus-visible:after:scale-x-100 focus-visible:outline-none"
                    >
                      {tier.cta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <RevealBlock className="mt-10 rounded-xl bg-[#FFFFFF] p-7 shadow-xs ring-1 ring-[#1C7896]/25 sm:p-8">
            <RevealHeading
              as="h2"
              className="font-heading text-xl font-bold text-[#0B1B26] sm:text-2xl"
            >
              Scope and price in writing before any paid work.
            </RevealHeading>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#344957] sm:text-base">
              You never have to guess what an engagement includes, who is doing the
              work, or what it will cost before you approve it.
            </p>
          </RevealBlock>
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
