export type ProjectStatus =
  | "live"
  | "completed"
  | "in-progress"
  | "foundation"
  | "unverified";

export type ProjectVisual = "reservation" | "agent" | "atlas" | "none";

export type CaseSectionState = "documented" | "pending" | "unavailable";

export type CaseSection = {
  id: string;
  label: string;
  title: string;
  state: CaseSectionState;
  body?: readonly string[];
  note?: string;
};

export type CaseStudy = {
  lead: string;
  /** Optional share image for this case study, relative to the site root. */
  image?: string;
  sections: readonly CaseSection[];
};

export type ProjectRecord = {
  label: string;
  value: string;
};

export type Project = {
  slug: string;
  number: string;
  name: string;
  category: string;
  status: ProjectStatus;
  statusLabel: string;
  summary: string;
  disclosure: string;
  permissionConfirmed: boolean;
  publicSafe: boolean;
  visual: ProjectVisual;
  record: readonly ProjectRecord[];
  tags: readonly string[];
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "reservation-platform",
    number: "001",
    name: "Reservation Management Platform",
    category: "Academic platform",
    status: "completed",
    statusLabel: "Academic — completed",
    summary:
      "A full-stack reservation platform built as a final-year academic project: services, time slots, a waiting queue, and reviews, with no-show and waiting-time estimation in the repositories, plus a WhatsApp chatbot and Power BI dashboards.",
    disclosure:
      "Final-year academic project, completed. No public repository. The visual is an interpretation, not a screenshot. The WhatsApp chatbot and Power BI dashboards were delivered, but no screenshots of them are published.",
    permissionConfirmed: false,
    publicSafe: true,
    visual: "reservation",
    record: [
      { label: "Status", value: "Final-year academic project — completed" },
      { label: "Context", value: "Final-year project at B2M-IT" },
      { label: "Stack", value: "Angular 17 · Spring Boot 3.2.5 · Java 17 · PostgreSQL · JWT" },
      { label: "Core delivery", value: "Reservations · Services · Time slots · Waiting queue · Reviews" },
      { label: "Also delivered", value: "WhatsApp chatbot (Python) · Power BI dashboards" },
      { label: "Repository", value: "Not public" },
      { label: "Evidence", value: "Visual interpretation only — no screenshots published" },
    ],
    tags: ["Angular", "Spring Boot", "PostgreSQL", "JWT"],
    caseStudy: {
      lead:
        "A completed final-year academic platform for reservations and services. This case study records what was built, what my confirmed contribution covers, and where evidence is still missing.",
      sections: [
        {
          id: "overview",
          label: "01",
          title: "Overview",
          state: "documented",
          body: [
            "A web platform for managing reservations and the services behind them, built as an academic project. It is a full-stack application: an Angular interface, a Spring Boot API on Java 17, and a PostgreSQL database.",
            "The scope covered reservations, service management, time slots, a waiting queue, and reviews, with additional work on no-show and waiting-time estimation recorded in the repositories. A conversational WhatsApp chatbot and Power BI dashboards for different user roles were also delivered.",
          ],
        },
        {
          id: "context",
          label: "02",
          title: "Context",
          state: "documented",
          body: [
            "The project was completed as part of my studies in business intelligence, during a final-year project at B2M-IT. The setting was academic, but the subject was operational: a service business that takes bookings against fixed time slots and has to manage demand that does not always fit.",
          ],
        },
        {
          id: "problem",
          label: "03",
          title: "Problem",
          state: "documented",
          body: [
            "Booking operations break in familiar ways. Two customers can be assigned the same slot, availability is hard to read, and a full schedule leaves demand waiting with no clear order. No-shows leave gaps that were planned for.",
            "The platform was designed around those problems: a reservation and service model, explicit slot management, a waiting queue, and estimation work around no-shows and waiting times.",
          ],
        },
        {
          id: "approach",
          label: "04",
          title: "Approach",
          state: "documented",
          body: [
            "The application is split into a single-page Angular client and a Spring Boot REST API. The API owns the domain rules — services, slots, reservations, queue order, reviews — and persists them in PostgreSQL. Authentication uses JWT, so the client calls protected endpoints with a token rather than a server session.",
            "Decisions concentrated on the model: services define what can be booked, time slots define when, and reservations connect the two. Queue order and reviews were treated as part of the same domain rather than as add-ons.",
          ],
        },
        {
          id: "architecture",
          label: "05",
          title: "Architecture",
          state: "documented",
          body: [
            "Three layers: an Angular client, a Spring Boot 3.2.5 API running on Java 17, and a PostgreSQL database. The client talks to the API over HTTP; the API talks to the database and authenticates requests with JWT.",
            "The core entities are services, time slots, reservations, the waiting queue, and reviews. No architecture diagram is published yet; this description is textual and limited to what the codebase confirms. The WhatsApp chatbot and the Power BI dashboards were built alongside the codebase, so they are described only at the level that can be stated precisely.",
          ],
        },
        {
          id: "implementation",
          label: "06",
          title: "Implementation and contribution",
          state: "documented",
          body: [
            "The delivered modules are reservation management, service management, time-slot management, the waiting queue, and reviews. Beyond the platform itself, a conversational WhatsApp chatbot was implemented and Power BI dashboards were designed for different user roles. My confirmed contribution within the project is the no-show and waiting-time estimation work recorded in the repositories.",
            "No screenshots of the chatbot or the dashboards are available for publication, so both are described only at the level of what they did. The rest of the platform is described at project level; this page does not claim sole authorship of every module. No adoption figures, performance results, or business metrics are published, because none were verified.",
          ],
        },
        {
          id: "challenges",
          label: "07",
          title: "Challenges",
          state: "documented",
          body: [
            "The hard part was not the CRUD around reservations; it was time. Slots can overlap, demand can exceed capacity, and a queue only makes sense if its ordering is explicit. Estimating no-shows and waiting times adds a second layer: the system has to reason about bookings that have not happened yet.",
            "Keeping those rules on the server, behind the API, kept the client simple and the behaviour consistent.",
          ],
        },
        {
          id: "status",
          label: "08",
          title: "Current status",
          state: "documented",
          body: [
            "Final-year academic project: completed, hosted at B2M-IT.",
            "No public repository, no screenshots, and no demo are published. The WhatsApp chatbot and Power BI dashboards were delivered, but no screenshots of them are available for publication, so their evidence remains missing here.",
            "The visual on this page is an illustrative interpretation of a booking calendar, not a screenshot of the product.",
          ],
        },
        {
          id: "lessons",
          label: "09",
          title: "Lessons learned",
          state: "documented",
          body: [
            "Model time and state before building screens. Most of the difficulty lived in the reservation rules, and those rules are easier to get right when they are written down and tested on the server.",
            "Planned features need a status, and so does delivered work with no surviving evidence. Keeping both visible made the project easier to describe honestly — which is the same rule this case study follows.",
          ],
        },
      ],
    },
  },
  {
    slug: "ai-data-agent",
    number: "002",
    name: "AI Data Analysis Agent",
    category: "Academic AI project",
    status: "in-progress",
    statusLabel: "Academic — in progress",
    summary:
      "An academic project, built with a teammate, exploring an agent that turns data questions into queries and charts. Still in development and intentionally private.",
    disclosure:
      "Academic project in development, shared with a teammate. Repository private: no code, data, demo, or results are published.",
    permissionConfirmed: false,
    publicSafe: true,
    visual: "agent",
    record: [
      { label: "Status", value: "Academic project — in progress" },
      { label: "Team", value: "Shared with a teammate" },
      { label: "Stack", value: "Python 3.11 · DuckDB · Pandas · SQLGlot" },
      { label: "Models", value: "Ollama · Groq" },
      { label: "Repository", value: "Private — not linked" },
      { label: "Evidence", value: "None published" },
    ],
    tags: ["Python", "DuckDB", "FastMCP", "Private"],
    caseStudy: {
      lead:
        "Work in progress, developed with a teammate. This page explains the direction and the verified stack without exposing code or data, and without presenting unfinished capabilities as finished.",
      sections: [
        {
          id: "overview",
          label: "01",
          title: "Overview",
          state: "documented",
          body: [
            "An academic project exploring an AI agent that supports data analysis: taking a question about a dataset, working out how to answer it in SQL, running the query, and returning a result that can be inspected rather than trusted blindly.",
            "The project is under active development and is developed with a teammate. It is intentionally private, so this page describes the design and the stack, not a product.",
          ],
        },
        {
          id: "context",
          label: "02",
          title: "Context",
          state: "documented",
          body: [
            "The project sits between business intelligence and AI-assisted analysis. Analysts already know how to move from a question to a query; the project explores whether an agent can compress that loop without hiding the steps.",
          ],
        },
        {
          id: "problem",
          label: "03",
          title: "Problem",
          state: "documented",
          body: [
            "Natural-language interfaces to data commonly fail in two ways: they return a confident answer with no way to check it, or they produce SQL that is wrong but plausible.",
            "The project explores that second failure mode specifically: an agent that answers data questions while keeping the query visible and staying within the actual schema. This is the intended problem, not a solved one.",
          ],
        },
        {
          id: "approach",
          label: "04",
          title: "Approach",
          state: "documented",
          body: [
            "The design is a tool-using agent rather than a single prompt. Python 3.11 provides the runtime; DuckDB and Pandas handle the data; SQLGlot is used for SQL parsing; Plotly for charts; Streamlit for the interface; and FastMCP for tool exposure.",
            "Model access can be local through Ollama or hosted through Groq, so the same agent loop can run against different model back-ends.",
          ],
        },
        {
          id: "architecture",
          label: "05",
          title: "Architecture",
          state: "documented",
          body: [
            "The intended flow is: a Streamlit interface, an agent loop, MCP tools exposed with FastMCP, DuckDB and Pandas for execution, and Plotly for visualisation. Model calls go to Ollama locally or to Groq, depending on configuration.",
            "The architecture is still moving, so no diagram is published. The stack is verified; the flow above is the intended design.",
          ],
        },
        {
          id: "implementation",
          label: "06",
          title: "Implementation and contribution",
          state: "documented",
          body: [
            "The verified foundation is the stack: Python 3.11, DuckDB, Pandas, SQLGlot, Plotly, Streamlit, Ollama/Groq, and FastMCP. The end-to-end behaviour of the agent is still under development and is not claimed as working here.",
            "The project is shared with a teammate. It is described at team level; this page does not attribute the build to one person.",
          ],
        },
        {
          id: "challenges",
          label: "07",
          title: "Challenges",
          state: "documented",
          body: [
            "Agent work with data has a trust problem before it has a feature problem. The model has to be constrained to the schema, the generated SQL has to be parseable and safe to run, and the result has to be shown with enough context to be checked.",
            "Supporting both a local model through Ollama and a hosted one through Groq adds a second variable: the same prompt and tools have to behave consistently across back-ends.",
          ],
        },
        {
          id: "status",
          label: "08",
          title: "Current status",
          state: "documented",
          body: [
            "Academic project: in progress.",
            "The repository is private. No code, data, demo, or screenshots are published, and no results are claimed. The contribution is shared.",
            "What is verified is the stack and the direction; what is not verified is a finished agent.",
          ],
        },
        {
          id: "lessons",
          label: "09",
          title: "Lessons learned",
          state: "documented",
          body: [
            "Scope an agent around tools, not around prompts. The useful decisions so far concern what the agent is allowed to do and how its output is checked, not how clever the prompt is.",
            "It is also easier to describe an unfinished project honestly when implemented and intended are kept as separate words.",
          ],
        },
      ],
    },
  },
  {
    slug: "atlas-retail",
    number: "003",
    name: "Atlas Retail",
    category: "Retail data foundation",
    status: "foundation",
    statusLabel: "Foundation — in progress",
    summary:
      "A group academic project building the foundation of retail analytics: a synthetic dataset with 14 sources, intentional anomalies, and tests, before any dashboard layer.",
    disclosure:
      "Group academic project at foundation stage. No Databricks, Delta, dbt, Power BI dashboards, or ML delivered; no dataset or repository published.",
    permissionConfirmed: false,
    publicSafe: true,
    visual: "atlas",
    record: [
      { label: "Status", value: "Foundation — in progress" },
      { label: "Format", value: "Group academic project" },
      { label: "Data", value: "14 synthetic sources · clean + perturbed" },
      { label: "Anomalies", value: "20 injected scenarios" },
      { label: "Tests", value: "Over the generated data" },
      { label: "Not delivered", value: "Databricks · Delta · dbt · Power BI · ML" },
    ],
    tags: ["Synthetic data", "Data quality", "Group project"],
    caseStudy: {
      lead:
        "A foundation, not a finished product. This page separates what exists today — a synthetic retail dataset and its tests — from the analytics layers that are still planned.",
      sections: [
        {
          id: "overview",
          label: "01",
          title: "Overview",
          state: "documented",
          body: [
            "A group academic project building the foundation of retail analytics. Before dashboards or models, the project generates its own retail dataset: 14 data sources, a clean version, a perturbed version, and 20 injected anomalies, with tests that check the generated data.",
            "It is at foundation stage. No warehouse, dashboard, or machine-learning layer is delivered.",
          ],
        },
        {
          id: "context",
          label: "02",
          title: "Context",
          state: "documented",
          body: [
            "Retail analytics depends on consistent data across many sources, and real retail data is private and messy, which makes it a poor starting point for building and testing a pipeline.",
            "The project starts where that problem starts: with data the team controls and can reproduce.",
          ],
        },
        {
          id: "problem",
          label: "03",
          title: "Problem",
          state: "documented",
          body: [
            "If the dataset is not understood, every later result is suspect. Data-quality defects have to be visible and intentional in a test bed, not discovered by accident.",
            "The project addresses this by generating data with known defects and writing tests that confirm the generator behaves as intended.",
          ],
        },
        {
          id: "approach",
          label: "04",
          title: "Approach",
          state: "documented",
          body: [
            "A synthetic data generator produces 14 data sources. The data exists in a clean version and a perturbed version, so a later pipeline can be tested against both. Twenty anomaly scenarios are injected deliberately.",
            "Tests cover the generated data itself: the point is to trust the test bed before using it to test anything else.",
          ],
        },
        {
          id: "architecture",
          label: "05",
          title: "Architecture",
          state: "documented",
          body: [
            "At this stage the architecture is the dataset and its tests, not a warehouse. There is no Databricks workspace, no Delta tables, no dbt project, no Power BI dashboard, and no machine-learning model in the delivered work.",
            "The planned layers above the foundation are listed in the status section and marked as planned.",
          ],
        },
        {
          id: "implementation",
          label: "06",
          title: "Implementation and contribution",
          state: "documented",
          body: [
            "What exists is the generator, the 14 sources, the clean and perturbed outputs, the 20 anomalies, and the tests over the generated data.",
            "This is group academic work. The page describes the project as a whole and does not present the foundation as one person's individual build.",
          ],
        },
        {
          id: "challenges",
          label: "07",
          title: "Challenges",
          state: "documented",
          body: [
            "Designing anomalies is a balancing act: they have to be realistic enough to matter and structured enough to detect. Keeping a clean and a perturbed version comparable is part of the same problem.",
            "Testing generated data is less familiar than testing code. The tests have to assert properties of the output, rather than compare against a fixed return value.",
          ],
        },
        {
          id: "status",
          label: "08",
          title: "Current status",
          state: "documented",
          body: [
            "Foundation stage: in progress.",
            "Delivered: the synthetic data generator, 14 data sources, clean and perturbed data, 20 anomaly scenarios, and tests over the generated data. Not delivered: Databricks, Delta, dbt, Power BI dashboards, and machine learning.",
            "Planned next steps, clearly planned: a modelling layer and warehouse, then dashboards and machine learning. No dataset or repository is published.",
          ],
        },
        {
          id: "lessons",
          label: "09",
          title: "Lessons learned",
          state: "documented",
          body: [
            "The foundation decides the ceiling. A dataset with known defects and tests is slower to build than a quick export, but it makes every later claim checkable.",
            "Writing tests for data changes how the data is designed: once anomalies are expected, they stop being surprises.",
          ],
        },
      ],
    },
  },
  {
    slug: "nmc",
    number: "004",
    name: "NMC",
    category: "Live project",
    status: "live",
    statusLabel: "Live",
    summary: "A shipped project, currently live.",
    disclosure:
      "Publication permission is still pending. Brand material, visuals, and case study remain unpublished.",
    permissionConfirmed: false,
    publicSafe: false,
    visual: "none",
    record: [],
    tags: [],
  },
  {
    slug: "retail-bi",
    number: "005",
    name: "Retail BI",
    category: "Retail analytics",
    status: "unverified",
    statusLabel: "Unverified",
    summary: "A retail analytics project awaiting verification.",
    disclosure:
      "No dashboard, metric, or result will be published until supporting evidence is available.",
    permissionConfirmed: false,
    publicSafe: false,
    visual: "none",
    record: [],
    tags: [],
  },
];

export const publicProjects = projects.filter((project) => project.publicSafe);

export function getPublicProject(slug: string): Project | undefined {
  return publicProjects.find((project) => project.slug === slug);
}

export function statusTone(
  status: ProjectStatus,
): "live" | "progress" | "neutral" {
  if (status === "live") return "live";
  if (status === "in-progress" || status === "foundation") return "progress";
  return "neutral";
}
