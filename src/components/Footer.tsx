import React from "react";
import Link from "next/link";
import { NAV_ITEMS } from "@/content/landing";
import { SevenLogo } from "@/components/SevenLogo";

export function Footer() {
  return (
    <footer className="border-t border-[#182036] bg-[#05070F] text-white">
      <div className="mx-auto max-w-[1140px] px-4 pt-14 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#182036] pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 lg:pr-8">
            <Link href="/" aria-label="SEVEN home">
              <SevenLogo variant="light" subtitle="Your Wealth. Your Way." />
            </Link>
            <p className="mt-4 max-w-[40ch] text-[14px] leading-[1.68] text-[#A3B0C7]">
              SEVEN is developing a portfolio-backed revolving credit
              facility and card designed to help eligible investors access
              credit against qualifying holdings without selling them.
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[11px] font-bold tracking-[0.12em] text-[#7F8DA8] uppercase">
              Product
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={`/${item.href}`}
                    className="text-[14px] text-[#C6D4E6] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/understanding-portfolio-backed-credit"
                  className="text-[14px] text-[#C6D4E6] transition-colors hover:text-white"
                >
                  Credit Guide
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[11px] font-bold tracking-[0.12em] text-[#7F8DA8] uppercase">
              Contact &amp; Enquiries
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="mailto:support@getseven.net"
                  className="text-[14px] text-[#C6D4E6] transition-colors hover:text-white"
                >
                  support@getseven.net
                </a>
              </li>
              <li>
                <Link
                  href="/#waitlist"
                  className="text-[14px] text-[#C6D4E6] transition-colors hover:text-white"
                >
                  Register Interest (Waitlist)
                </Link>
              </li>
              <li>
                <Link
                  href="/#waitlist"
                  className="text-[14px] text-[#C6D4E6] transition-colors hover:text-white"
                >
                  Partnership Enquiries
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[11px] font-bold tracking-[0.12em] text-[#7F8DA8] uppercase">
              Legal
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/privacy"
                  className="text-[14px] text-[#C6D4E6] transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-[14px] text-[#C6D4E6] transition-colors hover:text-white"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12.5px] text-[#7F8DA8]">
            &copy; 2026 SEVEN. All rights reserved.
          </p>
          <p className="max-w-[66ch] text-[12px] leading-[1.55] text-[#7F8DA8]">
            SEVEN is currently under development. Previews are illustrative;
            nothing on this page constitutes an offer of credit or confirmed
            partner integration.
          </p>
        </div>
      </div>
    </footer>
  );
}
