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
  title: "Websites & Web Design",
  description:
    "Web design, web development and WordPress design from Blanco Advisory. Standard one-page websites from $700 plus $50/month hosting and care.",
};

const WEB_CAPABILITIES = [
  {
    title: "Web design",
    body: "Clean layout, clear hierarchy and readable typography so visitors grasp what you offer within seconds.",
  },
  {
    title: "Web development",
    body: "Responsive builds tested across phone and desktop screens with fast loading and straightforward contact paths.",
  },
  {
    title: "WordPress design",
    body: "Practical WordPress sites structured so your team can update core pages and keep details accurate.",
  },
];

const INCLUDED_BASICS = [
  "Clear explanation of what you do, who you help and where you operate",
  "Mobile-friendly layout designed for readability on phones first",
  "Direct, friction-free ways for customers to call, email or send an inquiry",
  "Optional monthly hosting and care plan so updates and maintenance stay covered",
];

export default function WebDesignPage() {
  return (
    <div>
      <InnerPageHeader
        title="Websites built to explain what you do."
        lead="Web design, web development and WordPress design focused on clarity, mobile usability and making it simple for prospective customers to get in touch."
      >
        <div className="flex flex-wrap gap-4">
          <BrandButton href="/contact">Discuss a website</BrandButton>
          <BrandButton href="/work" variant="secondary">
            See website projects
          </BrandButton>
        </div>
      </InnerPageHeader>

      <section className="bg-[#E7ECEF]/80 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <RevealHeading
            as="h2"
            className="font-heading text-2xl font-bold text-[#0B1B26] sm:text-4xl"
          >
            Focused on how visitors actually use your site
          </RevealHeading>

          <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-3">
            {WEB_CAPABILITIES.map((cap) => (
              <StaggerItem
                key={cap.title}
                className="rounded-xl bg-[#FFFFFF] p-7 shadow-xs ring-1 ring-[#0B1B26]/10 transition-all duration-300 hover:-translate-y-1 hover:ring-[#1C7896]/60"
              >
                <h3 className="font-heading text-xl font-semibold text-[#0B1B26]">
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#344957]">
                  {cap.body}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <RevealBlock className="lg:col-span-6">
            <h2 className="font-heading text-2xl font-bold text-[#0B1B26] sm:text-3xl">
              Transparent website pricing
            </h2>
            <div className="mt-6 rounded-xl bg-[#FFFFFF] p-7 shadow-xs ring-1 ring-[#1C7896]/30">
              <p className="text-sm font-medium text-[#1C7896]">
                Standard one-page websites
              </p>
              <p className="mt-2 font-heading text-3xl font-bold text-[#0B1B26] sm:text-4xl">
                From $700
              </p>
              <p className="mt-2 text-base text-[#344957]">
                Plus <strong className="text-[#0B1B26]">$50 a month</strong> for
                hosting and care.
              </p>
              <p className="mt-5 text-sm leading-relaxed text-[#5B7282]">
                Larger multi-page sites, full redesigns and e-commerce builds are
                quoted separately after we review what you need.
              </p>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.1} className="lg:col-span-6">
            <div className="rounded-xl bg-[#FFFFFF] p-7 shadow-xs ring-1 ring-[#0B1B26]/10">
              <h2 className="font-heading text-xl font-semibold text-[#0B1B26]">
                Every website prioritizes
              </h2>
              <ul className="mt-6 space-y-4">
                {INCLUDED_BASICS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1C7896]"
                    />
                    <span className="text-sm leading-relaxed text-[#344957] sm:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealBlock>
        </div>
      </section>

      <ClosingCta
        heading="Need a clear, dependable website?"
        body="Tell me what your business does and what your current site is missing. Scope and price are confirmed in writing before paid work starts."
      />
    </div>
  );
}
