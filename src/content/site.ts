export type NavItem = {
  readonly label: string;
  readonly href: string;
  readonly section: string;
};

export const site = {
  name: "Louay Ben Ali",
  role: "Business Intelligence & Data Analytics",
  promise:
    "I turn business questions into data models, dashboards, and practical tools.",
  email: "calouay4@gmail.com",
  location: "Tunis, Tunisia",
  locale: "en",
  nav: [
    { label: "Work", href: "/#work", section: "work" },
    { label: "Approach", href: "/#approach", section: "approach" },
    { label: "About", href: "/#about", section: "about" },
    { label: "Contact", href: "/#contact", section: "contact" },
  ],
} as const satisfies {
  name: string;
  role: string;
  promise: string;
  email: string;
  location: string;
  locale: string;
  nav: readonly NavItem[];
};
