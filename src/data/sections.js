/**
 * Ordered sections rendered on the single page.
 *
 * `label` is the real heading text and `subtitle` is the quiet supporting line.
 */
export const SECTIONS = [
  {
    id: "about",
    label: "About",
    subtitle: "Background and interests",
  },
  {
    id: "experience",
    label: "Experience",
    subtitle: "Where I've worked",
  },
  {
    id: "skills",
    label: "Skills",
    subtitle: "Tools and technologies",
  },
  {
    id: "projects",
    label: "Projects",
    subtitle: "Selected work",
  },
  {
    id: "certifications",
    label: "Certifications",
    subtitle: "Credentials and progress",
  },
  {
    id: "contact",
    label: "Contact",
    subtitle: "Get in touch",
  },
];

export const getSection = (id) => SECTIONS.find((section) => section.id === id);

/**
 * Sidebar primary nav, in the order requested for the new layout.
 * Home is reached through the wordmark, so it is intentionally absent.
 */
export const SIDEBAR_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

/** Alias kept for the command palette; same items, same order. */
export const NAV_LINKS = SIDEBAR_LINKS;
