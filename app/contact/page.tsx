import type { Metadata } from "next";
import React, { Suspense } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { InnerPageHeader } from "@/components/layout/inner-page-shell";
import { ContactForm } from "@/components/contact/contact-form";
import { RevealBlock } from "@/components/ui/reveal";
import { SITE_INFO } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Nathan White at Blanco Advisory. Email oldsavy2@gmail.com, call 909-204-9404, or connect on LinkedIn. Fontana, California, working remotely.",
};

export default function ContactPage() {
  return (
    <div>
      <InnerPageHeader
        title="Tell me about your business."
        lead="Scope and price are confirmed in writing before any paid work begins. Reach out by email, phone, LinkedIn or the pre-filled inquiry builder below."
      />

      <section className="bg-[#E7ECEF]/80 py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-12">
          {/* Direct details */}
          <RevealBlock className="space-y-6 lg:col-span-5">
            <div className="rounded-xl bg-[#FFFFFF] p-7 shadow-xs ring-1 ring-[#0B1B26]/10">
              <h2 className="font-heading text-xl font-bold text-[#0B1B26]">
                Direct contact
              </h2>

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <Mail
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1C7896]"
                  />
                  <div>
                    <dt className="text-xs font-medium text-[#5B7282]">Email</dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${SITE_INFO.email}`}
                        className="font-medium text-[#0B1B26] transition-colors hover:text-[#1C7896]"
                      >
                        {SITE_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1C7896]"
                  />
                  <div>
                    <dt className="text-xs font-medium text-[#5B7282]">Phone</dt>
                    <dd className="mt-1">
                      <a
                        href={SITE_INFO.phoneHref}
                        className="font-medium text-[#0B1B26] transition-colors hover:text-[#1C7896]"
                      >
                        {SITE_INFO.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1C7896]"
                  />
                  <div>
                    <dt className="text-xs font-medium text-[#5B7282]">
                      Location
                    </dt>
                    <dd className="mt-1 text-[#0B1B26]">
                      {SITE_INFO.location}, {SITE_INFO.remoteLine.toLowerCase()}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 space-y-3 pt-2">
                <a
                  href={SITE_INFO.linkedinPersonal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg bg-[#F2F4F6] px-4 py-3 text-sm font-medium text-[#0B1B26] ring-1 ring-[#0B1B26]/10 transition-colors hover:ring-[#1C7896] hover:text-[#1C7896]"
                >
                  <span>Nathan White on LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 text-[#1C7896]" aria-hidden="true" />
                </a>
                <a
                  href={SITE_INFO.linkedinCompany}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg bg-[#F2F4F6] px-4 py-3 text-sm font-medium text-[#0B1B26] ring-1 ring-[#0B1B26]/10 transition-colors hover:ring-[#1C7896] hover:text-[#1C7896]"
                >
                  <span>Blanco Advisory on LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 text-[#1C7896]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </RevealBlock>

          {/* Inquiry form */}
          <RevealBlock delay={0.1} className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-xl bg-[#FFFFFF] p-8 text-sm text-[#5B7282] ring-1 ring-[#0B1B26]/10">
                  Loading inquiry form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
