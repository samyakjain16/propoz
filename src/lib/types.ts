// ── Question Types ──────────────────────────────────────────

export type QuestionType =
  | "bucket-sort"
  | "drag-arrange"
  | "card-picker"
  | "balance-scale"
  | "slider-explorer"
  | "match-pairs"
  | "swipe-cards"
  | "build-stack"
  | "decision-tree"
  | "tap-map"
  | "money-flow"
  | "cost-xray"
  | "leverage-compare"
  | "equity-squeeze"
  | "story-map"
  | "redline-reveal"
  | "deal-scanner";

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  xp: number;
}

export interface BucketSortQuestion extends BaseQuestion {
  type: "bucket-sort";
  instruction: string;
  buckets: string[];
  items: { label: string; icon?: string; correctBucket: number }[];
  explanation: string;
}

export interface DragArrangeQuestion extends BaseQuestion {
  type: "drag-arrange";
  instruction: string;
  items: { label: string; icon?: string }[];
  correctOrder: number[];
  explanation: string;
}

export interface CardPickerQuestion extends BaseQuestion {
  type: "card-picker";
  scenario: string;
  cards: {
    title: string;
    image?: string;
    icon?: string;
    color?: string;
    stats: { label: string; value: string }[];
  }[];
  correctIndex: number;
  explanation: string;
}

export interface BalanceScaleQuestion extends BaseQuestion {
  type: "balance-scale";
  instruction: string;
  leftLabel: string;  // e.g. "Income"
  rightLabel: string; // e.g. "Expenses"
  items: { label: string; value: number; side: "left" | "right" }[];
  /** After placing all items, which side should be heavier? */
  correctHeavier: "left" | "right" | "balanced";
  followUpQuestion: string; // e.g. "Is this property positively or negatively geared?"
  followUpOptions: string[];
  correctFollowUp: number;
  explanation: string;
}

export interface SliderExplorerQuestion extends BaseQuestion {
  type: "slider-explorer";
  scenario: string;
  sliders: {
    label: string;
    min: number;
    max: number;
    step: number;
    defaultValue: number;
    unit: string; // "$", "%", "years"
    prefix?: string;
  }[];
  /** Formula label displayed, e.g. "Monthly Cashflow" */
  outputLabel: string;
  outputUnit: string;
  /** JS expression using slider values by index: s0, s1, s2... */
  formula: string;
  /** The question after they explore */
  question: string;
  options: string[];
  correctOption: number;
  explanation: string;
  /** Optional: capture a slider value into the buyer profile */
  profileCapture?: {
    field: "estimatedIncome" | "estimatedDeposit" | "estimatedDebts";
    sliderIndex: number;
  };
}

export interface MatchPairsQuestion extends BaseQuestion {
  type: "match-pairs";
  instruction: string;
  leftItems: { id: string; label: string }[];
  rightItems: { id: string; label: string }[];
  correctPairs: [string, string][]; // [leftId, rightId]
  explanation: string;
}

export interface SwipeCardsQuestion extends BaseQuestion {
  type: "swipe-cards";
  instruction: string;
  rightLabel: string; // e.g. "Yes" or "Deductible"
  leftLabel: string;  // e.g. "No" or "Not Deductible"
  cards: { label: string; description?: string; correct: "left" | "right" }[];
  explanation: string;
}

export interface BuildStackQuestion extends BaseQuestion {
  type: "build-stack";
  scenario: string;
  instruction: string;
  availableBlocks: { label: string; value: number; included: boolean }[];
  /** What the total should be if correct blocks are selected */
  correctTotal: number;
  tolerance: number;
  unit: string;
  explanation: string;
}

// ── Decision Tree (branching yes/no path) ─────────────────

export interface TreeLeaf {
  result: string;
  resultIcon: string; // emoji
}

export interface TreeBranch {
  question: string;
  yes: TreeNode;
  no: TreeNode;
}

export type TreeNode = TreeLeaf | TreeBranch;

export interface DecisionTreeQuestion extends BaseQuestion {
  type: "decision-tree";
  instruction: string;
  tree: TreeBranch;
  followUpQuestion: string;
  followUpOptions: string[];
  correctFollowUp: number;
  explanation: string;
}

// ── Tap Map (interactive Australia map) ───────────────────

export interface TapMapQuestion extends BaseQuestion {
  type: "tap-map";
  instruction: string;
  stateData: Record<string, {
    label: string;
    value?: number; // for heat-map intensity
  }>;
  correctStates: string[];
  multiSelect?: boolean;
  explanation: string;
}

// ── Money Flow (animated pipeline diagram) ────────────────

export interface MoneyFlowQuestion extends BaseQuestion {
  type: "money-flow";
  instruction: string;
  nodes: {
    id: string;
    label: string;
    icon: string; // emoji
    column: number; // 0=left, 1=middle, 2=right
    row: number;
  }[];
  correctFlow: [string, string][]; // ordered [fromId, toId] pairs
  explanation: string;
}

// ── Cost X-Ray (reveal hidden buying costs) ─────────────

export interface CostXrayQuestion extends BaseQuestion {
  type: "cost-xray";
  scenario: string;
  instruction: string;
  properties: {
    title: string;
    icon?: string;
    listingPrice: number;
    costLayers: {
      label: string;
      amount: number;
      color: string; // "rose" | "emerald" | "slate" | "amber" | "sky"
      highlight?: boolean;
      note?: string;
    }[];
    trueCost: number;
  }[];
  correctIndex: number;
  followUpQuestion: string;
  followUpOptions: string[];
  correctFollowUp: number;
  explanation: string;
}

// ── Leverage Compare (split-screen live calculator) ────────

