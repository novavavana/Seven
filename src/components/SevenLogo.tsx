import React from "react";
import Image from "next/image";

interface SevenLogoProps {
  variant?: "dark" | "light";
  subtitle?: string;
  className?: string;
}

/**
 * Official SEVEN brand lockup using the extracted mark from SEVEN Demo (3).html
 * paired with bold tracked uppercase typography.
 */
export function SevenLogo({
  variant = "dark",
  subtitle,
  className = "",
}: SevenLogoProps) {
  const wordColor = variant === "dark" ? "text-[#0E1A2C]" : "text-white";
  const subColor = variant === "dark" ? "text-[#566680]" : "text-[#9FB4CF]";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <Image
        src="/seven-logo.png"
        alt=""
        width={30}
        height={30}
        priority
        className="h-[30px] w-[30px] shrink-0 rounded-[8px] object-contain"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-sans text-[16px] font-extrabold tracking-[0.14em] uppercase ${wordColor}`}
        >
          SEVEN
        </span>
        {subtitle && (
          <span
            className={`mt-0.5 text-[10.5px] font-medium tracking-[0.02em] ${subColor}`}
          >
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );
}
