/**
 * Verified social profiles.
 *
 * Only live URLs belong here — the UI renders exactly what this list contains,
 * so there are no disabled or "coming soon" icons. To add a network, append an
 * entry to SOCIALS with a real URL.
 */
export const GITHUB_URL = "https://github.com/httpad4";
export const LINKEDIN_URL =
  "https://www.linkedin.com/in/arjay-de-los-angeles-2ba1793b7";

export const SOCIALS = [
  { label: "GitHub", href: GITHUB_URL },
  { label: "LinkedIn", href: LINKEDIN_URL },
].filter((social) => Boolean(social.href));