export interface LeverageCompareQuestion extends BaseQuestion {
  type: "leverage-compare";
  scenario: string;
  unleveraged: {
    label: string;
    cashInvested: number;
    propertyValue: number;
  };
  leveraged: {
    label: string;
    cashInvested: number;
    propertyValue: number;
    leverageRatio: number;
  };
  slider: {
    label: string;
    min: number;
    max: number;
    step: number;
    defaultValue: number;
    unit: string;
  };
  question: string;
  options: string[];
  correctOption: number;
  explanation: string;
}

// ── Equity Squeeze (draggable tank visualizer) ──────────────

export interface EquitySqueezeQuestion extends BaseQuestion {
  type: "equity-squeeze";
  scenario: string;
  propertyValue: number;
  depositPercent: number;
  crashRange: { min: number; max: number };
  keyEvent?: {
    dropPercent: number;
    label: string;
  };
  question: string;
  options: string[];
  correctOption: number;
  explanation: string;
}

// ── Story Map (spatial journey map with branching) ──────────
export interface StoryMapQuestion extends BaseQuestion {
  type: "story-map";
  title: string;
  nodes: {
    id: string;
    label: string;
    sublabel?: string;
    icon?: string;       // Phosphor icon name — fallback when image absent
    image?: string;      // public/ path e.g. "/elements/commercial_building.png"
    variant?: "normal" | "hidden" | "warning";
    position: { x: number; y: number }; // % of container width/height (0-100)
    number?: number;     // step badge number
  }[];
  connections: {
    from: string;        // node id
    to: string;          // node id
    style?: "normal" | "hidden"; // hidden = dashed rose-500
  }[];
  // One narrative sentence per wave step (step 0 = initial, step 1 = first tap, etc.)
  stepNarratives?: string[];
  // Educational takeaway shown as a callout after all nodes are revealed
  conceptSummary?: string;
}

// ── Redline Reveal (document clause reveal + MCQ) ─────────
export interface RedlineRevealQuestion extends BaseQuestion {
  type: "redline-reveal";
  title: string;
  clauses: {
    id: string;
    leaseText: string;
    deedText: string;
    deedType: "override" | "unchanged";
  }[];
  incomeLine: {
    label: string;
    leaseValue: number;
    realValue: number;
    unit: string;
  };
  followUpQuestion: string;
  followUpOptions: string[];
  correctFollowUp: number;
  explanation: string;
}

// ── Deal Scanner (scan beam reveals hidden risk) ──────────
export interface DealScannerQuestion extends BaseQuestion {
  type: "deal-scanner";
  instruction: string;
  deals: {
    id: string;
    name: string;
    location: string;
    leaseHeadline: string;
    hiddenRisk?: string;   // undefined = clean deal
    isRisk: boolean;
  }[];
  passMark: number;
  explanation: string;
}

export type Question =
  | BucketSortQuestion
  | DragArrangeQuestion
  | CardPickerQuestion
  | BalanceScaleQuestion
  | SliderExplorerQuestion
  | MatchPairsQuestion
  | SwipeCardsQuestion
  | BuildStackQuestion
  | DecisionTreeQuestion
  | TapMapQuestion
  | MoneyFlowQuestion
  | CostXrayQuestion
  | LeverageCompareQuestion
  | EquitySqueezeQuestion
  | StoryMapQuestion
  | RedlineRevealQuestion
  | DealScannerQuestion;

// ── Module / Lesson Structure ───────────────────────────────

export interface Lesson {
  id: string;
  title: string;
  description: string;
  questions: Question[];
}

export interface Module {
  id: string;
  number: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  gradient: string;
  image: string;
  free: boolean;
  exclusive?: boolean; // only accessible after broker opt-in
  lessons: Lesson[];
}

// ── Buyer Profile (Intent Engine) ───────────────────────────

export type BuyingTimeline = "researching" | "6-12 months" | "ready-now";
export type InvestmentGoal = "first-home" | "investor" | "both";

export interface BuyerProfile {
  timeline?: BuyingTimeline;
  goal?: InvestmentGoal;
  estimatedIncome?: number;
  estimatedDeposit?: number;
  estimatedDebts?: number;
  graduationOfferShown?: boolean;
  graduationOfferDate?: string; // ISO date — suppress for 7 days on "Maybe Later"
  graduationOptedIn?: boolean;
}

// ── User Progress ───────────────────────────────────────────

export type AustralianState = "NSW" | "VIC" | "QLD" | "WA" | "SA" | "TAS" | "ACT" | "NT";

export interface LessonProgress {
  completed: boolean;
  score: number;
  bestScore: number;
  xpEarned: number;
}

export interface UserProgress {
  state: AustralianState;
  xp: number;
  level: number;
  streak: number;
  longestStreak: number;
  lastActiveDate: string;
  hearts: number;
  heartsLastRefill: string; // ISO date
  dailyChallengeDate: string; // last completed daily challenge date
  lessons: Record<string, LessonProgress>;
  badges: string[];
  buyerProfile: BuyerProfile;
  // User identity — collected in profile / graduation modal
  name?: string;
  email?: string;
  phone?: string;
  termsAccepted?: boolean;
}

// ── Badges ──────────────────────────────────────────────────

export interface BadgeDefinition {
  id: string;
  name: string;
  description: string;
  icon: string; // emoji or SVG id
  tier: "bronze" | "silver" | "gold" | "diamond";
  condition: (progress: UserProgress) => boolean;
}

export const MAX_HEARTS = 5;

export const LEVELS = [
  { name: "Beginner Investor", minXp: 0 },
  { name: "Informed Buyer", minXp: 500 },
  { name: "Property Analyst", minXp: 1500 },
  { name: "Portfolio Strategist", minXp: 3500 },
] as const;
