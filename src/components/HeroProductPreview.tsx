"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { RotateCw } from "lucide-react";
import { DURATION, EASE_EDITORIAL } from "@/lib/motion";

/**
 * Interactive 3D product preview inspired directly by SEVEN Demo (3).html:
 * 1) Pointer-tracked 3D fanned Virtual (black & gold) + Physical (metallic gold)
 *    cards with 3D Z-depth separation, specular sheen, and 180-deg 3D flip.
 * 2) Illustrative Credit Overview card with 3D hover depth and animated ring.
 */
export function HeroProductPreview() {
  const [focusedCard, setFocusedCard] = useState<"virtual" | "physical">(
    "physical"
  );
  const [flipped, setFlipped] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const stackRef = useRef<HTMLDivElement | null>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 22, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 22, mass: 0.6 });

  const stageRotateY = useTransform(smoothX, [0, 1], [-12, 12]);
  const stageRotateX = useTransform(smoothY, [0, 1], [9, -9]);

  const sheenX = useTransform(smoothX, [0, 1], [10, 90]);
  const sheenY = useTransform(smoothY, [0, 1], [10, 90]);
  const cardSpecular = useMotionTemplate`radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.24), transparent 55%)`;

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || !stackRef.current) return;
    const rect = stackRef.current.getBoundingClientRect();
    mouseX.set(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)));
    mouseY.set(Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)));
  }

  function handlePointerLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }

  const isVirtualFocused = focusedCard === "virtual";

  return (
    <div
      aria-label="Interactive 3D SEVEN card and facility preview"
      className="space-y-4"
    >
      {/* 3D Perspective Fanned Dual Card Stage */}
      <div
        ref={stackRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ perspective: "1200px" }}
        className="relative mx-auto h-[244px] max-w-[440px] select-none sm:h-[260px]"
      >
        <motion.div
          style={
            prefersReducedMotion
              ? { transformStyle: "preserve-3d" }
              : {
                  rotateX: stageRotateX,
                  rotateY: stageRotateY,
                  transformStyle: "preserve-3d",
                }
          }
          className="relative h-full w-full"
        >
          {/* VIRTUAL BLACK CARD (2-sided 3D) */}
          <motion.div
            animate={
              prefersReducedMotion
                ? {
                    rotateZ: isVirtualFocused ? -2 : -7,
                    rotateY: isVirtualFocused && flipped ? 180 : 0,
                  }
                : {
                    rotateZ: isVirtualFocused ? -2 : -7,
                    rotateY: isVirtualFocused && flipped ? 180 : 0,
                    y: isVirtualFocused ? -6 : 4,
                    z: isVirtualFocused ? 46 : 6,
                    scale: isVirtualFocused ? 1.03 : 0.96,
                  }
            }
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            style={{
              transformStyle: "preserve-3d",
              zIndex: isVirtualFocused ? 20 : 10,
            }}
            onClick={() => setFocusedCard("virtual")}
            className="absolute left-0 top-1 aspect-[1.586/1] w-[77%] max-w-[305px] cursor-pointer"
          >
            {/* Front Face */}
            <div
              style={{ backfaceVisibility: "hidden" }}
              className="seven-card-black absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[18px] p-4 text-left sm:p-5"
            >
              {!prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ background: cardSpecular }}
                />
              )}

              <svg
                aria-hidden="true"
                viewBox="0 0 400 250"
                preserveAspectRatio="xMaxYMin slice"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <g
                  fill="none"
                  stroke="#D9B55E"
                  strokeOpacity="0.28"
                  strokeWidth="1.2"
                >
                  <circle cx="370" cy="-10" r="70" />
                  <circle cx="370" cy="-10" r="110" />
                  <circle cx="370" cy="-10" r="150" />
                  <circle cx="370" cy="-10" r="190" />
                </g>
                <path
                  d="M-20 230 C 120 150, 240 260, 430 170"
                  stroke="#D9B55E"
                  strokeOpacity="0.3"
                  fill="none"
                  strokeWidth="1.2"
                />
              </svg>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2 -bottom-6 font-sans text-[110px] leading-none font-black italic tracking-[-0.06em] text-[#D9B55E]/10"
              >
                7
              </span>

              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <span className="block text-[15px] font-extrabold tracking-[0.2em]">
                    SEVEN
                  </span>
                  <span className="mt-0.5 block text-[10px] font-medium opacity-75">
                    Virtual credit card
                  </span>
                </div>
                <span className="h-[25px] w-[34px] rounded-[6px] bg-gradient-to-br from-[#E8D08A] to-[#B99A4A]" />
              </div>

              <div className="relative z-10 text-[15px] font-semibold tracking-[0.12em] tabular-nums sm:text-[16px]">
                •••• •••• •••• 7777
              </div>

              <div className="relative z-10 flex items-end justify-between text-[10px] tracking-[0.06em] uppercase">
                <div>
                  <span className="block opacity-75">Cardholder</span>
                  <b className="mt-0.5 block text-[11.5px]">Illustrative</b>
                </div>
                <div className="text-right">
                  <span className="block opacity-75">Facility</span>
                  <b className="mt-0.5 block text-[11.5px]">Revolving</b>
                </div>
              </div>
            </div>

            {/* Back Face */}
            <div
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
              className="seven-card-black absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[18px] p-4 text-left sm:p-5"
            >
              <div className="h-7 w-[calc(100%+2.5rem)] -mx-5 bg-[#1B1D24]" />
              <div className="space-y-1.5 text-[11px] leading-[1.45] text-[#F9E7A6]/85">
                <p className="m-0 font-bold tracking-[0.08em] uppercase text-[#E9C766]">
                  Portfolio-Backed Virtual Card
                </p>
                <p className="m-0">
                  Backed by qualifying holdings once approved and formally
                  pledged through authorised partners.
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-[#D4AF37]/30 pt-2 text-[9.5px] tracking-[0.08em] uppercase text-[#E9C766]/75">
                <span>Illustrative Preview</span>
                <span>SEVEN</span>
              </div>
            </div>
          </motion.div>

          {/* PHYSICAL GOLD CARD (2-sided 3D) */}
          <motion.div
            animate={
              prefersReducedMotion
                ? {
                    rotateZ: !isVirtualFocused ? 2 : 6,
                    rotateY: !isVirtualFocused && flipped ? 180 : 0,
                  }
                : {
                    rotateZ: !isVirtualFocused ? 2 : 6,
                    rotateY: !isVirtualFocused && flipped ? 180 : 0,
                    y: !isVirtualFocused ? 4 : 10,
                    z: !isVirtualFocused ? 46 : 6,
                    scale: !isVirtualFocused ? 1.03 : 0.96,
                  }
            }
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            style={{
              transformStyle: "preserve-3d",
              zIndex: !isVirtualFocused ? 20 : 10,
            }}
            onClick={() => setFocusedCard("physical")}
            className="absolute right-0 top-[36px] aspect-[1.586/1] w-[77%] max-w-[305px] cursor-pointer"
          >
            {/* Front Face */}
            <div
              style={{ backfaceVisibility: "hidden" }}
              className="seven-card-gold absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[18px] p-4 text-left sm:p-5"
            >
              {!prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ background: cardSpecular }}
                />
              )}

              <svg
                aria-hidden="true"
                viewBox="0 0 400 250"
                preserveAspectRatio="xMaxYMin slice"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
              >
                <g
                  fill="none"
                  stroke="#5A4108"
                  strokeOpacity="0.32"
                  strokeWidth="1.2"
                >
                  <circle cx="370" cy="-10" r="70" />
                  <circle cx="370" cy="-10" r="110" />
                  <circle cx="370" cy="-10" r="150" />
                  <circle cx="370" cy="-10" r="190" />
                </g>
                <path
                  d="M-20 230 C 120 150, 240 260, 430 170"
                  stroke="#5A4108"
                  strokeOpacity="0.32"
                  fill="none"
                  strokeWidth="1.2"
                />
              </svg>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2 -bottom-6 font-sans text-[110px] leading-none font-black italic tracking-[-0.06em] text-[#1A1204]/12"
              >
                7
              </span>

              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <span className="block text-[15px] font-extrabold tracking-[0.2em]">
                    SEVEN
                  </span>
                  <span className="mt-0.5 block text-[10px] font-semibold opacity-75">
                    Physical credit card
                  </span>
                </div>
                <span className="h-[25px] w-[34px] rounded-[6px] bg-gradient-to-br from-[#2A1D03] to-[#5B410B]" />
              </div>

              <div className="relative z-10 text-[15px] font-bold tracking-[0.12em] tabular-nums sm:text-[16px]">
                •••• •••• •••• 7777
              </div>

              <div className="relative z-10 flex items-end justify-between text-[10px] tracking-[0.06em] uppercase">
                <div>
                  <span className="block opacity-75">Cardholder</span>
                  <b className="mt-0.5 block text-[11.5px]">Illustrative</b>
                </div>
                <div className="text-right">
                  <span className="block opacity-75">Status</span>
                  <b className="mt-0.5 block text-[11.5px]">Pre-Launch</b>
                </div>
              </div>
            </div>

            {/* Back Face */}
            <div
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
              className="seven-card-gold absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[18px] p-4 text-left sm:p-5"
            >
              <div className="h-7 w-[calc(100%+2.5rem)] -mx-5 bg-[#2A1D03]/90" />
              <div className="space-y-1.5 text-[11px] leading-[1.45] text-[#2A1D03]">
                <p className="m-0 font-bold tracking-[0.08em] uppercase">
                  Physical Card · Pre-Launch
                </p>
                <p className="m-0 font-medium">
                  Card issuance remains subject to licensed partner setup,
                  approval and active collateral arrangements.
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-[#5A4108]/30 pt-2 text-[9.5px] font-bold tracking-[0.08em] uppercase text-[#2A1D03]/80">
                <span>Illustrative Preview</span>
                <span>SEVEN</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Stationary Interactive 3D Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <div
          role="group"
          aria-label="Preview card type"
          className="inline-flex rounded-[12px] border border-white/15 bg-white/10 p-1 text-[12px] font-semibold backdrop-blur-[6px]"
        >
          <button
            type="button"
            onClick={() => setFocusedCard("virtual")}
            aria-pressed={focusedCard === "virtual"}
            className={`rounded-[9px] px-3 py-1 transition-colors ${
              focusedCard === "virtual"
                ? "bg-white text-[#0E1426]"
                : "text-[#CFE0FF] hover:text-white"
            }`}
          >
            Virtual Black Card
          </button>
          <button
            type="button"
            onClick={() => setFocusedCard("physical")}
            aria-pressed={focusedCard === "physical"}
            className={`rounded-[9px] px-3 py-1 transition-colors ${
              focusedCard === "physical"
                ? "bg-white text-[#0E1426]"
                : "text-[#CFE0FF] hover:text-white"
            }`}
          >
            Physical Gold Card
          </button>
        </div>

        <button
          type="button"
          onClick={() => setFlipped((prev) => !prev)}
          aria-pressed={flipped}
          className="inline-flex h-[34px] items-center gap-1.5 rounded-[12px] border border-white/20 bg-white/10 px-3 text-[12px] font-semibold text-white transition-colors hover:bg-white/20"
        >
          <RotateCw className="h-3.5 w-3.5 text-[#8FB0FF]" aria-hidden="true" />
          <span>{flipped ? "Show Front" : "Flip Card 3D"}</span>
        </button>
      </div>

      {/* Illustrative Credit Overview Card with 3D Hover Lift */}
      <div style={{ perspective: "1000px" }} className="mx-auto max-w-[440px]">
        <motion.div
          whileHover={
            prefersReducedMotion
              ? undefined
              : { rotateX: 2.5, rotateY: -2, y: -3 }
          }
          transition={{ duration: DURATION.standard, ease: EASE_EDITORIAL }}
          className="seven-hero-card relative overflow-hidden rounded-[22px] border border-white/15 p-5 text-white"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold tracking-[0.12em] text-[#CFE0FF] uppercase">
                  Credit Overview
                </span>
                <span className="rounded-full bg-[#FFF1D6]/20 px-2.5 py-0.5 text-[10.5px] font-bold text-[#F3C25D]">
                  Illustrative Preview
                </span>
              </div>
              <p className="mt-2 text-[22px] font-extrabold tracking-[-0.03em] text-white sm:text-[25px]">
                Revolving Credit Facility
              </p>
              <p className="mt-0.5 text-[12.5px] text-white/75">
                Calculated from assessed eligible holdings, subject to approval
              </p>
            </div>

            <div
              aria-hidden="true"
              className="relative flex h-[72px] w-[72px] shrink-0 items-center justify-center"
            >
              <svg width="72" height="72" viewBox="0 0 72 72">
                <circle
                  cx="36"
                  cy="36"
                  r="29"
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="6"
                />
                <motion.circle
                  cx="36"
                  cy="36"
                  r="29"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="112 182"
                  transform="rotate(-90 36 36)"
                  initial={
                    prefersReducedMotion ? false : { strokeDashoffset: 112 }
                  }
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 0.9, delay: 0.25, ease: EASE_EDITORIAL }}
                />
              </svg>
              <span className="absolute text-center text-[10.5px] font-bold leading-tight text-white">
                Assess
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/15 pt-3.5 text-[12px]">
            <div>
              <small className="block text-[10.5px] tracking-[0.04em] text-white/65">
                Portfolio
              </small>
              <b className="font-semibold text-white">Connected</b>
            </div>
            <div>
              <small className="block text-[10.5px] tracking-[0.04em] text-white/65">
                Collateral
              </small>
              <b className="font-semibold text-[#8FB0FF]">Partner Pledge</b>
            </div>
            <div>
              <small className="block text-[10.5px] tracking-[0.04em] text-white/65">
                Availability
              </small>
              <b className="font-semibold text-[#F3C25D]">Pre-Launch</b>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
