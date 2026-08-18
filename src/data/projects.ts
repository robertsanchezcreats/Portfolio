import { Project } from '../types';

export const projects: Project[] = [
  {
    id: "health",
    number: "01",
    label: "HEALTHTECH / CLOUD",
    title: "Healthcare Intelligence Platform",
    description: "A secure enterprise platform concept grounded in the healthcare engineering experience: FHIR data ingestion, clinical workflows, analytics and compliant cloud services.",
    stack: ["C# / .NET 8", "ASP.NET Core", "HL7 FHIR R4", "Snowflake", "React", "Azure"],
    metric: "FHIR + Cloud",
    icon: "health",
    architecture: ["React / Blazor", "ASP.NET Core", "FHIR ingestion", "Snowflake", "Azure"],
    outcomes: ["Normalized records from multiple EHR systems.", "Supported eligibility, claims, clinical documentation and population-health workflows.", "Applied RBAC, encryption, audit logging and restricted PHI access."]
  },
  {
    id: "ai",
    number: "02",
    label: "AI / LLM ENGINEERING",
    title: "Clinical AI Workflow Layer",
    description: "An enterprise AI architecture showing how intelligent capabilities can be exposed through controlled .NET services for clinical summarization, coding assistance and workflow automation.",
    stack: ["Azure OpenAI", "Snowflake Cortex", ".NET", "REST APIs"],
    metric: "AI + Data",
    icon: "ai",
    architecture: ["Clinical UI", ".NET API", "AI services", "Data platform", "Audit controls"],
    outcomes: ["Clinical visit summarization workflows.", "Medical coding assistance.", "Extensible intelligent workflow automation boundary."]
  },
  {
    id: "finance",
    number: "03",
    label: "FINANCIAL SERVICES",
    title: "Distributed Financial Services",
    description: "A distributed services architecture for customer accounts, payments, documents and financial eligibility with asynchronous messaging and secure identity.",
    stack: ["C#", ".NET", "CQRS", "MediatR", "Azure Service Bus", "PostgreSQL"],
    metric: "Event-driven",
    icon: "finance",
    architecture: ["React / TypeScript", "REST APIs", "CQRS / MediatR", "Azure Service Bus", "PostgreSQL"],
    outcomes: ["Separated commands and queries for maintainable services.", "Used asynchronous messaging and retry policies.", "Implemented OAuth 2.0, OpenID Connect and claims-based authorization."]
  },
  {
    id: "medicaid",
    number: "04",
    label: "MEDICAID / ENTERPRISE",
    title: "Claims & Eligibility Platform",
    description: "Secure healthcare transaction services for claims processing, provider enrollment, benefit verification and member administration.",
    stack: ["C#", ".NET Core", "ASP.NET Core", "Entity Framework", "SQL Server", "Azure"],
    metric: "High-volume",
    icon: "shield",
    architecture: ["External systems", "Secure APIs", "Business services", "SQL Server", "Azure"],
    outcomes: ["Supported high-volume healthcare transactions.", "Integrated third-party eligibility and claims systems.", "Implemented validation, exception handling, audit logging and RBAC."]
  },
  {
    id: "logistics",
    number: "05",
    label: "LOGISTICS / OPERATIONS",
    title: "Logistics & Delivery Platform",
    description: "Operational software for dispatch, delivery scheduling, warehouse movement, shipment tracking and customer notifications.",
    stack: ["C#", "ASP.NET", "SQL Server", "REST APIs", "Geocoding"],
    metric: "Real-time ops",
    icon: "logistics",
    architecture: ["Customer / staff apps", "ASP.NET services", "Shipment events", "SQL Server", "External APIs"],
    outcomes: ["Processed shipment events across drivers, warehouses and carriers.", "Integrated mapping, geocoding and address validation.", "Produced operational reporting and automated delivery notifications."]
  }
];
