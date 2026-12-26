"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Copy, Check, Mail, AlertCircle } from "lucide-react";
import { BrandButton } from "@/components/ui/brand-button";
import { SITE_INFO } from "@/lib/site-data";

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email") ?? "";

  return <ContactFormInner key={initialEmail} initialEmail={initialEmail} />;
}

function ContactFormInner({ initialEmail }: { initialEmail: string }) {
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [website, setWebsite] = useState("");
  const [email, setEmail] = useState(initialEmail);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  const [draftPrepared, setDraftPrepared] = useState(false);
  const [mailtoHref, setMailtoHref] = useState("");
  const [draftText, setDraftText] = useState("");
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !businessName.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Please fill out all required fields before preparing your email.");
      return;
    }

    if (!consent) {
      setErrorMsg("Please confirm the consent checkbox to prepare your inquiry email.");
      return;
    }

    const subject = `Inquiry from ${name.trim()} (${businessName.trim()})`;
    const bodyLines = [
      `Name: ${name.trim()}`,
      `Business name: ${businessName.trim()}`,
      `Website: ${website.trim() || "Not provided"}`,
      `Reply email: ${email.trim()}`,
      "",
      "Message:",
      message.trim(),
    ];
    const body = bodyLines.join("\n");
    const href = `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setDraftText(`To: ${SITE_INFO.email}\nSubject: ${subject}\n\n${body}`);
    setMailtoHref(href);
    setDraftPrepared(true);

    window.location.href = href;
  };

  const handleCopyDraft = async () => {
    if (!draftText) return;
    try {
      await navigator.clipboard.writeText(draftText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="rounded-xl bg-[#FFFFFF] p-6 shadow-xs ring-1 ring-[#0B1B26]/10 sm:p-8">
      <h2 className="font-heading text-2xl font-bold text-[#0B1B26]">
        Send an inquiry
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[#344957]">
        Submitting opens your default email app with your note addressed directly to{" "}
        <span className="font-medium text-[#0B1B26]">{SITE_INFO.email}</span>.
      </p>

      <div className="mt-4 flex items-start gap-2.5 rounded-lg bg-[#E7ECEF] p-3.5 text-xs leading-relaxed text-[#344957]">
        <AlertCircle
          aria-hidden="true"
          className="mt-0.5 h-4 w-4 shrink-0 text-[#1C7896]"
        />
        <span>
          Please do not include confidential, financial, health or password
          information in this form.
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-[#0B1B26]"
            >
              Name <span className="text-[#1C7896]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-2 h-11 w-full rounded-lg bg-[#F2F4F6] px-3.5 text-sm text-[#0B1B26] ring-1 ring-[#0B1B26]/15 placeholder:text-[#5B7282] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C7896]"
            />
          </div>

          <div>
            <label
              htmlFor="contact-business"
              className="block text-sm font-medium text-[#0B1B26]"
            >
              Business name <span className="text-[#1C7896]">*</span>
            </label>
            <input
              id="contact-business"
              name="businessName"
              type="text"
              required
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Company or organization"
              className="mt-2 h-11 w-full rounded-lg bg-[#F2F4F6] px-3.5 text-sm text-[#0B1B26] ring-1 ring-[#0B1B26]/15 placeholder:text-[#5B7282] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C7896]"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium text-[#0B1B26]"
            >
              Email <span className="text-[#1C7896]">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="mt-2 h-11 w-full rounded-lg bg-[#F2F4F6] px-3.5 text-sm text-[#0B1B26] ring-1 ring-[#0B1B26]/15 placeholder:text-[#5B7282] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C7896]"
            />
          </div>

          <div>
            <label
              htmlFor="contact-website"
              className="block text-sm font-medium text-[#0B1B26]"
            >
              Website <span className="text-xs font-normal text-[#5B7282]">(optional)</span>
            </label>
            <input
              id="contact-website"
              name="website"
              type="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="https://example.com"
              className="mt-2 h-11 w-full rounded-lg bg-[#F2F4F6] px-3.5 text-sm text-[#0B1B26] ring-1 ring-[#0B1B26]/15 placeholder:text-[#5B7282] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C7896]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-[#0B1B26]"
          >
            Message <span className="text-[#1C7896]">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell me briefly about your business and what you would like help with."
            className="mt-2 w-full rounded-lg bg-[#F2F4F6] p-3.5 text-sm text-[#0B1B26] ring-1 ring-[#0B1B26]/15 placeholder:text-[#5B7282] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C7896]"
          />
        </div>

        <div className="flex items-start gap-3">
          <input
            id="contact-consent"
            name="consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 rounded accent-[#1C7896]"
          />
          <label
            htmlFor="contact-consent"
            className="text-xs leading-relaxed text-[#344957]"
          >
            I understand that submitting prepares an email in my email app addressed
            to Nathan White at {SITE_INFO.email}, and that I should not include
            confidential, financial, health or password information.
          </label>
        </div>

        {errorMsg && (
          <p role="alert" className="text-sm font-medium text-[#1C7896]">
            {errorMsg}
          </p>
        )}

        <BrandButton type="submit" className="w-full sm:w-auto">
          Open pre-filled email
        </BrandButton>
      </form>

      {draftPrepared && (
        <div
          role="status"
          className="mt-6 rounded-lg bg-[#E7ECEF] p-5 ring-1 ring-[#1C7896]/25"
        >
          <h3 className="font-heading text-base font-semibold text-[#0B1B26]">
            Email draft ready for your email app
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#344957]">
            This website does not store form submissions on a backend server. Your
            email client should open with a pre-filled message to{" "}
            <strong className="text-[#0B1B26]">{SITE_INFO.email}</strong>. If it
            did not open automatically, click below or copy the text.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={mailtoHref}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#1C7896] px-4 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#2D93B2]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Open email app again
            </a>
            <button
              type="button"
              onClick={handleCopyDraft}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#FFFFFF] px-4 text-xs font-medium text-[#0B1B26] ring-1 ring-[#0B1B26]/15 transition-colors hover:ring-[#1C7896]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#1C7896]" aria-hidden="true" />
                  Copied draft
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy draft text
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
