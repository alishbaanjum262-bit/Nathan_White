import type { Metadata } from "next";
import { BrandButton } from "@/components/ui/brand-button";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found on Blanco Advisory.",
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[78vh] w-full items-center justify-center px-5 pt-28 pb-20 sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 48%, rgba(242,244,246,0.94), transparent 80%)",
        }}
      />
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <p className="text-xs font-medium tracking-[0.22em] text-[#1C7896] uppercase">
          404 Not Found
        </p>
        <h1 className="mt-3 font-heading text-3xl font-bold text-[#0B1B26] sm:text-5xl">
          That page isn&apos;t here.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#344957]">
          The link may have moved or been mistyped. You can return to the home
          page or jump straight to services or contact.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <BrandButton href="/">Back to home</BrandButton>
          <BrandButton href="/services" variant="secondary">
            Explore services
          </BrandButton>
        </div>
      </div>
    </section>
  );
}
