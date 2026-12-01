import React from "react";

interface LogoProps {
  variant?: "horizontal" | "stacked";
  theme?: "dark" | "light";
  className?: string;
}

/**
 * Brand logo for INAD RENT CAR matching the uploaded rounded-diamond road & car emblem.
 */
export function InadLogo({
  variant = "horizontal",
  theme = "dark",
  className = "",
}: LogoProps) {
  const strokeColor = theme === "dark" ? "#112238" : "#FFFFFF";
  const textColor = theme === "dark" ? "#112238" : "#FFFFFF";
  const subTextColor = theme === "dark" ? "#1E3554" : "#DCE8F7";
  const goldAccent = "#C59B48";

  const emblem = (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={variant === "stacked" ? "h-16 w-16" : "h-11 w-11 shrink-0"}
      aria-hidden="true"
    >
      {/* Outer rounded diamond */}
      <path
        d="M52 10C56.4 5.6 63.6 5.6 68 10L104 46C108.4 50.4 108.4 57.6 104 62L68 98C63.6 102.4 56.4 102.4 52 98L16 62C11.6 57.6 11.6 50.4 16 46L52 10Z"
        stroke={strokeColor}
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Top curved road line with subtle gold accent */}
      <path
        d="M60 8V22C60 32 34 39 34 56C34 70 46 82 58 94"
        stroke={goldAccent}
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M58 8V21C58 31 32 38 32 56C32 71 45 83 56 95"
        stroke={strokeColor}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M62 8V23C62 34 38 40 38 55"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Stylized car roof & hood silhouette */}
      <path
        d="M38 55C45 48 64 47 74 54C82 59 95 60 100 66"
        stroke={strokeColor}
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Car cabin line */}
      <path
        d="M42 56C50 58 64 58 75 56"
        stroke={strokeColor}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Front wheel arch */}
      <path
        d="M78 69C78 63.5 83.5 60 89 62C92.5 63.2 94.5 66 95 69"
        stroke={strokeColor}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      {/* Speed horizontal bars */}
      <path
        d="M41 72H98"
        stroke={strokeColor}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M45 80H92"
        stroke={strokeColor}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );

  if (variant === "stacked") {
    return (
      <div className={`inline-flex flex-col items-center gap-1 select-none ${className}`}>
        {emblem}
        <div className="text-center leading-none">
          <div
            className="text-2xl font-extrabold tracking-[0.22em]"
            style={{ color: textColor }}
          >
            INAD
          </div>
          <div
            className="mt-1 text-[10px] font-semibold tracking-[0.38em]"
            style={{ color: subTextColor }}
          >
            RENT CAR
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {emblem}
      <div className="leading-none">
        <div
          className="text-[22px] font-extrabold tracking-[0.18em]"
          style={{ color: textColor }}
        >
          INAD
        </div>
        <div
          className="mt-0.5 text-[9px] font-semibold tracking-[0.34em]"
          style={{ color: subTextColor }}
        >
          RENT CAR
        </div>
      </div>
    </div>
  );
}
