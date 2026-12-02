"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Check,
  CreditCard,
  Eye,
  FileText,
  Lock,
  Shield,
  SlidersHorizontal,
} from "lucide-react";
import { PRODUCT_FEATURES } from "@/content/landing";
import { EditorialReveal } from "@/components/MotionPrimitives";

const HOLDINGS_PREVIEW = [
  {
    name: "Treasury & Fixed Income",
    type: "Fixed Income",
    status: "Eligible",
    color: "#0E1426",
    badgeClass: "bg-[#E1E7F6] text-[#0E1426]",
  },
  {
    name: "Listed Equities Basket",
    type: "Equities",
    status: "Assessed",
    color: "#5575C9",
    badgeClass: "bg-[#E1E7F6] text-[#0E1426]",
  },
  {
    name: "Growth / Unlisted Assets",
    type: "Excluded",
    status: "Not Eligible",
    color: "#D9930D",
    badgeClass: "bg-[#FFF1D6] text-[#A86A00]",
  },
] as const;

const TRANSACTIONS_PREVIEW = [
  {
    title: "Card Purchase · Everyday Spend",
    meta: "Virtual Card · Illustrative",
    amount: "− ₦24,500",
    status: "Posted",
    incoming: false,
  },
  {
    title: "Facility Repayment",
    meta: "Revolving Balance · Illustrative",
    amount: "+ ₦50,000",
    status: "Settled",
    incoming: true,
  },
  {
    title: "Monthly Statement Issued",
    meta: "Cycle Summary · Illustrative",
    amount: "View PDF",
    status: "Available",
    incoming: false,
  },
] as const;

