import { publicProjects } from "@/content/projects";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

/**
 * Structured data for search engines. Only facts already published elsewhere on
 * the site are emitted: no invented job titles, dates, or metrics. Projects
 * appear as `CreativeWork` entries under the person, not as `SoftwareApplication`
 * ratings, because none of them carry a verified rating or install count.
 */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: siteUrl,
    email: `mailto:${site.email}`,
    jobTitle: site.role,
    description: site.promise,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tunis",
      addressCountry: "TN",
    },
    sameAs: [site.linkedin, site.github],
    knowsAbout: [
      "Business Intelligence",
      "Data Analytics",
      "Power BI",
      "SQL",
      "PostgreSQL",
      "Python",
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Faculté des Sciences Économiques et de Gestion de Nabeul (FSEGN)",
    },
  };
}

export function caseStudyJsonLd(slug: string) {
  const project = publicProjects.find((entry) => entry.slug === slug);

  if (!project) return null;

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    url: `${siteUrl}/work/${project.slug}`,
    author: {
      "@type": "Person",
      name: site.name,
      url: siteUrl,
    },
    about: project.tags,
    creativeWorkStatus: project.statusLabel,
  };
}

/** Serialises JSON-LD safely for inline injection. */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
