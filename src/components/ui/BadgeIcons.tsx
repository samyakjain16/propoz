"use client";

/**
 * Custom SVG badge icons for each achievement.
 * Each icon is designed to work at any size and renders white artwork
 * on a transparent background (the badge container provides the gradient bg).
 */

interface IconProps {
  className?: string;
}

function FirstSteps({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* House */}
      <path d="M24 8L6 22h4v16h28V22h4L24 8z" fill="white" opacity={0.9} />
      <path d="M24 8L6 22h4v16h28V22h4L24 8z" stroke="white" strokeWidth={1.5} strokeLinejoin="round" />
      {/* Door */}
      <rect x={20} y={28} width={8} height={10} rx={1} fill="white" opacity={0.3} />
      {/* Window */}
      <rect x={13} y={24} width={6} height={5} rx={1} fill="white" opacity={0.3} />
      <rect x={29} y={24} width={6} height={5} rx={1} fill="white" opacity={0.3} />
      {/* Chimney */}
      <rect x={32} y={12} width={4} height={8} rx={0.5} fill="white" opacity={0.7} />
      {/* Path/steps leading to door */}
      <path d="M22 38h4v2h-4z" fill="white" opacity={0.2} />
      <path d="M21 40h6v2h-6z" fill="white" opacity={0.15} />
      <path d="M20 42h8v2h-8z" fill="white" opacity={0.1} />
    </svg>
  );
}

function QuickLearner({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Open book left page */}
      <path d="M24 12C20 10 14 9 8 10v24c6-1 12 0 16 2V12z" fill="white" opacity={0.85} />
      {/* Open book right page */}
      <path d="M24 12c4-2 10-3 16-2v24c-6-1-12 0-16 2V12z" fill="white" opacity={0.7} />
      {/* Spine */}
      <path d="M24 12v24" stroke="white" strokeWidth={1.5} opacity={0.4} />
      {/* Text lines left */}
      <line x1={12} y1={17} x2={20} y2={17} stroke="white" strokeWidth={1} opacity={0.3} />
      <line x1={12} y1={21} x2={19} y2={21} stroke="white" strokeWidth={1} opacity={0.3} />
      <line x1={12} y1={25} x2={20} y2={25} stroke="white" strokeWidth={1} opacity={0.3} />
      <line x1={12} y1={29} x2={18} y2={29} stroke="white" strokeWidth={1} opacity={0.3} />
      {/* Text lines right */}
      <line x1={28} y1={17} x2={36} y2={17} stroke="white" strokeWidth={1} opacity={0.3} />
      <line x1={28} y1={21} x2={35} y2={21} stroke="white" strokeWidth={1} opacity={0.3} />
      <line x1={28} y1={25} x2={36} y2={25} stroke="white" strokeWidth={1} opacity={0.3} />
      {/* Bookmark ribbon */}
      <path d="M30 10v8l2-2 2 2V10z" fill="white" opacity={0.5} />
    </svg>
  );
}

function ModuleMaster({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Cap base */}
      <path d="M24 14L4 24l20 10 20-10L24 14z" fill="white" opacity={0.9} />
      {/* Cap top board */}
      <path d="M24 14L4 24l20 10 20-10L24 14z" fill="white" opacity={0.85} stroke="white" strokeWidth={1} />
      {/* Tassel string */}
      <path d="M38 26v10" stroke="white" strokeWidth={1.5} opacity={0.6} strokeLinecap="round" />
      {/* Tassel */}
      <path d="M36 36c0 0 1 4 2 4s2-4 2-4" fill="white" opacity={0.5} />
      <circle cx={38} cy={36} r={1.5} fill="white" opacity={0.7} />
      {/* Button on top */}
      <circle cx={24} cy={22} r={2} fill="white" opacity={0.4} />
      {/* Shadow/depth on cap */}
      <path d="M24 34L4 24v4l20 10 20-10v-4L24 34z" fill="white" opacity={0.15} />
    </svg>
  );
}

function DoubleDown({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* House 1 (left, slightly behind) */}
      <path d="M16 16L6 24h3v12h14V24h3L16 16z" fill="white" opacity={0.6} />
      <rect x={13} y={28} width={4} height={5} rx={0.5} fill="white" opacity={0.2} />
      {/* House 2 (right, front) */}
      <path d="M32 12L22 20h3v16h14V20h3L32 12z" fill="white" opacity={0.9} />
      <rect x={29} y={28} width={4} height={8} rx={0.5} fill="white" opacity={0.3} />
      <rect x={26} y={22} width={4} height={4} rx={0.5} fill="white" opacity={0.25} />
      {/* Arrow between them suggesting growth */}
      <path d="M18 38h8" stroke="white" strokeWidth={1.5} strokeLinecap="round" opacity={0.4} />
      <path d="M24 36l2 2-2 2" stroke="white" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity={0.4} />
    </svg>
  );
}

