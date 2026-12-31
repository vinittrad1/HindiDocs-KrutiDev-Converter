import React, { useId } from "react";

export type BrandTheme = "emerald-light" | "dark";

interface LogoProps {
  /** "emerald-light" matches HindiDocs AI (#086355 + #F59E0B); "dark" matches Suite Navbar & Dark Mode */
  theme?: BrandTheme;
  /** Icon height in px (default: 34 for .oaBrand sidebar, use 68 for Hero card) */
  size?: number;
  /** Show "HindiDocs AI" wordmark beside the icon */
  showWordmark?: boolean;
  /** Tilt slightly like the "आज क्या तैयार करें?" hero card */
  heroCard?: boolean;
  className?: string;
}

function getPalette(theme: BrandTheme) {
  if (theme === "dark") {
    return {
      pageBg: "#0F172A",
      stroke: "#F8FAFC",
      grid: "#1E293B",
      accent: "#F59E0B",
      wordMain: "#FFFFFF",
      wordAi: "#F59E0B",
    };
  }
  // Matches live hindidocs.in theme_color (#086355) + warm saffron spark (#EA580C / #F59E0B)
  return {
    pageBg: "#FFFFFF",
    stroke: "#086355",
    grid: "#CBE5DF",
    accent: "#EA580C",
    wordMain: "#0F172A",
    wordAi: "#086355",
  };
}

/**
 * Official HindiDocs AI Wide 'ह' + Structured Table Grid + AI Spark Mark
 * Pure vector paths — zero external Hindi font dependency.
 */
export const HindiDocsLogo: React.FC<LogoProps> = ({
  theme = "emerald-light",
  size = 34,
  showWordmark = true,
  heroCard = false,
  className = "",
}) => {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const clipId = `hd-clip-${rawId}`;
  const c = getPalette(theme);

  const iconSvg = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      width={size}
      height={size}
      aria-hidden="true"
      style={{ display: "block", flexShrink: 0 }}
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M27 15 H70 L95 40 V95 A9 9 0 0 1 86 104 H27 A9 9 0 0 1 18 95 V24 A9 9 0 0 1 27 15 Z" />
        </clipPath>
      </defs>
      <path
        d="M27 15 H70 L95 40 V95 A9 9 0 0 1 86 104 H27 A9 9 0 0 1 18 95 V24 A9 9 0 0 1 27 15 Z"
        fill={c.pageBg}
      />
      <g clipPath={`url(#${clipId})`} stroke={c.grid} strokeWidth="1.6">
        <line x1="37" y1="15" x2="37" y2="104" />
        <line x1="56.5" y1="15" x2="56.5" y2="104" />
        <line x1="76" y1="15" x2="76" y2="104" />
        <line x1="18" y1="37" x2="95" y2="37" />
        <line x1="18" y1="56" x2="95" y2="56" />
        <line x1="18" y1="75" x2="95" y2="75" />
        <line x1="18" y1="93" x2="95" y2="93" />
      </g>
      <path d="M71 18 L92 39 H76 A5 5 0 0 1 71 34 Z" fill={c.accent} />
      <path
        d="M70 15 V33 A7 7 0 0 0 77 40 H95"
        fill="none"
        stroke={c.stroke}
        strokeWidth="5.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M76 104 H86 A9 9 0 0 0 95 95 V40 L70 15 H27 A9 9 0 0 0 18 24 V95 A9 9 0 0 0 27 104 H46"
        fill="none"
        stroke={c.stroke}
        strokeWidth="5.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M100 4 C100 13.5 102.5 17 113 17 C102.5 17 100 20.5 100 30 C100 20.5 97.5 17 87 17 C97.5 17 100 13.5 100 4 Z"
        fill={c.accent}
      />
      <g transform="translate(3, 3)">
        <polygon points="29,45.5 82,45.5 85.5,52.5 32.5,52.5" fill={c.accent} />
        <path
          d="M69 49 V62 H48 C35.5 62 34.5 75.5 48.5 77 C62 73.5 74.5 78.5 73 88 C72 94.5 64.5 97 58.5 93"
          fill="none"
          stroke={c.accent}
          strokeWidth="7.8"
          strokeLinejoin="round"
        />
        <path
          d="M49.5 76.5 C37.5 80.5 36.5 95 48 103 C54.5 107.2 63.5 109.5 72.5 110.5"
          fill="none"
          stroke={c.accent}
          strokeWidth="7.8"
        />
      </g>
      <g>
        <polygon points="29,45.5 82,45.5 85.5,52.5 32.5,52.5" fill={c.stroke} />
        <path
          d="M69 49 V62 H48 C35.5 62 34.5 75.5 48.5 77 C62 73.5 74.5 78.5 73 88 C72 94.5 64.5 97 58.5 93"
          fill="none"
          stroke={c.stroke}
          strokeWidth="7.8"
          strokeLinejoin="round"
        />
        <path
          d="M49.5 76.5 C37.5 80.5 36.5 95 48 103 C54.5 107.2 63.5 109.5 72.5 110.5"
          fill="none"
          stroke={c.stroke}
          strokeWidth="7.8"
        />
      </g>
    </svg>
  );

  if (heroCard) {
    return (
      <div
        className={className}
        style={{
          display: "inline-flex",
          padding: 12,
          borderRadius: 22,
          background: "#FFFFFF",
          boxShadow: "6px 8px 0px #BCE3DC, 0 8px 24px rgba(8, 99, 85, 0.08)",
          transform: "rotate(-4deg)",
        }}
      >
        {iconSvg}
      </div>
    );
  }

  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
      }}
    >
      {iconSvg}
      {showWordmark && (
        <span
          style={{
            fontWeight: 800,
            fontSize: Math.round(size * 0.56),
            letterSpacing: "-0.02em",
            lineHeight: 1,
            color: c.wordMain,
          }}
        >
          HindiDocs{" "}
          <span style={{ color: theme === "dark" ? "#F59E0B" : "#086355" }}>
            AI
          </span>
        </span>
      )}
    </span>
  );
};

