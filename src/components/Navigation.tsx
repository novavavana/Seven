"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Info, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/content/landing";
import { DURATION, EASE_EDITORIAL } from "@/lib/motion";
import { SevenLogo } from "@/components/SevenLogo";

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signInNoticeOpen, setSignInNoticeOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 10);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setSignInNoticeOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b border-[#E2E8F0] transition-shadow duration-200 ${
          scrolled
            ? "bg-white/95 shadow-[0_4px_20px_rgba(10,26,51,0.06)] backdrop-blur-[10px]"
            : "bg-white/92 backdrop-blur-[10px]"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1140px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center focus-visible:rounded-[8px]"
            aria-label="SEVEN home"
            onClick={() => setMobileOpen(false)}
          >
            <SevenLogo variant="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={`/${item.href}`}
                className="text-[14px] font-semibold text-[#566680] transition-colors duration-150 hover:text-[#0D2565]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions: Sign In + Get Started */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={() => setSignInNoticeOpen(true)}
              className="inline-flex h-[40px] items-center justify-center rounded-[12px] border border-[#E2E8F0] bg-white px-4 text-[13.5px] font-semibold text-[#0E1A2C] transition-colors hover:bg-[#F3F6FA]"
            >
              Sign In
            </button>
            <Link
              href="/#waitlist"
              className="inline-flex h-[40px] items-center justify-center gap-1.5 rounded-[12px] bg-[#0D2565] px-4 text-[13.5px] font-semibold text-white shadow-[0_8px_18px_-8px_rgba(13,37,101,0.65)] transition-colors hover:bg-[#1B3A8F]"
            >
              <span>Get Started</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] border border-[#E2E8F0] bg-white text-[#0E1A2C] transition-colors hover:bg-[#F3F6FA] lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </header>

      {/* Left Slide-Over Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            {/* Backdrop */}
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[#05070F]/55 backdrop-blur-[2px]"
              onClick={() => setMobileOpen(false)}
            />

            {/* Left Drawer Panel */}
            <motion.aside
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={prefersReducedMotion ? false : { x: "-100%" }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: "-100%" }}
              transition={{
                duration: DURATION.standard,
                ease: EASE_EDITORIAL,
              }}
              className="fixed inset-y-0 left-0 z-10 flex w-[min(320px,84vw)] flex-col justify-between border-r border-[#E2E8F0] bg-white shadow-[0_20px_50px_rgba(7,20,40,0.3)]"
            >
              <div>
                <div className="flex h-[68px] items-center justify-between border-b border-[#E2E8F0] px-5">
                  <Link
                    href="/"
                    aria-label="SEVEN home"
                    onClick={() => setMobileOpen(false)}
                  >
                    <SevenLogo variant="dark" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-white text-[#0E1A2C] hover:bg-[#F3F6FA]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav aria-label="Mobile links" className="px-4 py-4">
                  <ul className="space-y-1">
                    {NAV_ITEMS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={`/${item.href}`}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center justify-between rounded-[12px] px-3.5 py-3 text-[15px] font-semibold text-[#0E1A2C] transition-colors hover:bg-[#EFF2FA] hover:text-[#0D2565]"
                        >
                          <span>{item.label}</span>
                          <ArrowRight
                            className="h-4 w-4 text-[#8794A8]"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              <div className="space-y-2.5 border-t border-[#E2E8F0] bg-[#F3F6FA]/70 p-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setSignInNoticeOpen(true);
                  }}
                  className="inline-flex h-11 w-full items-center justify-center rounded-[12px] border border-[#D5DDE8] bg-white px-4 text-[14px] font-semibold text-[#0E1A2C] transition-colors hover:bg-[#EFF2FA]"
                >
                  Sign In
                </button>
                <Link
                  href="/#waitlist"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[12px] bg-[#0D2565] px-4 text-[14px] font-bold text-white shadow-[0_8px_18px_-8px_rgba(13,37,101,0.65)] transition-colors hover:bg-[#1B3A8F]"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Pre-launch Sign In Info Dialog */}
      <AnimatePresence>
        {signInNoticeOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="signin-dialog-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070F]/60 p-4 backdrop-blur-[3px]"
            onClick={() => setSignInNoticeOpen(false)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
              className="w-full max-w-[440px] rounded-[20px] border border-[#E2E8F0] bg-white p-6 shadow-[0_20px_50px_rgba(7,20,40,0.28)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#EFF2FA] text-[#0D2565]">
                  <Info className="h-5 w-5" aria-hidden="true" />
                </div>
                <button
                  type="button"
                  onClick={() => setSignInNoticeOpen(false)}
                  aria-label="Close dialog"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#E2E8F0] text-[#566680] hover:bg-[#F3F6FA] hover:text-[#0E1A2C]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h2
                id="signin-dialog-title"
                className="mt-4 text-[19px] font-bold tracking-[-0.02em] text-[#0E1A2C]"
              >
                Customer access is pre-launch
              </h2>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#566680]">
                SEVEN is currently in development and has not opened live
                customer accounts yet. Register your interest on the waitlist to
                receive onboarding invitations as launch milestones open.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSignInNoticeOpen(false)}
                  className="inline-flex h-10 items-center justify-center rounded-[12px] border border-[#E2E8F0] bg-white px-4 text-[13.5px] font-semibold text-[#0E1A2C] hover:bg-[#F3F6FA]"
                >
                  Close
                </button>
                <Link
                  href="/#waitlist"
                  onClick={() => setSignInNoticeOpen(false)}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[12px] bg-[#0D2565] px-4 text-[13.5px] font-semibold text-white hover:bg-[#1B3A8F]"
                >
                  <span>Join the Waitlist</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
