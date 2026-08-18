import { ExperienceItem } from '../types';

export const experience: ExperienceItem[] = [
  {
    period: "2024 — PRESENT",
    role: "Senior Software Engineer",
    company: "HealthTech Solutions Group",
    location: "Tampa, Florida",
    bullets: [
      "Architected HIPAA-compliant backend services with C#, .NET 8 and ASP.NET Core.",
      "Implemented HL7 FHIR R4 ingestion pipelines into Snowflake.",
      "Integrated Azure OpenAI and Snowflake Cortex into .NET workflows.",
      "Built healthcare dashboards with Blazor WebAssembly and React / TypeScript.",
      "Developed worker services for machine-learning model inference."
    ]
  },
  {
    period: "2021 — 2023",
    role: "Senior Software Engineer",
    company: "Jacksonville Financial Services",
    location: "Jacksonville, Florida",
    bullets: [
      "Architected distributed .NET microservices for accounts, payments and documents.",
      "Built REST APIs with C#, ASP.NET Core, Entity Framework Core and PostgreSQL.",
      "Designed event-driven communication with Azure Service Bus.",
      "Built React / TypeScript interfaces for customer service teams.",
      "Containerized applications with Docker and deployed through Azure DevOps."
    ]
  },
  {
    period: "2018 — 2021",
    role: "Software Engineer",
    company: "Suncoast Medicaid Systems",
    location: "Tallahassee, Florida",
    bullets: [
      "Developed services for Medicaid claims, provider enrollment and benefit verification.",
      "Built secure REST APIs using C#, .NET Core and ASP.NET Core.",
      "Designed relational schemas and optimized SQL Server queries.",
      "Integrated third-party eligibility and claims systems.",
      "Supported automated build, testing and release processes in Azure."
    ]
  },
  {
    period: "2014 — 2018",
    role: "Full Stack Developer",
    company: "Florida Commerce Technologies",
    location: "Orlando, Florida",
    bullets: [
      "Built full-stack applications with C#, .NET MVC, Angular, JavaScript and SQL Server.",
      "Integrated payment gateways and financial services.",
      "Built recurring billing, renewals, orders and account-management features.",
      "Implemented tokenized and encrypted PCI-DSS-aligned API endpoints.",
      "Improved performance through query optimization, caching and refactoring."
    ]
  },
  {
    period: "2011 — 2014",
    role: "Backend Developer",
    company: "Florida Logistics and Delivery Systems",
    location: "Miami, Florida",
    bullets: [
      "Developed logistics systems for dispatch, delivery scheduling and shipment tracking.",
      "Built C# / ASP.NET services for shipment-event processing.",
      "Designed SQL Server models for orders, routes, drivers and invoices.",
      "Integrated mapping, geocoding and shipping-rate services.",
      "Diagnosed production defects and optimized database queries."
    ]
  }
];
