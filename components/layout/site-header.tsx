"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { HEADER_NAV, SITE_INFO } from "@/lib/site-data";
import { BrandButton } from "@/components/ui/brand-button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isNavActive = (href: string) => {
    if (href === "/services") {
      return pathname === "/services" || pathname.startsWith("/services/");
    }
    return pathname === href;
  };

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        scrolled
          ? "bg-[#F2F4F6] shadow-xs"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C7896] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F4F6]"
          aria-label="Blanco Advisory Home"
        >
          <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg bg-[#01121C]">
            <Image
              src="/logo.png"
              alt="Blanco Advisory logo"
              fill
              sizes="36px"
              priority
              className="object-cover"
            />
          </span>
          <span className="font-heading text-base font-semibold tracking-tight text-[#0B1B26] transition-colors duration-200 group-hover:text-[#1C7896]">
            {SITE_INFO.name}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {HEADER_NAV.map((item) => {
            const active = isNavActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1 text-sm font-medium transition-colors duration-200",
                  "after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:bg-[#1C7896] after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)]",
                  "hover:text-[#0B1B26] hover:after:scale-x-100 focus-visible:text-[#0B1B26] focus-visible:after:scale-x-100 focus-visible:outline-none",
                  active
                    ? "text-[#0B1B26] after:scale-x-100"
                    : "text-[#344957] after:scale-x-0"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <BrandButton href="/contact" className="h-10 px-5 text-sm">
              Start a conversation
            </BrandButton>
          </div>

          {/* Mobile Drawer via shadcn Sheet */}
          <div className="lg:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                aria-label="Open navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFFFFF] text-[#0B1B26] ring-1 ring-[#0B1B26]/15 transition-colors hover:bg-[#E7ECEF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C7896]"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[85vw] max-w-sm bg-[#F2F4F6] p-6 text-[#0B1B26]"
              >
                <SheetHeader className="p-0 pb-6 text-left">
                  <SheetTitle className="flex items-center gap-3 text-[#0B1B26]">
                    <span className="relative h-8 w-8 overflow-hidden rounded-md bg-[#01121C]">
                      <Image
                        src="/logo.png"
                        alt="Blanco Advisory logo"
                        fill
                        sizes="32px"
                        className="object-cover"
                      />
                    </span>
                    <span className="font-heading text-base font-semibold">
                      {SITE_INFO.name}
                    </span>
                  </SheetTitle>
                  <SheetDescription className="text-xs text-[#5B7282]">
                    {SITE_INFO.founder} · {SITE_INFO.location}
                  </SheetDescription>
                </SheetHeader>

                <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-lg px-3 py-3 text-base font-medium transition-colors",
                      pathname === "/"
                        ? "bg-[#FFFFFF] text-[#1C7896]"
                        : "text-[#344957] hover:bg-[#E7ECEF] hover:text-[#0B1B26]"
                    )}
                  >
                    Home
                  </Link>
                  {HEADER_NAV.map((item) => {
                    const active = isNavActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "rounded-lg px-3 py-3 text-base font-medium transition-colors",
                          active
                            ? "bg-[#FFFFFF] text-[#1C7896]"
                            : "text-[#344957] hover:bg-[#E7ECEF] hover:text-[#0B1B26]"
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-auto pt-6">
                  <BrandButton
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="w-full"
                  >
                    Start a conversation
                  </BrandButton>
                  <p className="mt-4 text-xs text-[#5B7282]">
                    {SITE_INFO.remoteLine}
                  </p>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
