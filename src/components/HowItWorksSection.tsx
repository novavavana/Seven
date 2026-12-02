"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Info } from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/content/landing";
import { DURATION, EASE_EDITORIAL, STAGGER, VIEWPORT_ONCE } from "@/lib/motion";
import { EditorialReveal } from "@/components/MotionPrimitives";

export function HowItWorksSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-b border-[#E2E8F0] bg-white"
    >
      <div className="mx-auto max-w-[1140px] px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-24">
        <EditorialReveal className="max-w-[660px]">
          <span className="inline-flex items-center rounded-full bg-[#EFF2FA] px-3 py-1 text-[11.5px] font-bold tracking-[0.08em] text-[#0E1426] uppercase">
            How It Works
          </span>
          <h2
            id="how-it-works-heading"
            className="mt-4 text-[clamp(1.75rem,3.4vw,2.5rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0E1A2C]"
          >
            From connected portfolio to revolving credit access
          </h2>
          <p className="mt-3 text-[16px] leading-[1.65] text-[#566680]">
            Three distinct stages separate initial account connectivity from an
            approved revolving credit facility.
          </p>
        </EditorialReveal>

        <div
          style={{ perspective: "1100px" }}
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {HOW_IT_WORKS_STEPS.map((item, idx) => (
            <motion.article
              key={item.step}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 18, rotateX: 8 }
              }
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { y: -4, rotateX: 2, rotateY: idx === 0 ? 1.5 : idx === 2 ? -1.5 : 0 }
              }
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: DURATION.reveal,
                delay: idx * STAGGER.normal,
                ease: EASE_EDITORIAL,
              }}
              className="seven-reveal flex h-full flex-col justify-between rounded-[16px] border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(10,26,51,0.05),0_6px_20px_rgba(10,26,51,0.06)] transition-shadow duration-200 hover:shadow-[0_14px_32px_rgba(13,37,101,0.12)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-extrabold text-white ${
                      idx === 1 ? "bg-[#D9930D]" : "bg-[#0E1426]"
                    }`}
                  >
                    {item.step}
                  </span>
                  <span className="rounded-[8px] bg-[#EEF2F7] px-2.5 py-1 text-[11px] font-semibold text-[#566680]">
                    Stage 0{item.step}
                  </span>
                </div>

                <h3 className="mt-5 text-[20px] font-bold tracking-[-0.015em] text-[#0E1A2C]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.62] text-[#566680]">
                  {item.description}
                </p>
              </div>

              <p className="mt-5 border-t border-[#E2E8F0] pt-3.5 text-[12.5px] font-semibold text-[#0E1426]">
                {item.note}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Demo-style Callout Box (.callout) */}
        <EditorialReveal delay={0.12} className="mt-8">
          <div className="flex items-start gap-3 rounded-[12px] border border-[#DCE4F2] bg-[#EEF3F9] px-4 py-3.5 text-[13.5px] leading-[1.6] text-[#182036]">
            <Info
              className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#0E1426]"
              aria-hidden="true"
            />
            <p className="m-0">
              <strong className="font-bold">Important distinction:</strong>{" "}
              Connecting an investment account retrieves holdings for assessment
              only. It does not establish an enforceable collateral pledge or
              guarantee credit approval.
            </p>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
