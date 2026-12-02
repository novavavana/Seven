import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How SEVEN handles information submitted through its public website waitlist and partnership enquiry forms.",
};

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </h1>
            <p className="mt-3 border-b border-[#E2E8F0] pb-6 text-[14.5px] text-[#566680]">
              Pre-launch public website notice · Applies to waitlist and
              partnership enquiries
            </p>

            <div className="mt-8 space-y-7 text-[15px] leading-[1.7] text-[#566680]">
              <section>
                <h2 className="text-[19px] font-bold text-[#0E1A2C]">
                  1. Scope of this Notice
                </h2>
                <p className="mt-2">
                  SEVEN is currently developing a portfolio-backed NGN revolving
                  credit solution. This public website is an informational
                  platform. It is not a customer portal, lending origination
                  application, or investment custody interface.
                </p>
              </section>

              <section>
                <h2 className="text-[19px] font-bold text-[#0E1A2C]">
                  2. Information We Collect on This Website
                </h2>
                <p className="mt-2">
                  Through this website, we only collect information that you
                  voluntarily provide in the waitlist or partnership enquiry
                  forms:
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li>
                    <strong className="font-semibold text-[#0E1A2C]">
                      Waitlist registrations:
                    </strong>{" "}
                    Full name, email address, optional phone number, optional
                    area of interest, and your consent confirmation.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#0E1A2C]">
                      Partnership enquiries:
                    </strong>{" "}
                    Organisation name, contact name, business email, partnership
                    category, message content, and your consent confirmation.
                  </li>
                </ul>
                <p className="mt-3">
                  SEVEN does not collect investment account passwords, Bank
                  Verification Numbers (BVN), identity documents, or live
                  portfolio credentials on this public website. Please do not
                  submit sensitive financial credentials through free-text
                  fields.
                </p>
              </section>

              <section>
                <h2 className="text-[19px] font-bold text-[#0E1A2C]">
                  3. How Information Is Used
                </h2>
                <p className="mt-2">
                  Information submitted on this website is used solely to manage
                  waitlist communications regarding SEVEN&apos;s development and
                  launch milestones, or to respond to institutional and
                  commercial partnership enquiries.
                </p>
              </section>

              <section>
                <h2 className="text-[19px] font-bold text-[#0E1A2C]">
                  4. Data Storage &amp; Retention
                </h2>
                <p className="mt-2">
                  Waitlist and partnership records are transmitted only when
                  authorised persistence storage is configured by SEVEN. We
                  retain contact details only for as long as needed to manage
                  product updates or partnership correspondence.
                </p>
              </section>

              <section>
                <h2 className="text-[19px] font-bold text-[#0E1A2C]">
                  5. Future Platform Products
                </h2>
                <p className="mt-2">
                  When SEVEN launches regulated credit or portfolio-connectivity
                  workflows in collaboration with authorised partners, dedicated
                  product-specific privacy notices, permissions and legal
                  agreements will be presented prior to any account connection
                  or credit application.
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
