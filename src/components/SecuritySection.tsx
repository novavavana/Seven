import React from "react";
import { Eye, Lock, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { SECURITY_ITEMS } from "@/content/landing";
import { EditorialReveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

const ICONS = [Eye, ShieldCheck, SlidersHorizontal, Lock] as const;

export function SecuritySection() {
  return (
    <section
      id="security"
      aria-labelledby="security-heading"
      className="border-b border-[#E2E8F0] bg-white"
    >
      <div className="mx-auto max-w-[1140px] px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Deep Navy Security Anchor Card */}
          <EditorialReveal className="lg:col-span-5">
            <div className="rounded-[22px] bg-[linear-gradient(160deg,#0E1426_0%,#070A15_100%)] p-7 text-white shadow-[0_20px_50px_rgba(7,20,40,0.22)] sm:p-9">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-[0.08em] text-[#93B4FF] uppercase">
                Security &amp; Transparency
              </span>
              <h2
                id="security-heading"
                className="mt-4 text-[clamp(1.75rem,3.2vw,2.4rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-white"
              >
                Clarity built into every step
              </h2>
              <p className="mt-4 text-[15px] leading-[1.68] text-[#B7C6E6]">
                Portfolio-backed credit requires clear boundaries between
                read-only account evaluation, credit underwriting and
                partner-executed collateral controls.
              </p>

              <div className="mt-7 rounded-[12px] border border-white/10 bg-white/5 p-4 text-[13px] leading-[1.6] text-[#CFE0FF]">
                <span className="font-bold text-[#F3C25D]">
                  Pre-launch disclosure:
                </span>{" "}
                SEVEN does not claim external regulatory approvals, confirmed
                partner banks or independent security certifications prior to
                official launch disclosures.
              </div>
            </div>
          </EditorialReveal>

          {/* 4 Security Pillars Grid */}
          <div className="lg:col-span-7">
            <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SECURITY_ITEMS.map((item, idx) => {
                const Icon = ICONS[idx % ICONS.length];
                return (
                  <StaggerItem key={item.id}>
                    <article className="flex h-full flex-col justify-between rounded-[16px] border border-[#E2E8F0] bg-[#F3F6FA]/55 p-5 sm:p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#E1E7F6] text-[#0E1426]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#566680] border border-[#E2E8F0]">
                            {item.badge}
                          </span>
                        </div>
                        <h3 className="mt-4 text-[17px] font-bold text-[#0E1A2C]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-[14px] leading-[1.62] text-[#566680]">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
