"use client";

import React from "react";
import { ArrowUpRight, Globe as GlobeIcon } from "lucide-react";
import { WORK_WEBSITES } from "@/lib/site-data";

export function WorkGallery() {
  return (
    <section aria-labelledby="work-websites-heading" className="space-y-6">
      <h2
        id="work-websites-heading"
        className="font-heading text-2xl font-bold text-[#0B1B26] sm:text-3xl"
      >
        Websites
      </h2>
      <div className="grid gap-6 md:grid-cols-3">
        {WORK_WEBSITES.map((site) => (
          <article
            key={site.id}
            className="group flex h-full flex-col justify-between rounded-xl bg-[#FFFFFF] p-7 shadow-xs ring-1 ring-[#0B1B26]/10 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:ring-[#1C7896]/60 focus-within:-translate-y-1 focus-within:ring-2 focus-within:ring-[#1C7896]"
          >
            <div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#1C7896]">
                <GlobeIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{site.domain}</span>
              </div>
              <h3 className="mt-3 font-heading text-xl font-semibold text-[#0B1B26]">
                {site.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#344957]">
                {site.summary}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4">
              <span className="text-xs font-medium text-[#5B7282]">
                {site.label}
              </span>
              <a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex items-center gap-1.5 py-0.5 text-sm font-medium text-[#1C7896] after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#1C7896] after:transition-transform after:duration-300 hover:text-[#0B1B26] hover:after:scale-x-100 focus-visible:text-[#0B1B26] focus-visible:after:scale-x-100 focus-visible:outline-none"
              >
                Visit site
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