function PropertyScholar({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Trophy cup */}
      <path d="M16 10h16v4c0 6-3 12-8 14-5-2-8-8-8-14V10z" fill="white" opacity={0.9} />
      {/* Left handle */}
      <path d="M16 14h-4c-2 0-3 2-2 5 1 3 3 5 6 5" stroke="white" strokeWidth={1.5} fill="none" opacity={0.6} />
      {/* Right handle */}
      <path d="M32 14h4c2 0 3 2 2 5-1 3-3 5-6 5" stroke="white" strokeWidth={1.5} fill="none" opacity={0.6} />
      {/* Stem */}
      <rect x={22} y={28} width={4} height={6} fill="white" opacity={0.7} />
      {/* Base */}
      <path d="M16 34h16v3c0 1-1 2-2 2H18c-1 0-2-1-2-2v-3z" fill="white" opacity={0.8} />
      {/* Star on trophy */}
      <path d="M24 14l1.5 3 3.5.5-2.5 2.5.5 3.5L24 22l-3 1.5.5-3.5-2.5-2.5 3.5-.5z" fill="white" opacity={0.35} />
    </svg>
  );
}

function Century({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* "100" text styled as badge */}
      <text x="24" y="29" textAnchor="middle" fill="white" opacity={0.9} fontFamily="system-ui" fontWeight="900" fontSize="18">
        100
      </text>
      {/* Decorative circle */}
      <circle cx={24} cy={24} r={18} stroke="white" strokeWidth={2} opacity={0.3} fill="none" />
      {/* Small sparkle top-right */}
      <path d="M38 10l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="white" opacity={0.5} />
    </svg>
  );
}

function XpHunter({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* 5-point star */}
      <path
        d="M24 6l5.5 11.2 12.4 1.8-9 8.7 2.1 12.3L24 34l-11 5.8 2.1-12.3-9-8.7 12.4-1.8z"
        fill="white"
        opacity={0.9}
      />
      {/* Inner star highlight */}
      <path
        d="M24 14l3 6.1 6.8 1-4.9 4.8 1.1 6.7L24 29l-6 3.2 1.1-6.7-4.9-4.8 6.8-1z"
        fill="white"
        opacity={0.2}
      />
    </svg>
  );
}

function XpLegend({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Central star */}
      <path
        d="M24 8l4.5 9.2 10.1 1.5-7.3 7.1 1.7 10.1L24 30.6l-9 5.3 1.7-10.1-7.3-7.1 10.1-1.5z"
        fill="white"
        opacity={0.9}
      />
      {/* Radiating rays */}
      <line x1={24} y1={3} x2={24} y2={6} stroke="white" strokeWidth={2} opacity={0.5} strokeLinecap="round" />
      <line x1={24} y1={42} x2={24} y2={45} stroke="white" strokeWidth={2} opacity={0.5} strokeLinecap="round" />
      <line x1={3} y1={24} x2={6} y2={24} stroke="white" strokeWidth={2} opacity={0.5} strokeLinecap="round" />
      <line x1={42} y1={24} x2={45} y2={24} stroke="white" strokeWidth={2} opacity={0.5} strokeLinecap="round" />
      {/* Diagonal rays */}
      <line x1={8} y1={8} x2={10} y2={10} stroke="white" strokeWidth={1.5} opacity={0.35} strokeLinecap="round" />
      <line x1={38} y1={38} x2={40} y2={40} stroke="white" strokeWidth={1.5} opacity={0.35} strokeLinecap="round" />
      <line x1={40} y1={8} x2={38} y2={10} stroke="white" strokeWidth={1.5} opacity={0.35} strokeLinecap="round" />
      <line x1={8} y1={40} x2={10} y2={38} stroke="white" strokeWidth={1.5} opacity={0.35} strokeLinecap="round" />
    </svg>
  );
}

function OnFire({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer flame */}
      <path
        d="M24 4c0 0-14 14-14 26 0 8 6 14 14 14s14-6 14-14C38 18 24 4 24 4z"
        fill="white"
        opacity={0.85}
      />
      {/* Inner flame */}
      <path
        d="M24 18c0 0-7 7-7 14 0 4.5 3 7.5 7 7.5s7-3 7-7.5c0-7-7-14-7-14z"
        fill="white"
        opacity={0.3}
      />
      {/* Core glow */}
      <ellipse cx={24} cy={36} rx={3} ry={4} fill="white" opacity={0.2} />
    </svg>
  );
}