export function FeaturesSection() {
  const [healthMode, setHealthMode] = useState<"healthy" | "buffer">("healthy");
  const [cardFrozen, setCardFrozen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="product"
      aria-labelledby="product-heading"
      className="border-b border-[#E2E8F0] bg-[#F3F6FA]"
    >
      <div className="mx-auto max-w-[1140px] px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-24">
        <EditorialReveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-[640px]">
            <span className="inline-flex items-center rounded-full bg-[#E1E7F6] px-3 py-1 text-[11.5px] font-bold tracking-[0.08em] text-[#0E1426] uppercase">
              Product Experience
            </span>
            <h2
              id="product-heading"
              className="mt-4 text-[clamp(1.75rem,3.4vw,2.5rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0E1A2C]"
            >
              Built to mirror how your portfolio and credit actually interact
            </h2>
          </div>
          <span className="inline-flex w-fit items-center rounded-[8px] bg-[#070A15] px-3 py-1.5 text-[11px] font-bold tracking-[0.06em] text-[#5575C9] uppercase">
            Illustrative Interface Previews
          </span>
        </EditorialReveal>

        <div className="mt-10 grid grid-cols-1 gap-6">
          {/* Row 1: Portfolio Overview + Collateral Health */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* 1. Portfolio Overview */}
            <EditorialReveal>
              <article className="flex h-full flex-col justify-between rounded-[16px] border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(10,26,51,0.05),0_6px_20px_rgba(10,26,51,0.06)]">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.1em] text-[#0E1426] uppercase">
                    {PRODUCT_FEATURES[0].eyebrow}
                  </span>
                  <h3 className="mt-2 text-[20px] font-bold tracking-[-0.015em] text-[#0E1A2C]">
                    {PRODUCT_FEATURES[0].title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#566680]">
                    {PRODUCT_FEATURES[0].description}
                  </p>
                </div>

                {/* Realistic Demo Holdings & Donut Preview */}
                <div className="mt-6 rounded-[14px] border border-[#E2E8F0] bg-[#F3F6FA]/70 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[12px] font-bold text-[#0E1A2C]">
                      Portfolio Holdings Preview
                    </span>
                    <span className="rounded-[6px] bg-[#EEF2F7] px-2 py-0.5 text-[10.5px] font-semibold text-[#566680]">
                      Illustrative
                    </span>
                  </div>

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    {/* Donut Ring SVG */}
                    <div className="relative mx-auto flex h-[88px] w-[88px] shrink-0 items-center justify-center sm:mx-0">
                      <svg width="88" height="88" viewBox="0 0 88 88" aria-hidden="true">
                        <circle
                          cx="44"
                          cy="44"
                          r="34"
                          fill="none"
                          stroke="#E2E8F0"
                          strokeWidth="10"
                        />
                        <circle
                          cx="44"
                          cy="44"
                          r="34"
                          fill="none"
                          stroke="#0E1426"
                          strokeWidth="10"
                          strokeDasharray="115 214"
                          transform="rotate(-90 44 44)"
                        />
                        <circle
                          cx="44"
                          cy="44"
                          r="34"
                          fill="none"
                          stroke="#5575C9"
                          strokeWidth="10"
                          strokeDasharray="62 214"
                          strokeDashoffset="-118"
                          transform="rotate(-90 44 44)"
                        />
                        <circle
                          cx="44"
                          cy="44"
                          r="34"
                          fill="none"
                          stroke="#D9930D"
                          strokeWidth="10"
                          strokeDasharray="30 214"
                          strokeDashoffset="-183"
                          transform="rotate(-90 44 44)"
                        />
                      </svg>
                      <span className="absolute text-[10.5px] font-bold text-[#0E1A2C]">
                        Mix
                      </span>
                    </div>

                    <div className="flex-1 divide-y divide-[#E2E8F0]">
                      {HOLDINGS_PREVIEW.map((item) => (
                        <div
                          key={item.name}
                          className="flex items-center justify-between gap-2 py-2 first:pt-0 last:pb-0"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full"
                              style={{ backgroundColor: item.color }}
                            />
                            <span className="truncate text-[13px] font-semibold text-[#0E1A2C]">
                              {item.name}
                            </span>
                          </div>
                          <span
                            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${item.badgeClass}`}
                          >
                            {item.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </EditorialReveal>

            {/* 2. Collateral Health (.gauge from SEVEN Demo (3).html) */}
            <EditorialReveal delay={0.06}>
              <article className="flex h-full flex-col justify-between rounded-[16px] border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(10,26,51,0.05),0_6px_20px_rgba(10,26,51,0.06)]">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.1em] text-[#A86A00] uppercase">
                    {PRODUCT_FEATURES[1].eyebrow}
                  </span>
                  <h3 className="mt-2 text-[20px] font-bold tracking-[-0.015em] text-[#0E1A2C]">
                    {PRODUCT_FEATURES[1].title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#566680]">
                    {PRODUCT_FEATURES[1].description}
                  </p>
                </div>

                <div className="mt-6 rounded-[14px] border border-[#E2E8F0] bg-[#F3F6FA]/70 p-4">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[12px] font-bold text-[#0E1A2C]">
                      Collateral Health Gauge (Illustrative)
                    </span>
                    <div className="inline-flex rounded-[10px] bg-[#E6ECF4] p-0.5 text-[11.5px] font-semibold">
                      <button
                        type="button"
                        onClick={() => setHealthMode("healthy")}
                        className={`rounded-[8px] px-2.5 py-1 transition-colors ${
                          healthMode === "healthy"
                            ? "bg-white text-[#0E1426] shadow-xs"
                            : "text-[#566680]"
                        }`}
                      >
                        Healthy
                      </button>
                      <button
                        type="button"
                        onClick={() => setHealthMode("buffer")}
                        className={`rounded-[8px] px-2.5 py-1 transition-colors ${
                          healthMode === "buffer"
                            ? "bg-white text-[#A86A00] shadow-xs"
                            : "text-[#566680]"
                        }`}
                      >
                        Amber Buffer
                      </button>
                    </div>
                  </div>

                  {/* Authentic .gauge bar */}
                  <div className="relative pt-8 pb-1">
                    <div
                      style={{
                        left: healthMode === "healthy" ? "34%" : "68%",
                      }}
                      className="absolute top-0 -translate-x-1/2 transition-all duration-300"
                    >
                      <span
                        className={`inline-block rounded-[8px] px-2.5 py-0.5 text-[11px] font-bold text-white ${
                          healthMode === "healthy"
                            ? "bg-[#070A15]"
                            : "bg-[#A86A00]"
                        }`}
                      >
                        {healthMode === "healthy" ? "Healthy" : "Buffer Alert"}
                      </span>
                    </div>

                    <div className="flex h-[14px] overflow-hidden rounded-[8px] bg-[#D9E2EE]">
                      <div className="h-full w-[58%] bg-[#0E1426]" />
                      <div className="h-full w-[22%] bg-[#D9930D]" />
                      <div className="h-full w-[20%] bg-[#B3261E]" />
                    </div>

                    <div className="mt-2.5 flex justify-between text-[11px] font-semibold text-[#566680]">
                      <span>Safe coverage</span>
                      <span className="text-[#A86A00]">Amber buffer</span>
                      <span className="text-[#B3261E]">Threshold</span>
                    </div>
                  </div>
                </div>
              </article>
            </EditorialReveal>
          </div>

          {/* Row 2: Credit Availability + Card Management */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* 3. Credit Availability */}
            <EditorialReveal>
              <article className="flex h-full flex-col justify-between rounded-[16px] border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(10,26,51,0.05),0_6px_20px_rgba(10,26,51,0.06)]">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.1em] text-[#0E1426] uppercase">
                    {PRODUCT_FEATURES[2].eyebrow}
                  </span>
                  <h3 className="mt-2 text-[20px] font-bold tracking-[-0.015em] text-[#0E1A2C]">
                    {PRODUCT_FEATURES[2].title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#566680]">
                    {PRODUCT_FEATURES[2].description}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-[14px] border border-[#E2E8F0] bg-[#F3F6FA]/70 p-4">
                    <span className="text-[11.5px] font-semibold text-[#566680]">
                      Eligible Holdings
                    </span>
                    <p className="mt-1.5 text-[16px] font-extrabold text-[#0E1A2C]">
                      Assessed
                    </p>
                    <span className="text-[11px] text-[#8794A8]">
                      Policy screened
                    </span>
                  </div>
                  <div className="rounded-[14px] border border-[#DCE4F2] bg-[#EFF2FA] p-4">
                    <span className="text-[11.5px] font-semibold text-[#0E1426]">
                      Credit Capacity
                    </span>
                    <p className="mt-1.5 text-[16px] font-extrabold text-[#0E1426]">
                      Revolving
                    </p>
                    <span className="text-[11px] text-[#566680]">
                      Subject to approval
                    </span>
                  </div>
                  <div className="rounded-[14px] border border-[#E2E8F0] bg-[#F3F6FA]/70 p-4">
                    <span className="text-[11.5px] font-semibold text-[#566680]">
                      Repayment
                    </span>
                    <p className="mt-1.5 text-[16px] font-extrabold text-[#0E1A2C]">
                      Flexible
                    </p>
                    <span className="text-[11px] text-[#8794A8]">
                      Restores availability
                    </span>
                  </div>
                </div>
              </article>
            </EditorialReveal>

            {/* 4. Card Management */}
            <EditorialReveal delay={0.06}>
              <article className="flex h-full flex-col justify-between rounded-[16px] border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(10,26,51,0.05),0_6px_20px_rgba(10,26,51,0.06)]">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.1em] text-[#0E1426] uppercase">
                    {PRODUCT_FEATURES[3].eyebrow}
                  </span>
                  <h3 className="mt-2 text-[20px] font-bold tracking-[-0.015em] text-[#0E1A2C]">
                    {PRODUCT_FEATURES[3].title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#566680]">
                    {PRODUCT_FEATURES[3].description}
                  </p>
                </div>

                {/* Card Controls Preview with 3D Card Tilt */}
                <div className="mt-6 rounded-[14px] border border-[#E2E8F0] bg-[#F3F6FA]/70 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div
                      style={{ perspective: "600px" }}
                      className="flex items-center gap-3"
                    >
                      <motion.div
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : {
                                rotateY: cardFrozen ? -18 : 0,
                                rotateX: cardFrozen ? 8 : 0,
                              }
                        }
                        whileHover={
                          prefersReducedMotion
                            ? undefined
                            : { rotateY: 14, rotateX: -6 }
                        }
                        transition={{ duration: 0.35 }}
                        className={`relative flex h-12 w-20 items-center justify-center rounded-[10px] text-[11px] font-extrabold tracking-[0.16em] transition-all ${
                          cardFrozen
                            ? "seven-card-black opacity-65 grayscale"
                            : "seven-card-black"
                        }`}
                      >
                        SEVEN
                        {cardFrozen && (
                          <span className="absolute inset-0 flex items-center justify-center rounded-[10px] bg-[#070A15]/70 text-[9px] font-extrabold tracking-[0.2em] text-white">
                            FROZEN
                          </span>
                        )}
                      </motion.div>
                      <div>
                        <p className="text-[13.5px] font-bold text-[#0E1A2C]">
                          Virtual &amp; Physical Cards
                        </p>
                        <p className="text-[12px] text-[#566680]">
                          Status:{" "}
                          <span
                            className={`font-semibold ${
                              cardFrozen ? "text-[#A86A00]" : "text-[#0E1426]"
                            }`}
                          >
                            {cardFrozen
                              ? "Frozen (preview)"
                              : "Active preview"}
                          </span>
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setCardFrozen((prev) => !prev)}
                      aria-pressed={cardFrozen}
                      className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-[#D5DDE8] bg-white px-3 text-[12.5px] font-semibold text-[#0E1A2C] transition-colors hover:bg-[#EFF2FA]"
                    >
                      <Lock className="h-3.5 w-3.5 text-[#0E1426]" aria-hidden="true" />
                      <span>{cardFrozen ? "Unfreeze Preview" : "Freeze Preview"}</span>
                    </button>
                  </div>

                  <div className="mt-4 grid grid-cols-4 gap-2">
                    {[
                      { label: "Details", Icon: Eye },
                      { label: "Limits", Icon: SlidersHorizontal },
                      { label: "Card", Icon: CreditCard },
                      { label: "Security", Icon: Shield },
                    ].map(({ label, Icon }) => (
                      <div
                        key={label}
                        className="flex flex-col items-center justify-center gap-1 rounded-[10px] border border-[#E2E8F0] bg-white py-2.5 text-[11.5px] font-semibold text-[#566680]"
                      >
                        <Icon className="h-4 w-4 text-[#0E1426]" aria-hidden="true" />
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </EditorialReveal>
          </div>

          {/* Row 3: Transaction Visibility */}
          <EditorialReveal>
            <article className="grid grid-cols-1 items-center gap-6 rounded-[16px] border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(10,26,51,0.05),0_6px_20px_rgba(10,26,51,0.06)] lg:grid-cols-12 lg:p-7">
              <div className="lg:col-span-5">
                <span className="text-[11px] font-bold tracking-[0.1em] text-[#0E1426] uppercase">
                  {PRODUCT_FEATURES[4].eyebrow}
                </span>
                <h3 className="mt-2 text-[20px] font-bold tracking-[-0.015em] text-[#0E1A2C]">
                  {PRODUCT_FEATURES[4].title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#566680]">
                  {PRODUCT_FEATURES[4].description}
                </p>

                <ul className="mt-4 space-y-2">
                  {PRODUCT_FEATURES[4].highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-center gap-2 text-[13.5px] font-medium text-[#0E1A2C]"
                    >
                      <Check
                        className="h-4 w-4 shrink-0 text-[#0E1426]"
                        aria-hidden="true"
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[14px] border border-[#E2E8F0] bg-[#F3F6FA]/70 p-4 lg:col-span-7">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[12px] font-bold text-[#0E1A2C]">
                    Activity Ledger Preview
                  </span>
                  <span className="text-[11px] font-semibold text-[#566680]">
                    Illustrative entries
                  </span>
                </div>
                <div className="divide-y divide-[#E2E8F0]">
                  {TRANSACTIONS_PREVIEW.map((tx, idx) => (
                    <div
                      key={tx.title}
                      className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-1"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] ${
                            tx.incoming
                              ? "bg-[#E1E7F6] text-[#0E1426]"
                              : "bg-[#EEF2F7] text-[#182036]"
                          }`}
                        >
                          {idx === 2 ? (
                            <FileText className="h-4 w-4" aria-hidden="true" />
                          ) : tx.incoming ? (
                            <ArrowDownLeft className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[14px] font-semibold text-[#0E1A2C]">
                            {tx.title}
                          </p>
                          <p className="text-[12px] text-[#566680]">{tx.meta}</p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p
                          className={`text-[14px] font-bold tabular-nums ${
                            tx.incoming ? "text-[#0E1426]" : "text-[#0E1A2C]"
                          }`}
                        >
                          {tx.amount}
                        </p>
                        <span className="inline-block rounded-full bg-[#E1E7F6] px-2 py-0.5 text-[10.5px] font-bold text-[#0E1426]">
                          {tx.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
