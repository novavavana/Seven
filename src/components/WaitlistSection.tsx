"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { AlertCircle, ArrowRight, CheckCircle2, Info } from "lucide-react";
import {
  FINAL_CTA_CONTENT,
  PARTNERSHIP_CATEGORY_OPTIONS,
  WAITLIST_INTEREST_OPTIONS,
} from "@/content/landing";
import {
  PartnershipInput,
  PartnershipValidated,
  WaitlistInput,
  WaitlistValidated,
  partnershipSchema,
  waitlistSchema,
} from "@/lib/validation";
import { EditorialReveal } from "@/components/MotionPrimitives";

type FeedbackState =
  | { kind: "success"; message: string }
  | { kind: "duplicate"; message: string }
  | { kind: "unconfigured"; message: string }
  | { kind: "error"; message: string }
  | null;

export function WaitlistSection() {
  const [activeTab, setActiveTab] = useState<"waitlist" | "partnership">(
    "waitlist"
  );
  const [waitlistFeedback, setWaitlistFeedback] =
    useState<FeedbackState>(null);
  const [partnerFeedback, setPartnerFeedback] = useState<FeedbackState>(null);

  const waitlistForm = useForm<WaitlistInput, unknown, WaitlistValidated>({
    resolver: zodResolver(waitlistSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      interestArea: "",
      consent: false,
      website: "",
    },
  });

  const partnerForm = useForm<
    PartnershipInput,
    unknown,
    PartnershipValidated
  >({
    resolver: zodResolver(partnershipSchema),
    defaultValues: {
      organisationName: "",
      contactName: "",
      businessEmail: "",
      category: "",
      message: "",
      consent: false,
      companyFax: "",
    },
  });

  async function onSubmitWaitlist(values: WaitlistValidated) {
    setWaitlistFeedback(null);
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json().catch(() => null);

      if (response.status === 201 && data?.ok) {
        setWaitlistFeedback({ kind: "success", message: data.message });
        waitlistForm.reset();
        return;
      }

      if (response.status === 409 || data?.code === "DUPLICATE_EMAIL") {
        setWaitlistFeedback({
          kind: "duplicate",
          message:
            data?.message ||
            "This email address is already registered on the SEVEN waitlist.",
        });
        return;
      }

      if (response.status === 400 && data?.fieldErrors) {
        Object.entries(data.fieldErrors as Record<string, string>).forEach(
          ([field, message]) => {
            if (field in values) {
              waitlistForm.setError(field as keyof WaitlistInput, { message });
            }
          }
        );
        setWaitlistFeedback({
          kind: "error",
          message: data.message || "Please review the highlighted fields.",
        });
        return;
      }

      if (data?.code === "PERSISTENCE_NOT_CONFIGURED") {
        setWaitlistFeedback({
          kind: "unconfigured",
          message:
            data.message ||
            "Your details passed validation, but waitlist persistence is not yet configured in this environment.",
        });
        return;
      }

      setWaitlistFeedback({
        kind: "error",
        message:
          data?.message ||
          "Unable to complete your registration right now. Please try again.",
      });
    } catch {
      setWaitlistFeedback({
        kind: "error",
        message:
          "Network error while submitting your waitlist registration. Please try again.",
      });
    }
  }

  async function onSubmitPartnership(values: PartnershipValidated) {
    setPartnerFeedback(null);
    try {
      const response = await fetch("/api/partnerships", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json().catch(() => null);

      if (response.status === 201 && data?.ok) {
        setPartnerFeedback({ kind: "success", message: data.message });
        partnerForm.reset();
        return;
      }

      if (response.status === 400 && data?.fieldErrors) {
        Object.entries(data.fieldErrors as Record<string, string>).forEach(
          ([field, message]) => {
            if (field in values) {
              partnerForm.setError(field as keyof PartnershipInput, {
                message,
              });
            }
          }
        );
        setPartnerFeedback({
          kind: "error",
          message: data.message || "Please review the highlighted fields.",
        });
        return;
      }

      if (data?.code === "PERSISTENCE_NOT_CONFIGURED") {
        setPartnerFeedback({
          kind: "unconfigured",
          message:
            data.message ||
            "Your enquiry passed validation, but backend storage is not yet configured in this environment.",
        });
        return;
      }

      setPartnerFeedback({
        kind: "error",
        message:
          data?.message ||
          "Unable to submit your partnership enquiry right now. Please try again.",
      });
    } catch {
      setPartnerFeedback({
        kind: "error",
        message:
          "Network error while submitting your enquiry. Please try again.",
      });
    }
  }

  function renderFeedback(fb: FeedbackState) {
    if (!fb) return null;
    return (
      <div
        role={fb.kind === "error" ? "alert" : "status"}
        className={`flex items-start gap-3 rounded-[12px] border px-4 py-3 text-[13.5px] leading-[1.55] ${
          fb.kind === "success"
            ? "border-[#5575C9] bg-[#EFF2FA] text-[#0E1426]"
            : fb.kind === "duplicate" || fb.kind === "unconfigured"
              ? "border-[#D5DDE8] bg-[#F3F6FA] text-[#0E1A2C]"
              : "border-[#D8453B]/40 bg-[#FDE7E4] text-[#7A1710]"
        }`}
      >
        {fb.kind === "success" ? (
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0E1426]" />
        ) : fb.kind === "duplicate" || fb.kind === "unconfigured" ? (
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0E1426]" />
        ) : (
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B3261E]" />
        )}
        <div>
          <p className="m-0">{fb.message}</p>
          {fb.kind === "unconfigured" && (
            <p className="mt-1 mb-0 text-[12px] text-[#566680]">
              Integration note: Configure{" "}
              <code className="font-mono text-[11.5px]">SUPABASE_URL</code> and{" "}
              <code className="font-mono text-[11.5px]">
                SUPABASE_SERVICE_ROLE_KEY
              </code>{" "}
              (or{" "}
              <code className="font-mono text-[11.5px]">
                SUBMISSIONS_WEBHOOK_URL
              </code>
              ) to enable live submission storage.
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <section
      id="waitlist"
      aria-labelledby="waitlist-heading"
      className="bg-[linear-gradient(160deg,#0E1426_0%,#070A15_100%)] text-white"
    >
      <div className="mx-auto max-w-[1140px] px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left CTA Copy */}
          <EditorialReveal className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11.5px] font-bold tracking-[0.08em] text-[#93B4FF] uppercase">
              {FINAL_CTA_CONTENT.eyebrow}
            </span>
            <h2
              id="waitlist-heading"
              className="mt-4 text-[clamp(1.85rem,3.6vw,2.65rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-white"
            >
              {FINAL_CTA_CONTENT.headline}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.68] text-[#C6D4E6]">
              {FINAL_CTA_CONTENT.supportingCopy}
            </p>

            <div className="mt-7 rounded-[14px] border border-white/15 bg-white/5 p-4 text-[13px] leading-[1.6] text-[#CFE0FF]">
              <strong className="font-bold text-white">
                Contact details only:
              </strong>{" "}
              SEVEN never asks for investment passwords, BVN, KYC files or
              account credentials on this public waitlist.
            </div>
          </EditorialReveal>

          {/* Right Form Card (.card from SEVEN Demo (3).html) */}
          <EditorialReveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-[20px] border border-[#E2E8F0] bg-white p-6 text-[#0E1A2C] shadow-[0_20px_50px_rgba(7,20,40,0.35)] sm:p-8">
              {/* Segmented Toggle (.seg) */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
                <div>
                  <h3 className="text-[19px] font-bold text-[#0E1A2C]">
                    {activeTab === "waitlist"
                      ? "Register interest for SEVEN"
                      : "Institutional & partnership enquiry"}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-[#566680]">
                    {activeTab === "waitlist"
                      ? "Join the customer waitlist for pre-launch milestones."
                      : "Connect with SEVEN regarding lending, brokerage or card partnerships."}
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Enquiry type"
                  className="inline-flex rounded-[12px] bg-[#E6ECF4] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "waitlist"}
                    onClick={() => setActiveTab("waitlist")}
                    className={`rounded-[9px] px-3 py-1.5 text-[12.5px] font-bold transition-all ${
                      activeTab === "waitlist"
                        ? "bg-white text-[#0E1426] shadow-xs"
                        : "text-[#566680] hover:text-[#0E1A2C]"
                    }`}
                  >
                    Waitlist
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "partnership"}
                    onClick={() => setActiveTab("partnership")}
                    className={`rounded-[9px] px-3 py-1.5 text-[12.5px] font-bold transition-all ${
                      activeTab === "partnership"
                        ? "bg-white text-[#0E1426] shadow-xs"
                        : "text-[#566680] hover:text-[#0E1A2C]"
                    }`}
                  >
                    Partnerships
                  </button>
                </div>
              </div>

              {activeTab === "waitlist" ? (
                <form
                  onSubmit={waitlistForm.handleSubmit(onSubmitWaitlist)}
                  noValidate
                  className="mt-5 space-y-4"
                >
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="waitlist-website">Website</label>
                    <input
                      id="waitlist-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      {...waitlistForm.register("website")}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="waitlist-fullname"
                        className="block text-[13px] font-bold text-[#0E1A2C]"
                      >
                        Full name <span className="text-[#0E1426]">*</span>
                      </label>
                      <input
                        id="waitlist-fullname"
                        type="text"
                        autoComplete="name"
                        aria-invalid={Boolean(
                          waitlistForm.formState.errors.fullName
                        )}
                        {...waitlistForm.register("fullName")}
                        className="mt-1.5 h-11 w-full rounded-[11px] border-[1.5px] border-[#D5DDE8] bg-white px-3.5 text-[14.5px] text-[#0E1A2C] focus:border-[#0E1426] focus:outline-none"
                        placeholder="Amara Johnson"
                      />
                      {waitlistForm.formState.errors.fullName && (
                        <p
                          id="waitlist-fullname-err"
                          role="alert"
                          className="mt-1 text-[12.5px] text-[#B3261E]"
                        >
                          {waitlistForm.formState.errors.fullName.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="waitlist-email"
                        className="block text-[13px] font-bold text-[#0E1A2C]"
                      >
                        Email address <span className="text-[#0E1426]">*</span>
                      </label>
                      <input
                        id="waitlist-email"
                        type="email"
                        autoComplete="email"
                        aria-invalid={Boolean(
                          waitlistForm.formState.errors.email
                        )}
                        {...waitlistForm.register("email")}
                        className="mt-1.5 h-11 w-full rounded-[11px] border-[1.5px] border-[#D5DDE8] bg-white px-3.5 text-[14.5px] text-[#0E1A2C] focus:border-[#0E1426] focus:outline-none"
                        placeholder="you@example.com"
                      />
                      {waitlistForm.formState.errors.email && (
                        <p
                          id="waitlist-email-err"
                          role="alert"
                          className="mt-1 text-[12.5px] text-[#B3261E]"
                        >
                          {waitlistForm.formState.errors.email.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="waitlist-phone"
                        className="block text-[13px] font-bold text-[#0E1A2C]"
                      >
                        Phone number{" "}
                        <span className="font-normal text-[#8794A8]">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="waitlist-phone"
                        type="tel"
                        autoComplete="tel"
                        aria-invalid={Boolean(
                          waitlistForm.formState.errors.phone
                        )}
                        {...waitlistForm.register("phone")}
                        className="mt-1.5 h-11 w-full rounded-[11px] border-[1.5px] border-[#D5DDE8] bg-white px-3.5 text-[14.5px] text-[#0E1A2C] focus:border-[#0E1426] focus:outline-none"
                        placeholder="+234 ..."
                      />
                      {waitlistForm.formState.errors.phone && (
                        <p
                          id="waitlist-phone-err"
                          role="alert"
                          className="mt-1 text-[12.5px] text-[#B3261E]"
                        >
                          {waitlistForm.formState.errors.phone.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="waitlist-interest"
                        className="block text-[13px] font-bold text-[#0E1A2C]"
                      >
                        Area of interest{" "}
                        <span className="font-normal text-[#8794A8]">
                          (optional)
                        </span>
                      </label>
                      <select
                        id="waitlist-interest"
                        {...waitlistForm.register("interestArea")}
                        className="mt-1.5 h-11 w-full rounded-[11px] border-[1.5px] border-[#D5DDE8] bg-white px-3.5 text-[14.5px] text-[#0E1A2C] focus:border-[#0E1426] focus:outline-none"
                      >
                        <option value="">Select an area (optional)</option>
                        {WAITLIST_INTEREST_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="flex cursor-pointer items-start gap-3 rounded-[12px] border-[1.5px] border-[#D5DDE8] p-3 text-[13.5px] leading-[1.5] text-[#566680]">
                      <input
                        type="checkbox"
                        {...waitlistForm.register("consent")}
                        className="mt-0.5 h-4 w-4 accent-[#0E1426]"
                      />
                      <span>
                        I agree to receive updates about SEVEN and accept the{" "}
                        <Link
                          href="/privacy"
                          className="font-semibold text-[#0E1426] underline underline-offset-2"
                        >
                          Privacy Policy
                        </Link>{" "}
                        and{" "}
                        <Link
                          href="/terms"
                          className="font-semibold text-[#0E1426] underline underline-offset-2"
                        >
                          Terms and Conditions
                        </Link>
                        .
                      </span>
                    </label>
                    {waitlistForm.formState.errors.consent && (
                      <p
                        role="alert"
                        className="mt-1 text-[12.5px] text-[#B3261E]"
                      >
                        {waitlistForm.formState.errors.consent.message}
                      </p>
                    )}
                  </div>

                  {renderFeedback(waitlistFeedback)}

                  <button
                    type="submit"
                    disabled={waitlistForm.formState.isSubmitting}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[14px] bg-[#0E1426] px-6 text-[14.5px] font-bold text-white shadow-[0_8px_20px_-8px_rgba(13,37,101,0.7)] transition-colors hover:bg-[#182036] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    <span>
                      {waitlistForm.formState.isSubmitting
                        ? "Submitting..."
                        : "Join the Waitlist"}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              ) : (
                <form
                  onSubmit={partnerForm.handleSubmit(onSubmitPartnership)}
                  noValidate
                  className="mt-5 space-y-4"
                >
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="partner-company-fax">Company Fax</label>
                    <input
                      id="partner-company-fax"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      {...partnerForm.register("companyFax")}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="partner-org"
                        className="block text-[13px] font-bold text-[#0E1A2C]"
                      >
                        Organisation name{" "}
                        <span className="text-[#0E1426]">*</span>
                      </label>
                      <input
                        id="partner-org"
                        type="text"
                        {...partnerForm.register("organisationName")}
                        className="mt-1.5 h-11 w-full rounded-[11px] border-[1.5px] border-[#D5DDE8] bg-white px-3.5 text-[14.5px] text-[#0E1A2C] focus:border-[#0E1426] focus:outline-none"
                        placeholder="Meridian Securities Ltd"
                      />
                      {partnerForm.formState.errors.organisationName && (
                        <p
                          id="partner-org-err"
                          role="alert"
                          className="mt-1 text-[12.5px] text-[#B3261E]"
                        >
                          {
                            partnerForm.formState.errors.organisationName
                              .message
                          }
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="partner-contact"
                        className="block text-[13px] font-bold text-[#0E1A2C]"
                      >
                        Contact name <span className="text-[#0E1426]">*</span>
                      </label>
                      <input
                        id="partner-contact"
                        type="text"
                        {...partnerForm.register("contactName")}
                        className="mt-1.5 h-11 w-full rounded-[11px] border-[1.5px] border-[#D5DDE8] bg-white px-3.5 text-[14.5px] text-[#0E1A2C] focus:border-[#0E1426] focus:outline-none"
                        placeholder="Full name"
                      />
                      {partnerForm.formState.errors.contactName && (
                        <p role="alert" className="mt-1 text-[12.5px] text-[#B3261E]">
                          {partnerForm.formState.errors.contactName.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="partner-email"
                        className="block text-[13px] font-bold text-[#0E1A2C]"
                      >
                        Business email{" "}
                        <span className="text-[#0E1426]">*</span>
                      </label>
                      <input
                        id="partner-email"
                        type="email"
                        {...partnerForm.register("businessEmail")}
                        className="mt-1.5 h-11 w-full rounded-[11px] border-[1.5px] border-[#D5DDE8] bg-white px-3.5 text-[14.5px] text-[#0E1A2C] focus:border-[#0E1426] focus:outline-none"
                        placeholder="name@organisation.com"
                      />
                      {partnerForm.formState.errors.businessEmail && (
                        <p role="alert" className="mt-1 text-[12.5px] text-[#B3261E]">
                          {partnerForm.formState.errors.businessEmail.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="partner-category"
                        className="block text-[13px] font-bold text-[#0E1A2C]"
                      >
                        Partnership category{" "}
                        <span className="text-[#0E1426]">*</span>
                      </label>
                      <select
                        id="partner-category"
                        {...partnerForm.register("category")}
                        className="mt-1.5 h-11 w-full rounded-[11px] border-[1.5px] border-[#D5DDE8] bg-white px-3.5 text-[14.5px] text-[#0E1A2C] focus:border-[#0E1426] focus:outline-none"
                      >
                        <option value="">Select a category</option>
                        {PARTNERSHIP_CATEGORY_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {partnerForm.formState.errors.category && (
                        <p role="alert" className="mt-1 text-[12.5px] text-[#B3261E]">
                          {partnerForm.formState.errors.category.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="partner-message"
                      className="block text-[13px] font-bold text-[#0E1A2C]"
                    >
                      Message <span className="text-[#0E1426]">*</span>
                    </label>
                    <textarea
                      id="partner-message"
                      rows={3}
                      {...partnerForm.register("message")}
                      className="mt-1.5 w-full rounded-[11px] border-[1.5px] border-[#D5DDE8] bg-white p-3.5 text-[14.5px] text-[#0E1A2C] focus:border-[#0E1426] focus:outline-none"
                      placeholder="Share how your institution would like to explore partnering with SEVEN."
                    />
                    {partnerForm.formState.errors.message && (
                      <p role="alert" className="mt-1 text-[12.5px] text-[#B3261E]">
                        {partnerForm.formState.errors.message.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="flex cursor-pointer items-start gap-3 rounded-[12px] border-[1.5px] border-[#D5DDE8] p-3 text-[13.5px] leading-[1.5] text-[#566680]">
                      <input
                        type="checkbox"
                        {...partnerForm.register("consent")}
                        className="mt-0.5 h-4 w-4 accent-[#0E1426]"
                      />
                      <span>
                        I agree to SEVEN processing this enquiry in accordance
                        with the{" "}
                        <Link
                          href="/privacy"
                          className="font-semibold text-[#0E1426] underline underline-offset-2"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>
                    {partnerForm.formState.errors.consent && (
                      <p role="alert" className="mt-1 text-[12.5px] text-[#B3261E]">
                        {partnerForm.formState.errors.consent.message}
                      </p>
                    )}
                  </div>

                  {renderFeedback(partnerFeedback)}

                  <button
                    type="submit"
                    disabled={partnerForm.formState.isSubmitting}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[14px] bg-[#0E1426] px-6 text-[14.5px] font-bold text-white shadow-[0_8px_20px_-8px_rgba(13,37,101,0.7)] transition-colors hover:bg-[#182036] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    <span>
                      {partnerForm.formState.isSubmitting
                        ? "Submitting..."
                        : "Submit Partnership Enquiry"}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
