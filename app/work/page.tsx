import type { Metadata } from "next";
import { InnerPageHeader, ClosingCta } from "@/components/layout/inner-page-shell";
import { WorkGallery } from "@/components/work/work-gallery";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Founder-owned website projects by Nathan White and Blanco Advisory, clearly labelled.",
};

export default function WorkPage() {
  return (
    <div>
      <InnerPageHeader
        title="Work you can visit."
        lead="Founder-owned websites built for clarity, straightforward navigation and direct ways for visitors to reach out."
      />

      <section className="bg-[#E7ECEF]/80 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <WorkGallery />
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