interface LoaderProps {
  /** Processing label shown beside/below the self-writing 'ह' */
  label?: string;
  /** Icon size in px (default 40 for inline .hdWait bubble, 64 for modal/PDF export) */
  size?: number;
  /** Set true when generation completes to settle on the finished 'ह' mark */
  done?: boolean;
  theme?: BrandTheme;
  className?: string;
}

/**
 * Self-writing 'ह' Processing Loader — drop-in replacement for `.hdWait` ("जवाब तैयार हो रहा है…")
 * Respects `prefers-reduced-motion: reduce`.
 */
export const HindiDocsLoader: React.FC<LoaderProps> = ({
  label = "जवाब तैयार हो रहा है…",
  size = 40,
  done = false,
  theme = "emerald-light",
  className = "",
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const c = getPalette(theme);
  const iter = done ? "1" : "infinite";
  const dur = done ? "1.5s" : "2.3s";

  return (
    <div
      role="status"
      aria-live="polite"
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 120 120"
        width={size}
        height={size}
        aria-hidden="true"
        style={{ display: "block", flexShrink: 0 }}
      >
        <style>{`
          @keyframes hdBar_${uid} {
            0%, 6% { stroke-dashoffset: 100; opacity: 0; }
            8% { opacity: 1; }
            24%, 88% { stroke-dashoffset: 0; opacity: 1; }
            ${done ? "100% { stroke-dashoffset: 0; opacity: 1; }" : "96%, 100% { stroke-dashoffset: 0; opacity: 0; }"}
          }
          @keyframes hdBody_${uid} {
            0%, 22% { stroke-dashoffset: 100; opacity: 0; }
            24% { opacity: 1; }
            56%, 88% { stroke-dashoffset: 0; opacity: 1; }
            ${done ? "100% { stroke-dashoffset: 0; opacity: 1; }" : "96%, 100% { stroke-dashoffset: 0; opacity: 0; }"}
          }
          @keyframes hdTail_${uid} {
            0%, 52% { stroke-dashoffset: 100; opacity: 0; }
            54% { opacity: 1; }
            76%, 88% { stroke-dashoffset: 0; opacity: 1; }
            ${done ? "100% { stroke-dashoffset: 0; opacity: 1; }" : "96%, 100% { stroke-dashoffset: 0; opacity: 0; }"}
          }
          @keyframes hdGlow_${uid} {
            0%, 68% { opacity: 0; transform: translate(0px, 0px); }
            80%, 88% { opacity: 1; transform: translate(3px, 3px); }
            ${done ? "100% { opacity: 1; transform: translate(3px, 3px); }" : "96%, 100% { opacity: 0; transform: translate(3px, 3px); }"}
          }
          @keyframes hdStar_${uid} {
            0%, 66% { transform: scale(0.25) rotate(-25deg); opacity: 0.25; }
            80% { transform: scale(1.18) rotate(0deg); opacity: 1; }
            88% { transform: scale(1) rotate(0deg); opacity: 1; }
            ${done ? "100% { transform: scale(1) rotate(0deg); opacity: 1; }" : "96%, 100% { transform: scale(0.4); opacity: 0.25; }"}
          }
          .hd-s1-${uid} { stroke-dasharray: 100; stroke-dashoffset: 100; animation: hdBar_${uid} ${dur} cubic-bezier(0.4, 0, 0.2, 1) ${iter} forwards; }
          .hd-s2-${uid} { stroke-dasharray: 100; stroke-dashoffset: 100; animation: hdBody_${uid} ${dur} cubic-bezier(0.4, 0, 0.2, 1) ${iter} forwards; }
          .hd-s3-${uid} { stroke-dasharray: 100; stroke-dashoffset: 100; animation: hdTail_${uid} ${dur} cubic-bezier(0.4, 0, 0.2, 1) ${iter} forwards; }
          .hd-gl-${uid} { opacity: 0; animation: hdGlow_${uid} ${dur} ease-out ${iter} forwards; }
          .hd-st-${uid} { transform-origin: 100px 17px; animation: hdStar_${uid} ${dur} ease-out ${iter} forwards; }
          @media (prefers-reduced-motion: reduce) {
            .hd-s1-${uid}, .hd-s2-${uid}, .hd-s3-${uid} { animation: none; stroke-dashoffset: 0; opacity: 1; }
            .hd-gl-${uid} { animation: none; opacity: 1; transform: translate(3px, 3px); }
            .hd-st-${uid} { animation: none; opacity: 1; transform: none; }
          }
        `}</style>
        <defs>
          <clipPath id={`clp-${uid}`}>
            <path d="M27 15 H70 L95 40 V95 A9 9 0 0 1 86 104 H27 A9 9 0 0 1 18 95 V24 A9 9 0 0 1 27 15 Z" />
          </clipPath>
        </defs>
        <path
          d="M27 15 H70 L95 40 V95 A9 9 0 0 1 86 104 H27 A9 9 0 0 1 18 95 V24 A9 9 0 0 1 27 15 Z"
          fill={c.pageBg}
        />
        <g clipPath={`url(#clp-${uid})`} stroke={c.grid} strokeWidth="1.6">
          <line x1="37" y1="15" x2="37" y2="104" />
          <line x1="56.5" y1="15" x2="56.5" y2="104" />
          <line x1="76" y1="15" x2="76" y2="104" />
          <line x1="18" y1="37" x2="95" y2="37" />
          <line x1="18" y1="56" x2="95" y2="56" />
          <line x1="18" y1="75" x2="95" y2="75" />
          <line x1="18" y1="93" x2="95" y2="93" />
        </g>
        <path d="M71 18 L92 39 H76 A5 5 0 0 1 71 34 Z" fill={c.accent} />
        <path
          d="M70 15 V33 A7 7 0 0 0 77 40 H95"
          fill="none"
          stroke={c.stroke}
          strokeWidth="5.6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          d="M76 104 H86 A9 9 0 0 0 95 95 V40 L70 15 H27 A9 9 0 0 0 18 24 V95 A9 9 0 0 0 27 104 H46"
          fill="none"
          stroke={c.stroke}
          strokeWidth="5.6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          className={`hd-st-${uid}`}
          d="M100 4 C100 13.5 102.5 17 113 17 C102.5 17 100 20.5 100 30 C100 20.5 97.5 17 87 17 C97.5 17 100 13.5 100 4 Z"
          fill={c.accent}
        />
        <g className={`hd-gl-${uid}`}>
          <line x1="30.5" y1="49" x2="84" y2="49" stroke={c.accent} strokeWidth="7.2" />
          <path
            d="M69 49 V62 H48 C35.5 62 34.5 75.5 48.5 77 C62 73.5 74.5 78.5 73 88 C72 94.5 64.5 97 58.5 93"
            fill="none"
            stroke={c.accent}
            strokeWidth="7.8"
            strokeLinejoin="round"
          />
          <path
            d="M49.5 76.5 C37.5 80.5 36.5 95 48 103 C54.5 107.2 63.5 109.5 72.5 110.5"
            fill="none"
            stroke={c.accent}
            strokeWidth="7.8"
          />
        </g>
        <g>
          <line
            className={`hd-s1-${uid}`}
            pathLength={100}
            x1="30.5"
            y1="49"
            x2="84"
            y2="49"
            stroke={c.stroke}
            strokeWidth="7.2"
          />
          <path
            className={`hd-s2-${uid}`}
            pathLength={100}
            d="M69 49 V62 H48 C35.5 62 34.5 75.5 48.5 77 C62 73.5 74.5 78.5 73 88 C72 94.5 64.5 97 58.5 93"
            fill="none"
            stroke={c.stroke}
            strokeWidth="7.8"
            strokeLinejoin="round"
          />
          <path
            className={`hd-s3-${uid}`}
            pathLength={100}
            d="M49.5 76.5 C37.5 80.5 36.5 95 48 103 C54.5 107.2 63.5 109.5 72.5 110.5"
            fill="none"
            stroke={c.stroke}
            strokeWidth="7.8"
          />
        </g>
      </svg>
      {label && (
        <span
          style={{
            fontFamily: '"HindiDocs.in", "Mangal", "Noto Sans Devanagari", sans-serif',
            fontSize: 15,
            fontWeight: 600,
            color: theme === "dark" ? "#F1F5F9" : "#086355",
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
};
