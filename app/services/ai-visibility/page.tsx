import type { Metadata } from "next";
import { CheckCircle2, FileText, Search, ShieldAlert } from "lucide-react";
import { InnerPageHeader, ClosingCta } from "@/components/layout/inner-page-shell";
import {
  RevealBlock,
  RevealHeading,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/reveal";
import { BrandButton } from "@/components/ui/brand-button";

export const metadata: Metadata = {
  title: "AI Visibility Assessments",
  description:
    "An independent assessment of what ChatGPT and Google AI Mode tell people looking for a business like yours. $750 founding-client price.",
};

const ASSESSMENT_SCOPE = [
  {
    icon: Search,
    title: "15 to 20 buyer questions across separate days",
    body: "Real customer questions tested on ChatGPT and Google AI Mode across multiple days to see how consistently your business appears and how it is described.",
  },
  {
    icon: FileText,
    title: "Comparison with three competitors you choose",
    body: "Side-by-side comparison against three competing businesses you select, documenting which sources AI systems cite when forming their answers.",
  },
  {
    icon: ShieldAlert,
    title: "Inquiry path, friction and automation review",
    body: "Your path from discovery to inquiry is checked firsthand, flagging website friction, accessibility and privacy concerns, and practical automation opportunities.",
  },
];

const DELIVERABLES = [
  {
    title: "Dated evidence log",
    description:
      "Timestamps, exact prompts tested across separate days, screenshots or transcripts of outputs, and the sources displayed.",
  },
  {
    title: "Written findings",
    description:
      "Plain-English summary of where your business appears, how competitors are positioned, and where facts or contact paths are inaccurate or missing.",
  },
  {
    title: "Prioritized recommendations",
    description:
      "Specific, ordered actions covering website clarity, structural fixes, accessibility or privacy gaps, and workflow opportunities.",
  },
  {
    title: "Live walkthrough",
    description:
      "A direct session walking through the findings together so you understand the evidence and can decide what to tackle first.",
  },
];

export default function AiVisibilityPage() {
  return (
    <div>
      <InnerPageHeader
        title="What is AI telling your customers?"
        lead="An independent assessment of what ChatGPT and Google AI Mode tell people looking for a business like yours, documented with real questions, competitor context and dated evidence."
      >
        <BrandButton href="/contact">Request an assessment</BrandButton>
      </InnerPageHeader>

      <section className="bg-[#E7ECEF]/80 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <RevealHeading
              as="h2"
              className="font-heading text-2xl font-bold text-[#0B1B26] sm:text-4xl"
            >
              What gets tested and reviewed
            </RevealHeading>
          </div>

          <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-3">
            {ASSESSMENT_SCOPE.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem
                  key={item.title}
                  className="rounded-xl bg-[#FFFFFF] p-7 shadow-xs ring-1 ring-[#0B1B26]/10 transition-all duration-300 hover:-translate-y-1 hover:ring-[#1C7896]/60"
                >
                  <Icon aria-hidden="true" className="h-6 w-6 text-[#1C7896]" />
                  <h3 className="mt-4 font-heading text-xl font-semibold text-[#0B1B26]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#344957]">
                    {item.body}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-bold text-[#0B1B26] sm:text-4xl">
              What you receive
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#344957]">
              Every assessment concludes with tangible documentation you own and
              can act on independently or with your existing team.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {DELIVERABLES.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-xl bg-[#F2F4F6] p-7 ring-1 ring-[#0B1B26]/10"
              >
                <p className="text-xs font-semibold text-[#1C7896]">
                  Deliverable 0{idx + 1}
                </p>
                <h3 className="mt-2 font-heading text-xl font-semibold text-[#0B1B26]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#344957]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-12">
          <RevealBlock className="rounded-xl bg-[#FFFFFF] p-8 shadow-xs ring-1 ring-[#1C7896]/30 lg:col-span-6">
            <p className="text-xs font-medium text-[#1C7896]">
              Founding-client rate
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#0B1B26] sm:text-4xl">
              $750 one-time assessment
            </h2>
            <p className="mt-3 text-base text-[#344957]">
              Available to the first three paying clients at this founding rate.
            </p>
          </RevealBlock>

          <RevealBlock
            delay={0.1}
            className="rounded-xl bg-[#FFFFFF] p-8 shadow-xs ring-1 ring-[#0B1B26]/10 lg:col-span-6"
          >
            <h2 className="font-heading text-xl font-semibold text-[#0B1B26]">
              Clear expectations
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#344957]">
              <li className="flex items-start gap-3">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1C7896]"
                />
                <span>
                  This is a one-time independent assessment, not an ongoing SEO
                  retainer.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1C7896]"
                />
                <span>
                  No promises or guarantees of specific AI rankings, placement,
                  traffic or leads.
                </span>
              </li>
            </ul>
          </RevealBlock>
        </div>
      </section>

      <ClosingCta
        heading="Ready to see how AI describes your business?"
        body="Share your website and three competitors you want included. Scope and price are confirmed in writing before paid work starts."
      />
    </div>
  );
}
