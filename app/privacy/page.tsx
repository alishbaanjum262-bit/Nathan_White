import type { Metadata } from "next";
import { InnerPageHeader, ClosingCta } from "@/components/layout/inner-page-shell";
import { RevealBlock } from "@/components/ui/reveal";
import { SITE_INFO } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Privacy Note",
  description:
    "Plain-language privacy note for Blanco Advisory describing how the contact form handoff works.",
};

export default function PrivacyPage() {
  return (
    <div>
      <InnerPageHeader
        title="Privacy note"
        lead="A plain-language overview of what this site actually does when you browse or prepare an inquiry."
      >
        <span className="inline-flex items-center rounded-md bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#1C7896] ring-1 ring-[#1C7896]/30">
          Draft for owner review
        </span>
      </InnerPageHeader>

      <section className="bg-[#E7ECEF]/80 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-4xl space-y-8 px-5 sm:px-8">
          <RevealBlock className="rounded-xl bg-[#FFFFFF] p-7 shadow-xs ring-1 ring-[#0B1B26]/10 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-[#0B1B26]">
              1. Contact form behavior
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#344957] sm:text-base">
              This website does not store contact form submissions in a backend
              database. When you complete the form on the Contact page and click
              submit, your browser prepares a standard email draft using your
              device&apos;s email application addressed to {SITE_INFO.email}. Any
              information you choose to send is transmitted directly through your
              email provider. Please avoid including confidential, financial,
              health or password details.
            </p>
          </RevealBlock>

          <RevealBlock
            delay={0.08}
            className="rounded-xl bg-[#FFFFFF] p-7 shadow-xs ring-1 ring-[#0B1B26]/10 sm:p-8"
          >
            <h2 className="font-heading text-xl font-bold text-[#0B1B26]">
              2. Questions or updates
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#344957] sm:text-base">
              If you have questions about how information is handled when working
              with {SITE_INFO.name}, contact {SITE_INFO.founder} at{" "}
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="font-medium text-[#1C7896] underline underline-offset-4 hover:text-[#0B1B26]"
              >
                {SITE_INFO.email}
              </a>{" "}
              or {SITE_INFO.phone}. This page is marked as a draft for owner review
              prior to final sign-off.
            </p>
          </RevealBlock>
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