function WeekWarrior({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Lightning bolt */}
      <path
        d="M28 4L14 26h10l-4 18L34 22H24l4-18z"
        fill="white"
        opacity={0.9}
      />
      {/* Electric glow */}
      <path
        d="M28 4L14 26h10l-4 18L34 22H24l4-18z"
        stroke="white"
        strokeWidth={1}
        opacity={0.4}
      />
      {/* Small spark */}
      <circle cx={36} cy={14} r={1.5} fill="white" opacity={0.4} />
      <circle cx={10} cy={32} r={1} fill="white" opacity={0.3} />
    </svg>
  );
}

function Unstoppable({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Diamond shape */}
      <path d="M24 4L8 18l16 26 16-26L24 4z" fill="white" opacity={0.85} />
      {/* Top facets */}
      <path d="M24 4L8 18h32L24 4z" fill="white" opacity={0.95} />
      {/* Left facet line */}
      <path d="M8 18l16 26" stroke="white" strokeWidth={0.75} opacity={0.4} />
      {/* Right facet line */}
      <path d="M40 18L24 44" stroke="white" strokeWidth={0.75} opacity={0.4} />
      {/* Center facet line */}
      <path d="M24 4v14" stroke="white" strokeWidth={0.75} opacity={0.3} />
      {/* Horizontal facet */}
      <path d="M8 18h32" stroke="white" strokeWidth={0.75} opacity={0.3} />
      {/* Internal facet lines */}
      <path d="M16 18L24 4l8 14" stroke="white" strokeWidth={0.75} opacity={0.25} />
      <path d="M16 18L24 44l8-26" stroke="white" strokeWidth={0.75} opacity={0.15} />
      {/* Sparkle */}
      <path d="M36 8l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="white" opacity={0.5} />
    </svg>
  );
}

function Perfectionist({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer ring */}
      <circle cx={24} cy={24} r={18} stroke="white" strokeWidth={2.5} opacity={0.8} fill="none" />
      {/* Middle ring */}
      <circle cx={24} cy={24} r={12} stroke="white" strokeWidth={2} opacity={0.6} fill="none" />
      {/* Inner ring */}
      <circle cx={24} cy={24} r={6} stroke="white" strokeWidth={1.5} opacity={0.4} fill="none" />
      {/* Bullseye center */}
      <circle cx={24} cy={24} r={2.5} fill="white" opacity={0.9} />
      {/* Arrow hitting center */}
      <line x1={36} y1={12} x2={25.5} y2={22.5} stroke="white" strokeWidth={1.5} opacity={0.7} strokeLinecap="round" />
      {/* Arrow tip */}
      <path d="M24 24l3-1.5" stroke="white" strokeWidth={1.5} opacity={0.7} strokeLinecap="round" />
      <path d="M24 24l1.5-3" stroke="white" strokeWidth={1.5} opacity={0.7} strokeLinecap="round" />
      {/* Arrow feather */}
      <path d="M36 12l2-1-1 2" stroke="white" strokeWidth={1} opacity={0.5} strokeLinecap="round" />
    </svg>
  );
}

function Flawless({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Central large sparkle */}
      <path d="M24 8l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" fill="white" opacity={0.9} />
      {/* Top-right sparkle */}
      <path d="M36 6l1 4 4 1-4 1-1 4-1-4-4-1 4-1z" fill="white" opacity={0.6} />
      {/* Bottom-left sparkle */}
      <path d="M12 30l1.5 5 5 1.5-5 1.5-1.5 5-1.5-5-5-1.5 5-1.5z" fill="white" opacity={0.5} />
      {/* Small sparkle top-left */}
      <path d="M10 12l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="white" opacity={0.4} />
      {/* Small sparkle bottom-right */}
      <path d="M36 32l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="white" opacity={0.45} />
      {/* Tiny dot accents */}
      <circle cx={30} cy={26} r={1} fill="white" opacity={0.3} />
      <circle cx={18} cy={16} r={0.8} fill="white" opacity={0.25} />
    </svg>
  );
}

