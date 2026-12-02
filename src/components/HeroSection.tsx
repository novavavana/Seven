"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight, CheckCircle2, CreditCard, ShieldCheck } from "lucide-react";
import { HERO_CONTENT } from "@/content/landing";
import { DURATION, EASE_EDITORIAL } from "@/lib/motion";
import { HeroProductPreview } from "@/components/HeroProductPreview";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: DURATION.reveal,
            delay,
            ease: EASE_EDITORIAL,
          },
        };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[linear-gradient(165deg,#1B3A8F_0%,#0D2565_44%,#070A15_100%)] text-white"
    >
      {/* Restrained Demo-style ambient navy/cobalt glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(58,102,255,0.38),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(85,117,201,0.22),transparent_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1140px] px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Proposition & CTAs */}
          <div className="lg:col-span-6">
            <motion.div
              {...fadeUp(0.02)}
              className="seven-reveal inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11.5px] font-bold tracking-[0.08em] text-[#CFE0FF] uppercase backdrop-blur-[6px]"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#D9930D]"
              />
              <span>{HERO_CONTENT.eyebrow}</span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.08)}
              id="hero-heading"
              className="seven-reveal mt-6 text-[clamp(2.45rem,5.4vw,3.9rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white"
            >
              {HERO_CONTENT.headlineStart}{" "}
              <span className="text-[#93B4FF]">
                {HERO_CONTENT.headlineAccent}
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.15)}
              className="seven-reveal mt-5 max-w-[46ch] text-[17.5px] font-medium leading-[1.58] text-[#E1E7F6] sm:text-[18.5px]"
            >
              {HERO_CONTENT.supportingCopy}
            </motion.p>

            <motion.p
              {...fadeUp(0.2)}
              className="seven-reveal mt-3 max-w-[52ch] text-[14.5px] leading-[1.65] text-[#B7C6E6]"
            >
              {HERO_CONTENT.subCopy}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              {...fadeUp(0.25)}
              className="seven-reveal mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5"
            >
              <a
                href="#waitlist"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[14px] bg-white px-6 text-[14.5px] font-bold text-[#0D2565] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.45)] transition-transform duration-150 hover:bg-[#EFF2FA] active:translate-y-px"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#how-it-works"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[14px] border border-white/25 bg-white/10 px-6 text-[14.5px] font-semibold text-white transition-colors duration-150 hover:bg-white/15"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
                <ArrowDownRight className="h-4 w-4 text-[#93B4FF]" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Demo-style Feature Pills */}
            <motion.div
              {...fadeUp(0.32)}
              className="seven-reveal mt-8 flex flex-wrap gap-2.5"
            >
              {HERO_CONTENT.pills.map((pill, idx) => {
                const Icon =
                  idx === 0
                    ? CreditCard
                    : idx === 1
                      ? CheckCircle2
                      : ShieldCheck;
                return (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[12.5px] font-semibold text-[#E3EBFF]"
                  >
                    <Icon
                      className="h-3.5 w-3.5 text-[#8FB0FF]"
                      aria-hidden="true"
                    />
                    <span>{pill}</span>
                  </span>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column: Fanned Cards + Overview Preview */}
          <motion.div
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  transition: {
                    duration: DURATION.diagram,
                    delay: 0.14,
                    ease: EASE_EDITORIAL,
                  },
                })}
            className="seven-reveal lg:col-span-6"
          >
            <HeroProductPreview />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
