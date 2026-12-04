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
  phone: "+216 54 323 673",
  linkedin: "https://www.linkedin.com/in/louay23-ben03-ali03",
  github: "https://github.com/LouayPSG",
  cv: {
    en: "/cv/louay-ben-ali-cv-en.pdf",
    fr: "/cv/louay-ben-ali-cv-fr.pdf",
  },
  /** Last content review. Bumped when the case studies or profile change. */
  updated: "2026-12-04",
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
  phone: string;
  linkedin: string;
  github: string;
  cv: { readonly en: string; readonly fr: string };
  updated: string;
  locale: string;
  nav: readonly NavItem[];
};
