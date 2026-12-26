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
import { SERVICES_LIST } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Websites, AI visibility assessments, and technology and automation from Blanco Advisory.",
};

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Talk",
    description:
      "We start with a straightforward conversation about your business, who you serve, what feels unclear or broken, and what you want visitors or AI tools to understand.",
  },
  {
    step: "02",
    title: "Scope in writing",
    description:
      "Before any paid work begins, you receive a written scope, clear timeline, who will be involved if technical partners are needed, and the confirmed price.",
  },
  {
    step: "03",
    title: "Build or assess",
    description:
      "I deliver the work directly, whether that is building a clear website, testing real buyer questions across AI systems or setting up reliable automation.",
  },
];

export default function ServicesPage() {
  return (
    <div>
      <InnerPageHeader
        title="Three ways I can help."
        lead="Every engagement starts with clarity: understanding what your business actually does, checking how customers find and contact you, and agreeing on scope in writing."
      >
        <div className="flex flex-wrap gap-4">
          <BrandButton href="/contact">Start a conversation</BrandButton>
          <BrandButton href="/pricing" variant="secondary">
            See pricing
          </BrandButton>
        </div>
      </InnerPageHeader>

      {/* Three services as alternating rows */}
      <section className="bg-[#E7ECEF]/80 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-7xl space-y-10 px-5 sm:px-8">
          {SERVICES_LIST.map((service, index) => {
            const isEven = index % 2 === 1;
            return (
              <RevealBlock key={service.slug}>
                <article className="grid items-center gap-8 rounded-2xl bg-[#FFFFFF] p-7 shadow-xs ring-1 ring-[#0B1B26]/10 transition-all duration-300 hover:-translate-y-1 hover:ring-[#1C7896]/60 sm:p-10 lg:grid-cols-12">
                  <div className={cn("lg:col-span-7", isEven && "lg:order-2")}>
                    <p className="text-xs font-medium text-[#1C7896]">
                      0{index + 1} Service
                    </p>
                    <h2 className="mt-2 font-heading text-2xl font-bold text-[#0B1B26] sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#344957]">
                      {service.summary}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#5B7282]">
                      {service.detail}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-5">
                      <BrandButton href={service.href}>
                        Explore {service.shortTitle.toLowerCase()}
                      </BrandButton>
                      <span className="text-sm font-medium text-[#0B1B26]">
                        {service.pricingNote}
                      </span>
                    </div>
                  </div>

                  <div
                    className={cn(
                      "rounded-xl bg-[#F2F4F6] p-6 ring-1 ring-[#0B1B26]/8 lg:col-span-5",
                      isEven && "lg:order-1"
                    )}
                  >
                    <h3 className="font-heading text-sm font-semibold text-[#0B1B26]">
                      What&apos;s included
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <CheckCircle2
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#1C7896]"
                          />
                          <span className="text-sm leading-relaxed text-[#344957]">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={service.href}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#1C7896] transition-colors hover:text-[#0B1B26]"
                    >
                      Read full details
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </RevealBlock>
            );
          })}
        </div>
      </section>

      {/* 3-step process */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <RevealHeading
              as="h2"
              className="font-heading text-2xl font-bold text-[#0B1B26] sm:text-4xl"
            >
              How work moves forward
            </RevealHeading>
            <RevealBlock delay={0.1}>
              <p className="mt-4 text-base text-[#344957]">
                A direct three-step workflow from first conversation to delivery.
              </p>
            </RevealBlock>
          </div>

          <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-3">
            {PROCESS_STEPS.map((item) => (
              <StaggerItem
                key={item.step}
                className="rounded-xl bg-[#FFFFFF] p-7 shadow-xs ring-1 ring-[#0B1B26]/10"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#DCE5EA] font-heading text-sm font-bold text-[#1C7896]">
                  {item.step}
                </span>
                <h3 className="mt-4 font-heading text-xl font-semibold text-[#0B1B26]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#344957]">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
