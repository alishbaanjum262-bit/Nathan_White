import type { Metadata } from "next";
import { InnerPageHeader, ClosingCta } from "@/components/layout/inner-page-shell";
import {
  RevealBlock,
  RevealHeading,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/reveal";
import { BrandButton } from "@/components/ui/brand-button";
import { SITE_INFO } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About Nathan White",
  description:
    "Nathan White's background in 15+ years of public service, founding Blanco Advisory in Fontana, California, education, values and capabilities.",
};

const VALUES = [
  {
    title: "Straightforward answers",
    body: "No jargon, inflated claims or vague retainers. You get clear observations about what is working, what is missing and what is worth fixing first.",
  },
  {
    title: "Transparent pricing",
    body: "Standard engagements have stated prices, custom technical scopes are estimated openly, and scope and price are confirmed in writing before paid work begins.",
  },
  {
    title: "Practical recommendations",
    body: "Recommendations are tied to real buyer questions and everyday usability so you can act on them without chasing unnecessary upgrades.",
  },
];

const SKILLS = [
  "Generative AI",
  "Artificial Intelligence",
  "AI Strategy",
  "Prompt Engineering",
  "Creative Direction",
  "Website Building",
  "Business Process Automation",
];

const MILESTONES = [
  {
    period: "15+ years",
    title: "Public service career",
    detail:
      "Built habits around accountability, accurate documentation and careful attention to detail when clarity matters most.",
  },
  {
    period: "October 2026",
    title: "Founded Blanco Advisory",
    detail:
      "Launched Blanco Advisory in Fontana, California to help businesses get found online, explain what they do and make it easy to get in touch.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <InnerPageHeader
        title="Founder-led, plain-English work."
        lead="I'm Nathan White, founder of Blanco Advisory in Fontana, California. More than 15 years in public service shaped how I work: careful documentation, honest answers and steady follow-through."
      />

      {/* Typographic background & credentials layout */}
      <section className="bg-[#E7ECEF]/80 py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <RevealBlock className="space-y-6 lg:col-span-5">
            <div className="rounded-xl bg-[#FFFFFF] p-7 shadow-xs ring-1 ring-[#0B1B26]/10">
              <p className="text-xs font-medium text-[#1C7896]">Founder</p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-[#0B1B26]">
                {SITE_INFO.founder}
              </h2>
              <p className="mt-2 text-sm text-[#344957]">
                {SITE_INFO.name}, {SITE_INFO.location}
              </p>
              <p className="mt-1 text-sm text-[#5B7282]">
                {SITE_INFO.remoteLine}
              </p>
            </div>

            <div className="rounded-xl bg-[#FFFFFF] p-7 shadow-xs ring-1 ring-[#0B1B26]/10">
              <p className="text-xs font-medium text-[#1C7896]">Education</p>
              <h2 className="mt-2 font-heading text-lg font-semibold text-[#0B1B26]">
                Ashford University
              </h2>
              <p className="mt-1 text-sm text-[#344957]">
                Bachelor&apos;s in Sociology, minor in Criminal Justice
              </p>
            </div>
          </RevealBlock>

          <div className="space-y-10 lg:col-span-7">
            <RevealBlock>
              <h2 className="font-heading text-2xl font-bold text-[#0B1B26] sm:text-3xl">
                Background and perspective
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#344957]">
                <p>
                  Before founding Blanco Advisory in October 2026, I spent more
                  than 15 years in public service. That environment taught me that
                  the details people gloss over are usually the ones that determine
                  whether something works when someone actually depends on it.
                </p>
                <p>
                  Today I focus on studying how modern search and AI tools
                  summarize local and independent businesses, building clear
                  websites, and automating repetitive operational bottlenecks. Too
                  often, capable companies explain their work vaguely or let
                  automated tools piece together incomplete answers.
                </p>
                <p>
                  I work directly with business owners remotely from Fontana,
                  California, keeping scope, pricing and communication plain and
                  predictable.
                </p>
              </div>
            </RevealBlock>

            <div className="space-y-4 pt-4">
              <h2 className="font-heading text-xl font-semibold text-[#0B1B26]">
                Key milestones
              </h2>
              <StaggerGroup className="grid gap-4 sm:grid-cols-2">
                {MILESTONES.map((item) => (
                  <StaggerItem
                    key={item.title}
                    className="rounded-xl bg-[#FFFFFF] p-6 shadow-xs ring-1 ring-[#0B1B26]/10"
                  >
                    <p className="text-xs font-medium text-[#1C7896]">
                      {item.period}
                    </p>
                    <h3 className="mt-2 font-heading text-base font-semibold text-[#0B1B26]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#344957]">
                      {item.detail}
                    </p>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <RevealHeading
              as="h2"
              className="font-heading text-2xl font-bold text-[#0B1B26] sm:text-4xl"
            >
              How I approach every engagement
            </RevealHeading>
          </div>

          <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-3">
            {VALUES.map((val) => (
              <StaggerItem
                key={val.title}
                className="rounded-xl bg-[#FFFFFF] p-7 shadow-xs ring-1 ring-[#0B1B26]/10 transition-all duration-300 hover:-translate-y-1 hover:ring-[#1C7896]/60"
              >
                <h3 className="font-heading text-xl font-semibold text-[#0B1B26]">
                  {val.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#344957]">
                  {val.body}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Skills */}
      <section className="bg-[#E7ECEF]/80 py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <RevealHeading
                as="h2"
                className="font-heading text-2xl font-bold text-[#0B1B26] sm:text-3xl"
              >
                Core capabilities
              </RevealHeading>
            </div>
            <BrandButton href="/services" variant="secondary">
              Explore services
            </BrandButton>
          </div>

          <RevealBlock delay={0.1} className="mt-8 flex flex-wrap gap-3">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className="rounded-lg bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#0B1B26] shadow-xs ring-1 ring-[#0B1B26]/10"
              >
                {skill}
              </span>
            ))}
          </RevealBlock>
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
