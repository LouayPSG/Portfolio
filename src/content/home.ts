export type ApproachStage = {
  id: string;
  number: string;
  title: string;
  body: string;
};

export type ExpertiseGroup = {
  id: string;
  label: string;
  note: string;
  tools: readonly string[];
};

export type JourneyEntry = {
  period: string;
  title: string;
  organisation: string;
  note?: string;
  highlight?: boolean;
  badge?: string;
};

export type JourneyTrack = {
  id: string;
  label: string;
  entries: readonly JourneyEntry[];
};

export const approach: readonly ApproachStage[] = [
  {
    id: "understand",
    number: "01",
    title: "Understand",
    body: "Clarify the decision before touching the data. If the question stays vague, the dashboard will be too.",
  },
  {
    id: "structure",
    number: "02",
    title: "Structure",
    body: "Model the data and agree on definitions, so every number means the same thing in every view.",
  },
  {
    id: "analyze",
    number: "03",
    title: "Analyze",
    body: "Look for the patterns that change a decision — not every pattern that happens to look interesting.",
  },
  {
    id: "communicate",
    number: "04",
    title: "Communicate",
    body: "Ship the model, dashboard, or tool in a form someone can use without a manual.",
  },
];

export const expertise: readonly ExpertiseGroup[] = [
  {
    id: "bi",
    label: "Business Intelligence",
    note: "Turning a reporting need into something a team can read.",
    tools: ["Power BI", "Microsoft Excel", "Report structure", "Dashboard design"],
  },
  {
    id: "data",
    label: "Data & Querying",
    note: "Shaping and querying the data before it becomes a visual.",
    tools: ["SQL", "PostgreSQL", "MySQL", "Relational modelling", "Data preparation"],
  },
  {
    id: "analysis",
    label: "Programming & Analysis",
    note: "The code and analysis that sit around the dashboard.",
    tools: ["Python", "Pandas", "DuckDB", "Streamlit"],
  },
  {
    id: "tools",
    label: "Development & Tools",
    note: "Building and versioning the application around the data.",
    tools: ["Git / GitHub", "Java", "Spring Boot", "Angular 17", "PHP"],
  },
];

export const journey: readonly JourneyTrack[] = [
  {
    id: "education",
    label: "Education",
    entries: [
      {
        period: "2023",
        title: "Baccalaureate in Computer Science",
        organisation: "Computer science track",
        note: "The verified starting point of the academic path.",
      },
      {
        period: "2023 — 2026",
        title: "Licence in Business Intelligence",
        organisation: "FSEGN",
        note: "Completed.",
      },
      {
        period: "2026 — present",
        title: "Professional Master in ISIC",
        organisation: "FSEGN",
        note: "First year of the professional master.",
      },
    ],
  },
  {
    id: "experience",
    label: "Experience",
    entries: [
      {
        period: "2026 — present",
        title: "Mission Officer — Information Systems",
        organisation: "Junior Entreprise Tunisie (JET)",
        note: "Information systems management within the national junior enterprise network.",
      },
      {
        period: "2026",
        title: "BI & full-stack development",
        organisation: "B2M-IT",
        note: "Reservation management application, PostgreSQL database design, and a Python WhatsApp chatbot.",
        highlight: true,
        badge: "Final-year project",
      },
      {
        period: "2025 — 2026",
        title: "Marketing & Events Manager",
        organisation: "NMC Junior Entreprise",
        note: "Communication and content strategy, social media, and brand image.",
      },
      {
        period: "June 2025",
        title: "Data reporting intern",
        organisation: "SECADENORD",
        note: "One month. Analysis of water-distribution datasets, Power BI dashboards for operational indicators, and Excel report automation. Also covered STEG electricity bills.",
        highlight: true,
        badge: "Verified internship",
      },
      {
        period: "2023 — 2025",
        title: "Project Consultant",
        organisation: "NMC Junior Entreprise",
        note: "Consulting projects for the junior enterprise.",
      },
      {
        period: "2021 — 2023",
        title: "Children's activity supervisor",
        organisation: "The Tunisian National Children's Organization",
        note: "Supervised children during activities and helped keep a safe environment.",
      },
    ],
  },
];

export const about = {
  intro:
    "My work sits on the path from raw data to a decision: cleaning and modelling it, querying it, and presenting it in a form someone can actually use.",
  paragraphs: [
    "My background is in business intelligence. I completed a Licence in Business Intelligence at FSEGN in 2026 and I am now in the first year of the Professional Master in ISIC, also at FSEGN. The tools I use most are Power BI, SQL, Excel, Python, and Git/GitHub.",
    "I am most interested in the part before the chart: how raw data is captured, cleaned, modelled, and queried, and how that groundwork decides whether a dashboard can be trusted. I also explore AI-assisted analysis, where an agent helps move from a question to a query, as long as the result stays inspectable. Arabic is my native language; I speak fluent French, English at a professional working level, and basic Spanish.",
    "In June 2025 I spent one month at SECADENORD, analysing water-distribution datasets and producing Power BI dashboards for operational indicators. In 2026 I completed my final-year project at B2M-IT, building a reservation platform and a WhatsApp chatbot. I currently serve as Mission Officer for information systems at Junior Entreprise Tunisie while continuing the master.",
    "I would rather present a small, verified body of work than a large, decorated one. This site follows that rule: statuses are real, planned features are labelled, and nothing is shown as delivered before it exists.",
  ],
  facts: [
    { label: "Education", value: "FSEGN — Licence BI, Master ISIC" },
    { label: "Focus", value: "Business intelligence & analytics" },
    { label: "Tools", value: "Power BI · SQL · Excel · Python" },
    { label: "Languages", value: "Arabic · French · English · Spanish" },
  ],
} as const;
