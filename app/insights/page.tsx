import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { InnerPageHeader, ClosingCta } from "@/components/layout/inner-page-shell";
import { StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { BrandButton } from "@/components/ui/brand-button";
import { INSIGHTS_LIST, SITE_INFO } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Notes and articles by Nathan White on AI search behavior, website clarity and measurement.",
};

export default function InsightsPage() {
  return (
    <div>
      <InnerPageHeader
        title="Notes on AI search and website clarity."
        lead="Short articles published on LinkedIn covering how AI search processes buyer questions and how to separate useful improvements from noise."
      >
        <BrandButton href={SITE_INFO.linkedinPersonal} external>
          Follow Nathan on LinkedIn
        </BrandButton>
      </InnerPageHeader>

      <section className="bg-[#E7ECEF]/80 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <StaggerGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INSIGHTS_LIST.map((article) => (
              <StaggerItem key={article.id}>
                <article className="group flex h-full flex-col justify-between rounded-xl bg-[#FFFFFF] p-7 shadow-xs ring-1 ring-[#0B1B26]/10 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:ring-[#1C7896]/60 focus-within:-translate-y-1 focus-within:ring-2 focus-within:ring-[#1C7896]">
                  <div>
                    <p className="text-xs font-medium text-[#1C7896]">
                      {article.topic}
                    </p>
                    <h2 className="mt-2 font-heading text-xl font-semibold text-[#0B1B26]">
                      {article.title}
                    </h2>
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

      <ClosingCta />
    </div>
  );
}
