"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/content/landing";
import { DURATION, EASE_EDITORIAL } from "@/lib/motion";
import { EditorialReveal } from "@/components/MotionPrimitives";

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const prefersReducedMotion = useReducedMotion();

  function toggleItem(id: string) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <section
      id="faqs"
      aria-labelledby="faq-heading"
      className="border-b border-[#E2E8F0] bg-[#F3F6FA]"
    >
      <div className="mx-auto max-w-[1140px] px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <EditorialReveal className="lg:col-span-4">
            <span className="inline-flex items-center rounded-full bg-[#E1E7F6] px-3 py-1 text-[11.5px] font-bold tracking-[0.08em] text-[#0D2565] uppercase">
              FAQs
            </span>
            <h2
              id="faq-heading"
              className="mt-4 text-[clamp(1.75rem,3.2vw,2.35rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0E1A2C]"
            >
              Frequently asked questions
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#566680]">
              Direct answers on how portfolio-backed credit works, eligibility
              criteria, collateral changes and pre-launch access.
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.06} className="lg:col-span-8">
            <div className="space-y-3">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const buttonId = `faq-trigger-${item.id}`;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-[16px] border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(10,26,51,0.04)]"
                  >
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F3F6FA]/60 sm:px-6 sm:py-5"
                      >
                        <span className="text-[15.5px] font-bold text-[#0E1A2C] sm:text-[16px]">
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] transition-colors ${
                            isOpen
                              ? "bg-[#0D2565] text-white"
                              : "bg-[#EEF2F7] text-[#566680]"
                          }`}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : "rotate-0"
                            }`}
                          />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: "auto" }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{
                            duration: DURATION.standard,
                            ease: EASE_EDITORIAL,
                          }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#E2E8F0] px-5 pt-4 pb-5 sm:px-6">
                            <p className="text-[14.5px] leading-[1.68] text-[#566680]">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
