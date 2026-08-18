import { Project } from '../types';

export const builds: Project[] = [
  {
    id: "claimtrace",
    number: "01",
    label: "PERSONAL PROJECT · HEALTHCARE",
    title: "ClaimTrace",
    description: "A claims-status tracker for small healthcare practices that ingests claim files and flags denials before they turn into a phone call — with an AI assistant that explains denial codes in plain English.",
    stack: ["React / TypeScript", ".NET 8", "SQL Server", "Azure Blob Storage", "Azure OpenAI"],
    metric: "AI-assisted",
    icon: "health",
    architecture: ["React dashboard", ".NET 8 minimal API", "Claim ingestion worker", "SQL Server", "Azure OpenAI"],
    outcomes: [
      "Automated ingestion and parsing of claim files.",
      "Azure OpenAI translates denial codes into plain-English next steps.",
      "Dashboard view replaces manual claim-status phone calls."
    ],
    status: "in-progress",
    progress: 40
  },
  {
    id: "healthsync",
    number: "02",
    label: "PERSONAL PROJECT · HEALTHCARE",
    title: "HealthSync Referral Hub",
    description: "A real-time referral-coordination tool so providers can see exactly where a patient referral is in the pipeline, instead of relying on fax machines and phone tag.",
    stack: ["React / TypeScript", ".NET 8", "PostgreSQL", "SignalR"],
    metric: "Real-time",
    icon: "realtime",
    architecture: ["React app", ".NET 8 API", "SignalR hub", "PostgreSQL"],
    outcomes: [
      "Live referral-status updates pushed the moment a provider acts.",
      "Shared view for both sending and receiving providers.",
      "Removed phone-based status checks from the referral workflow."
    ],
    status: "planned",
    progress: 0
  },
  {
    id: "routeoptix",
    number: "03",
    label: "PERSONAL PROJECT · LOGISTICS",
    title: "RouteOptix",
    description: "A route-planning dashboard for small courier and delivery businesses that optimizes stop order and tracks drivers live on a map.",
    stack: ["React / TypeScript", ".NET 8", "PostgreSQL", "Mapbox", "SignalR"],
    metric: "Optimized routing",
    icon: "logistics",
    architecture: ["React map UI", ".NET 8 API", "Routing engine", "PostgreSQL", "SignalR"],
    outcomes: [
      "Custom route-optimization algorithm over a distance matrix.",
      "Live driver-position tracking on an interactive map.",
      "Built for small operators priced out of enterprise TMS software."
    ],
    status: "planned",
    progress: 0
  },
  {
    id: "finledger-copilot",
    number: "04",
    label: "ADVANCED BUILD · FINTECH",
    title: "FinLedger Copilot",
    description: "A collaborative bookkeeping platform where multiple bookkeepers can reconcile the same ledger live, backed by an AI assistant that explains discrepancies against real transaction history.",
    stack: ["React / TypeScript", ".NET 8", "PostgreSQL", "Azure OpenAI (RAG)", "SignalR", "Docker", "Azure DevOps CI/CD"],
    metric: "AI + Real-time",
    icon: "ai",
    architecture: ["React collaborative editor", ".NET 8 API", "RAG pipeline", "SignalR presence layer", "PostgreSQL", "Docker / Azure DevOps"],
    outcomes: [
      "RAG-based assistant answers 'why is this off by $340' against real transaction history.",
      "Real-time multi-user editing with live cursors and presence, similar to Google Sheets.",
      "Architecture modeled on production fintech reconciliation patterns."
    ],
    status: "in-progress",
    progress: 20
  },
  {
    id: "careops-command-center",
    number: "05",
    label: "ADVANCED BUILD · HEALTHCARE",
    title: "CareOps Command Center",
    description: "A multi-tenant clinical operations dashboard with AI-generated visit summaries, patient risk indicators, and real-time care-team messaging, gated behind full role-based access control.",
    stack: ["React / TypeScript", ".NET 8", "ASP.NET Core Identity", "SQL Server", "Azure OpenAI", "SignalR", "Docker", "Azure DevOps CI/CD"],
    metric: "HIPAA-oriented",
    icon: "shield",
    architecture: ["React dashboard", ".NET 8 API", "RBAC via ASP.NET Identity", "Azure OpenAI summarization", "SignalR chat", "SQL Server", "Audit-log pipeline"],
    outcomes: [
      "AI-assisted visit summarization reviewed by a human before finalization.",
      "Real-time care-team messaging alongside patient records.",
      "Full audit-logging pipeline modeled on production HIPAA compliance patterns."
    ],
    status: "planned",
    progress: 0
  }
];
