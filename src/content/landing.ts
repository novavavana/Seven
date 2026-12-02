export interface NavItem {
  label: string;
  href: string;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
  note: string;
}

export interface ProductFeature {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface SecurityItem {
  id: string;
  title: string;
  description: string;
  badge: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Product", href: "#product" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Security", href: "#security" },
  { label: "FAQs", href: "#faqs" },
];

export const HERO_CONTENT = {
  eyebrow: "Portfolio-Backed Revolving Credit · Pre-Launch",
  headlineStart: "Your wealth.",
  headlineAccent: "Your way.",
  supportingCopy:
    "Access credit against eligible investments without having to sell your holdings.",
  subCopy:
    "SEVEN is developing a portfolio-backed NGN revolving credit facility and card, subject to asset eligibility, credit approval and confirmed partner collateral arrangements.",
  primaryCta: "Get Started",
  secondaryCta: "See How It Works",
  pills: [
    "Virtual + physical card concept",
    "Portfolio-backed NGN facility",
    "Keep investments working",
  ],
} as const;

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: "1",
    title: "Connect",
    description:
      "Connect an eligible investment account through supported providers so holdings can be retrieved for review.",
    note: "Read-only connection — does not pledge or transfer assets",
  },
  {
    step: "2",
    title: "Assess",
    description:
      "Eligible assets are assessed against risk and liquidity criteria, and potential borrowing capacity is calculated.",
    note: "Indicative capacity is not a binding offer of credit",
  },
  {
    step: "3",
    title: "Access",
    description:
      "Apply for credit subject to underwriting approval and formal collateral arrangements through authorised partners.",
    note: "Facility & card activate once all conditions are satisfied",
  },
];

export const PRODUCT_FEATURES: ProductFeature[] = [
  {
    id: "portfolio-overview",
    eyebrow: "PORTFOLIO OVERVIEW",
    title: "See holdings and eligibility in one place",
    description:
      "Inspect connected investment positions, asset-class breakdown and which holdings qualify under applicable risk policies without leaving the platform.",
    highlights: [
      "Clear breakdown by asset class",
      "Distinguishes eligible vs. excluded holdings",
      "Read-only visibility prior to any pledge",
    ],
  },
  {
    id: "collateral-health",
    eyebrow: "COLLATERAL HEALTH",
    title: "Monitor coverage thresholds with amber early-warning visibility",
    description:
      "Track collateral health against defined buffer and threshold levels so valuation movements never catch you off guard.",
    highlights: [
      "Healthy, Buffer and Threshold indicators",
      "Restrained amber early-warning states",
      "Transparent threshold explanations",
    ],
  },
  {
    id: "credit-availability",
    eyebrow: "CREDIT AVAILABILITY",
    title: "Revolving NGN credit tied to approved capacity",
    description:
      "View available credit, utilised balances and repayment status in clear NGN figures once an approved facility is active.",
    highlights: [
      "Circular utilisation & limit overview",
      "Draw and repay within confirmed limits",
      "Subject to approval & collateral confirmation",
    ],
  },
  {
    id: "card-management",
    eyebrow: "CARD MANAGEMENT",
    title: "Virtual and physical SEVEN cards with instant controls",
    description:
      "Designed to pair your approved NGN revolving facility with virtual and physical card controls, including card freeze states and spending visibility.",
    highlights: [
      "Black virtual & gold physical card experience",
      "Instant freeze / unfreeze controls",
      "Subject to licensed card-issuing partner setup",
    ],
  },
  {
    id: "transaction-visibility",
    eyebrow: "TRANSACTION VISIBILITY",
    title: "Every draw, card spend and repayment itemised clearly",
    description:
      "Follow posted card transactions, facility repayments and statement updates in a clean, searchable ledger.",
    highlights: [
      "Categorised activity feed",
      "Clear status badges (Posted, Pending, Repayment)",
      "Monthly statement readiness",
    ],
  },
];

export const SECURITY_ITEMS: SecurityItem[] = [
  {
    id: "portfolio-visibility",
    title: "Portfolio visibility",
    badge: "Read-Only First",
    description:
      "Connecting an investment account is designed for read-only evaluation first. SEVEN does not take unilateral ownership of your brokerage holdings.",
  },
  {
    id: "collateral-monitoring",
    title: "Collateral monitoring",
    badge: "Continuous Oversight",
    description:
      "Once a facility is active, collateral valuations and exposure thresholds are tracked continuously so changes are surfaced promptly.",
  },
  {
    id: "transparent-calculations",
    title: "Transparent credit calculations",
    badge: "Clear Criteria",
    description:
      "Asset eligibility and risk adjustments are surfaced clearly so you understand how qualifying holdings translate into indicative or approved capacity.",
  },
  {
    id: "account-security",
    title: "Account security & partner controls",
    badge: "Authorised Workflows",
    description:
      "Waitlists collect contact details only—never passwords, BVN or KYC files. Any formal collateral lien or card issuance occurs only via authorised partner agreements.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-pbc",
    question: "What is portfolio-backed credit?",
    answer:
      "Portfolio-backed credit is a revolving credit facility supported by qualifying investment holdings rather than requiring you to sell those investments for cash. SEVEN is developing an NGN revolving facility and payment card built around this model, subject to eligibility review, approval and partner collateral arrangements.",
  },
  {
    id: "sell-investments",
    question: "Do I need to sell my investments?",
    answer:
      "The goal of SEVEN is to let eligible investors explore liquidity without immediately liquidating qualifying investments. However, any active facility secured by pledged collateral remains subject to ongoing collateral terms and partner agreements.",
  },
  {
    id: "borrowing-capacity",
    question: "How is borrowing capacity calculated?",
    answer:
      "Potential borrowing capacity is derived from the assessed value of qualifying assets after applying risk and liquidity haircuts defined in applicable credit policies. Not every asset qualifies, and indicative capacity is not a guarantee of an approved credit limit.",
  },
  {
    id: "value-changes",
    question: "What happens if portfolio values change?",
    answer:
      "Because investment prices fluctuate, collateral health is monitored continuously on active facilities. Significant market declines can reduce available credit or bring an account into an amber warning buffer or collateral threshold requiring attention under the facility terms.",
  },
  {
    id: "supported-platforms",
    question: "Which investment platforms are supported?",
    answer:
      "SEVEN is currently under development and engaging with investment platforms, brokerages, licensed lenders and card-issuing partners. Specific supported providers will be announced as partner integrations are formally confirmed and launched.",
  },
  {
    id: "auto-approved",
    question: "Is credit automatically approved?",
    answer:
      "No. Connecting an investment account only retrieves holdings for assessment—it does not automatically pledge collateral or approve credit. Facility availability always depends on asset eligibility, underwriting approval and completed collateral arrangements.",
  },
];

export const WAITLIST_INTEREST_OPTIONS = [
  "Portfolio-backed revolving credit (NGN)",
  "SEVEN payment card updates",
  "General product updates",
  "Institutional / advisory interest",
] as const;

export const PARTNERSHIP_CATEGORY_OPTIONS = [
  "Licensed lending institution",
  "Investment platform or brokerage",
  "Bank or card-issuing partner",
  "Financial infrastructure provider",
  "Fintech company / other",
] as const;

export const FINAL_CTA_CONTENT = {
  eyebrow: "Early Access",
  headline: "Your wealth, ready when you need liquidity.",
  supportingCopy:
    "Register your interest to receive product progress updates and early access invitations as SEVEN prepares for launch.",
} as const;
