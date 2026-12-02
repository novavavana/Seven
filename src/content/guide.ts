export interface GuideKeyFact {
  topic: string;
  explanation: string;
}

export interface GuideComparisonRow {
  dimension: string;
  left: string;
  right: string;
}

export interface GuideTopic {
  id: string;
  number: string;
  title: string;
  summary: string;
  detail: string;
  keyTakeaway: string;
}

export const GUIDE_KEY_FACTS: GuideKeyFact[] = [
  {
    topic: "Product concept",
    explanation:
      "Portfolio-backed NGN revolving credit facility and payment card (in development).",
  },
  {
    topic: "Starting point",
    explanation:
      "Read-only assessment of holdings retrieved from a connected investment portfolio.",
  },
  {
    topic: "Borrowing capacity",
    explanation:
      "Indicative capacity determined through asset eligibility screening and risk assessment—not a credit offer.",
  },
  {
    topic: "Collateral",
    explanation:
      "Requires formal security, lien or pledge arrangements executed through relevant authorised partners.",
  },
  {
    topic: "Availability",
    explanation:
      "Subject to partner agreements, credit approvals, regulatory alignment and operational readiness.",
  },
];

export const GUIDE_DISTINCTION_ROWS: GuideComparisonRow[] = [
  {
    dimension: "Action",
    left: "Connecting portfolio information",
    right: "Executing collateral arrangement",
  },
  {
    dimension: "Legal effect",
    left: "Grants read-only data visibility for assessment.",
    right:
      "Establishes enforceable security, lien or restriction per partner documentation.",
  },
  {
    dimension: "Credit status",
    left: "Produces indicative capacity only; no funds available.",
    right: "Required prerequisite before an approved facility can be activated.",
  },
];

export const GUIDE_TOPICS: GuideTopic[] = [
  {
    id: "what-it-means",
    number: "01",
    title: "What portfolio-backed credit means",
    summary: "Borrowing capacity referenced against qualifying holdings.",
    detail:
      "Portfolio-backed revolving credit allows eligible investors to apply for a credit line supported by qualifying investment assets rather than liquidating those positions immediately. Where approved, the borrower draws and repays funds within a defined revolving limit while relevant collateral arrangements remain in place.",
    keyTakeaway:
      "Liquidity is structured around qualifying holdings rather than forced asset sales.",
  },
  {
    id: "borrowing-capacity",
    number: "02",
    title: "How investment assets contribute to borrowing capacity",
    summary: "Valuation and asset-specific risk haircuts.",
    detail:
      "Not all assets contribute identically to borrowing capacity. Each qualifying asset class is evaluated for market liquidity, price stability and settlement reliability, producing a conservative, risk-adjusted capacity figure. Indicative borrowing capacity is an estimate—not an approved loan.",
    keyTakeaway:
      "Indicative borrowing capacity is distinct from formal credit approval.",
  },
  {
    id: "eligibility-matters",
    number: "03",
    title: "Why eligibility assessment matters",
    summary: "Protecting both borrower stability and credit integrity.",
    detail:
      "Illiquid, concentrated or highly volatile instruments may not be suitable as credit collateral. Screening assets upfront helps prevent unstable credit structures and ensures any potential facility aligns with partner risk policies.",
    keyTakeaway:
      "Connecting an account evaluates holdings; it does not mean every asset qualifies.",
  },
  {
    id: "connection-vs-pledge",
    number: "04",
    title: "Connecting portfolio information vs. pledging collateral",
    summary: "Two separate technical and legal steps.",
    detail:
      "Linking an investment account grants read-level visibility so holdings can be identified and valued. By itself, an account link does not create a lien, restrict trading or transfer control. A binding collateral pledge only arises later if the customer completes formal agreements through authorised partner infrastructure.",
    keyTakeaway:
      "Account connectivity is informational; collateral pledging is contractual.",
  },
  {
    id: "lender-and-custody",
    number: "05",
    title: "Why credit-provider and custody arrangements matter",
    summary: "Distinct institutional responsibilities.",
    detail:
      "Originating credit, issuing payment cards and holding or restricting investment securities involve distinct regulatory and operational duties. Depending on the final operating structure, these functions are performed by relevant licensed lenders, card issuers, brokers or custodians rather than SEVEN unilaterally.",
    keyTakeaway:
      "Credit availability and asset controls depend on authorised partner frameworks.",
  },
  {
    id: "ongoing-monitoring",
    number: "06",
    title: "Why collateral values require ongoing monitoring",
    summary: "Responding transparently to market fluctuations.",
    detail:
      "Because investment market values move over time, the value of pledged collateral relative to outstanding credit exposure must be tracked continuously. If portfolio values decline meaningfully, collateral thresholds and borrowing availability may be affected under the terms of the facility.",
    keyTakeaway:
      "Continuous monitoring supports early visibility before coverage thresholds are breached.",
  },
];
