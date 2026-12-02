import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import {
  GUIDE_DISTINCTION_ROWS,
  GUIDE_KEY_FACTS,
  GUIDE_TOPICS,
} from "@/content/guide";

export const metadata: Metadata = {
  title: "Understanding Portfolio-Backed Credit",
  description:
    "An overview of how portfolio-backed revolving credit works, why asset eligibility matters, and the distinction between portfolio connection and formal collateral pledges.",
};

export default function UnderstandingCreditPage() {
  return (
    <>
      <Navigation />
      <main id="main-content" className="flex-1 bg-[#F3F6FA]">
        <header className="border-b border-[#E2E8F0] bg-white">
          <div className="mx-auto max-w-[1140px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[13px] font-bold text-[#0E1426] transition-colors hover:text-[#182036]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to SEVEN Overview</span>
            </Link>

            <div className="mt-6 max-w-[720px]">
              <span className="inline-flex items-center rounded-full bg-[#E1E7F6] px-3 py-1 text-[11px] font-bold tracking-[0.08em] text-[#0E1426] uppercase">
                Educational Guide · Pre-Launch
              </span>
              <h1 className="mt-4 text-[clamp(2rem,4.2vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0E1A2C]">
                Understanding Portfolio-Backed Credit
              </h1>
              <p className="mt-4 text-[16.5px] leading-[1.68] text-[#566680]">
                A clear guide to how portfolio-backed revolving credit works
                conceptually, how eligibility and risk policies shape borrowing
                capacity, and why formal partner collateral arrangements remain
                separate from account connectivity.
              </p>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1140px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <aside aria-label="Guide table of contents" className="lg:col-span-4">
              <div className="rounded-[16px] border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(10,26,51,0.05),0_6px_20px_rgba(10,26,51,0.06)] lg:sticky lg:top-24">
                <p className="text-[11.5px] font-bold tracking-[0.08em] text-[#0E1426] uppercase">
                  Contents
                </p>
                <ol className="mt-4 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
                  <li className="py-2.5">
                    <a
                      href="#key-facts"
                      className="text-[13.5px] font-semibold text-[#566680] hover:text-[#0E1426]"
                    >
                      00 · Key Facts Summary
                    </a>
                  </li>
                  {GUIDE_TOPICS.map((topic) => (
                    <li key={topic.id} className="py-2.5">
                      <a
                        href={`#${topic.id}`}
                        className="text-[13.5px] font-semibold text-[#566680] hover:text-[#0E1426]"
                      >
                        {topic.number} · {topic.title}
                      </a>
                    </li>
                  ))}
                  <li className="py-2.5">
                    <a
                      href="#connection-vs-pledge"
                      className="text-[13.5px] font-semibold text-[#566680] hover:text-[#0E1426]"
                    >
                      07 · Connection vs. Pledge
                    </a>
                  </li>
                </ol>
              </div>
            </aside>

            <article className="space-y-8 lg:col-span-8">
              <section
                id="key-facts"
                className="rounded-[16px] border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(10,26,51,0.05),0_6px_20px_rgba(10,26,51,0.06)]"
              >
                <h2 className="text-[20px] font-bold text-[#0E1A2C]">
                  Key Facts
                </h2>
                <dl className="mt-4 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
                  {GUIDE_KEY_FACTS.map((fact) => (
                    <div
                      key={fact.topic}
                      className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-12 sm:gap-4"
                    >
                      <dt className="text-[12.5px] font-bold text-[#0E1426] uppercase sm:col-span-4">
                        {fact.topic}
                      </dt>
                      <dd className="text-[14.5px] leading-[1.6] text-[#566680] sm:col-span-8">
                        {fact.explanation}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              <div className="space-y-6">
                {GUIDE_TOPICS.map((topic) => (
                  <section
                    key={topic.id}
                    id={topic.id}
                    className="rounded-[16px] border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(10,26,51,0.05),0_6px_20px_rgba(10,26,51,0.06)]"
                  >
                    <span className="text-[11px] font-bold tracking-[0.08em] text-[#0E1426] uppercase">
                      Topic {topic.number} · {topic.summary}
                    </span>
                    <h2 className="mt-2 text-[22px] font-bold text-[#0E1A2C]">
                      {topic.title}
                    </h2>
                    <p className="mt-3 text-[15px] leading-[1.7] text-[#566680]">
                      {topic.detail}
                    </p>
                    <div className="mt-4 rounded-[12px] bg-[#EEF3F9] px-4 py-3 text-[13.5px] font-semibold text-[#182036]">
                      {topic.keyTakeaway}
                    </div>
                  </section>
                ))}
              </div>

              <section
                id="connection-vs-pledge"
                className="rounded-[16px] border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(10,26,51,0.05),0_6px_20px_rgba(10,26,51,0.06)]"
              >
                <h2 className="text-[20px] font-bold text-[#0E1A2C]">
                  Connecting Portfolio Data vs. Pledging Collateral
                </h2>
                <div className="mt-4 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
                  {GUIDE_DISTINCTION_ROWS.map((row) => (
                    <div
                      key={row.dimension}
                      className="grid grid-cols-1 gap-3 py-4 sm:grid-cols-12"
                    >
                      <div className="text-[13.5px] font-bold text-[#0E1A2C] sm:col-span-3">
                        {row.dimension}
                      </div>
                      <div className="text-[14px] text-[#566680] sm:col-span-4">
                        {row.left}
                      </div>
                      <div className="text-[14px] font-medium text-[#0E1426] sm:col-span-5">
                        {row.right}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <div className="rounded-[20px] bg-[linear-gradient(160deg,#0E1426_0%,#070A15_100%)] p-7 text-white">
                <h2 className="text-[22px] font-extrabold text-white">
                  Interested in early access?
                </h2>
                <p className="mt-2 text-[14.5px] text-[#C6D4E6]">
                  Register your interest on the SEVEN waitlist for development
                  milestones and launch updates.
                </p>
                <Link
                  href="/#waitlist"
                  className="mt-5 inline-flex h-11 items-center gap-2 rounded-[12px] bg-white px-5 text-[14px] font-bold text-[#0E1426] hover:bg-[#EFF2FA]"
                >
                  <span>Join the Waitlist</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