function InformedBuyer({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Lightbulb shape */}
      <path
        d="M24 4C17 4 12 9.5 12 16c0 4.5 2.5 8 6 10.5V32h12v-5.5c3.5-2.5 6-6 6-10.5 0-6.5-5-12-12-12z"
        fill="white"
        opacity={0.85}
      />
      {/* Bulb base rings */}
      <rect x={18} y={32} width={12} height={2} rx={1} fill="white" opacity={0.6} />
      <rect x={19} y={35} width={10} height={2} rx={1} fill="white" opacity={0.5} />
      <rect x={20} y={38} width={8} height={2} rx={1} fill="white" opacity={0.4} />
      {/* Rounded bottom */}
      <path d="M20 40c0 2 2 4 4 4s4-2 4-4" fill="white" opacity={0.35} />
      {/* Brain-like pattern inside bulb */}
      <path d="M20 14c2-1 4 1 4 3s-2 3 0 5" stroke="white" strokeWidth={1.2} opacity={0.3} strokeLinecap="round" />
      <path d="M28 14c-2-1-4 1-4 3s2 3 0 5" stroke="white" strokeWidth={1.2} opacity={0.3} strokeLinecap="round" />
      {/* Glow rays */}
      <line x1={8} y1={16} x2={10} y2={16} stroke="white" strokeWidth={1.5} opacity={0.3} strokeLinecap="round" />
      <line x1={38} y1={16} x2={40} y2={16} stroke="white" strokeWidth={1.5} opacity={0.3} strokeLinecap="round" />
      <line x1={11} y1={8} x2={13} y2={10} stroke="white" strokeWidth={1.5} opacity={0.25} strokeLinecap="round" />
      <line x1={37} y1={8} x2={35} y2={10} stroke="white" strokeWidth={1.5} opacity={0.25} strokeLinecap="round" />
    </svg>
  );
}

function PropertyAnalyst({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Chart background */}
      <rect x={6} y={6} width={36} height={36} rx={4} fill="white" opacity={0.15} />
      {/* Y-axis */}
      <line x1={12} y1={10} x2={12} y2={38} stroke="white" strokeWidth={1.5} opacity={0.6} strokeLinecap="round" />
      {/* X-axis */}
      <line x1={12} y1={38} x2={40} y2={38} stroke="white" strokeWidth={1.5} opacity={0.6} strokeLinecap="round" />
      {/* Bar 1 */}
      <rect x={16} y={28} width={4} height={10} rx={1} fill="white" opacity={0.5} />
      {/* Bar 2 */}
      <rect x={22} y={22} width={4} height={16} rx={1} fill="white" opacity={0.65} />
      {/* Bar 3 */}
      <rect x={28} y={18} width={4} height={20} rx={1} fill="white" opacity={0.75} />
      {/* Bar 4 */}
      <rect x={34} y={12} width={4} height={26} rx={1} fill="white" opacity={0.9} />
      {/* Trend line */}
      <path d="M18 26l6-6 6-4 6-6" stroke="white" strokeWidth={1.5} opacity={0.8} strokeLinecap="round" strokeLinejoin="round" />
      {/* Trend arrow tip */}
      <path d="M36 10l-2 3" stroke="white" strokeWidth={1.5} opacity={0.6} strokeLinecap="round" />
      <path d="M36 10l-3 0.5" stroke="white" strokeWidth={1.5} opacity={0.6} strokeLinecap="round" />
    </svg>
  );
}

function PortfolioStrategist({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Crown base */}
      <path
        d="M8 34h32v4c0 1-1 2-2 2H10c-1 0-2-1-2-2v-4z"
        fill="white"
        opacity={0.8}
      />
      {/* Crown body */}
      <path
        d="M8 34l4-16 8 8 4-14 4 14 8-8 4 16H8z"
        fill="white"
        opacity={0.9}
      />
      {/* Crown jewels */}
      <circle cx={24} cy={30} r={2} fill="white" opacity={0.3} />
      <circle cx={16} cy={32} r={1.5} fill="white" opacity={0.25} />
      <circle cx={32} cy={32} r={1.5} fill="white" opacity={0.25} />
      {/* Crown tips */}
      <circle cx={12} cy={17} r={2} fill="white" opacity={0.6} />
      <circle cx={24} cy={11} r={2.5} fill="white" opacity={0.7} />
      <circle cx={36} cy={17} r={2} fill="white" opacity={0.6} />
    </svg>
  );
}

// ── Icon Map ──────────────────────────────────────────────

const BADGE_SVG_MAP: Record<string, React.ComponentType<IconProps>> = {
  "first-steps": FirstSteps,
  "quick-learner": QuickLearner,
  "module-master": ModuleMaster,
  "double-down": DoubleDown,
  "property-scholar": PropertyScholar,
  "century": Century,
  "xp-hunter": XpHunter,
  "xp-legend": XpLegend,
  "on-fire": OnFire,
  "week-warrior": WeekWarrior,
  "unstoppable": Unstoppable,
  "perfectionist": Perfectionist,
  "flawless": Flawless,
  "informed-buyer": InformedBuyer,
  "property-analyst": PropertyAnalyst,
  "portfolio-strategist": PortfolioStrategist,
};

export function BadgeSVG({ badgeId, className }: { badgeId: string; className?: string }) {
  const Icon = BADGE_SVG_MAP[badgeId];
  if (!Icon) return null;
  return <Icon className={className} />;
}

export default BADGE_SVG_MAP;
