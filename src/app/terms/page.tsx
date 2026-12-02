import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms governing the use of SEVEN's pre-launch public informational website.",
};

export default function TermsPage() {
  return (
    <>
      <Navigation />
      <main id="main-content" className="flex-1 bg-[#F3F6FA]">
        <div className="mx-auto max-w-[840px] px-4 py-14 sm:px-6 sm:py-20">
          <article className="rounded-[20px] border border-[#E2E8F0] bg-white p-7 shadow-[0_1px_2px_rgba(10,26,51,0.05),0_6px_20px_rgba(10,26,51,0.06)] sm:p-10">
            <span className="inline-flex items-center rounded-full bg-[#E1E7F6] px-3 py-1 text-[11px] font-bold tracking-[0.08em] text-[#0D2565] uppercase">
              Legal Documentation
            </span>
            <h1 className="mt-4 text-[clamp(1.85rem,3.6vw,2.65rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0E1A2C]">
              Terms and Conditions
            </h1>
            <p className="mt-3 border-b border-[#E2E8F0] pb-6 text-[14.5px] text-[#566680]">
              Public website terms · Informational &amp; pre-launch status
            </p>

            <div className="mt-8 space-y-7 text-[15px] leading-[1.7] text-[#566680]">
              <section>
                <h2 className="text-[19px] font-bold text-[#0E1A2C]">
                  1. Informational Purpose Only
                </h2>
                <p className="mt-2">
                  This website introduces SEVEN and the portfolio-backed NGN
                  revolving credit facility and payment card currently under
                  development. Content published here is for general information
                  only and does not constitute financial advice, investment
                  advice, an offer to lend, or a commitment to issue credit or
                  payment cards.
                </p>
              </section>

              <section>
                <h2 className="text-[19px] font-bold text-[#0E1A2C]">
                  2. No Guarantee of Eligibility or Approval
                </h2>
                <p className="mt-2">
                  Joining the waitlist does not create a customer relationship,
                  guarantee future eligibility, or reserve a credit limit. Any
                  future credit facility will remain subject to asset
                  eligibility criteria, underwriting approval, identity and
                  compliance verification, and properly executed collateral
                  arrangements through authorised partner infrastructure.
                </p>
              </section>

              <section>
                <h2 className="text-[19px] font-bold text-[#0E1A2C]">
                  3. Collateral &amp; Partner Infrastructure
                </h2>
                <p className="mt-2">
                  Where portfolio-backed credit is described, connecting an
                  investment account is an evaluation step only and does not
                  establish a pledge, lien or transfer of ownership. Actual
                  collateral restrictions, liens, enforcement and release depend
                  on applicable legal agreements and authorised partner
                  infrastructure.
                </p>
              </section>

              <section>
                <h2 className="text-[19px] font-bold text-[#0E1A2C]">
                  4. Product Development &amp; Changes
                </h2>
                <p className="mt-2">
                  Features, supported asset categories, workflows and partner
                  structures described on this site reflect SEVEN&apos;s
                  intended product design and may evolve prior to commercial
                  launch. Illustrative interface previews on this site are
                  conceptual and do not represent live customer facilities or
                  verified operational metrics.
                </p>
              </section>

              <section>
                <h2 className="text-[19px] font-bold text-[#0E1A2C]">
                  5. Intellectual Property
                </h2>
                <p className="mt-2">
                  All trademarks, brand marks, editorial copy and visual
                  materials presented on this website belong to SEVEN or its
                  respective licensors and may not be reproduced without prior
                  written permission.
                </p>
              </section>
            </div>

            <div className="mt-10 border-t border-[#E2E8F0] pt-6">
              <Link
                href="/"
                className="text-[14px] font-bold text-[#0D2565] underline underline-offset-4 hover:text-[#1B3A8F]"
              >
                Return to SEVEN home
              </Link>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
