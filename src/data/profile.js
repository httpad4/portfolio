/**
 * Hero identity and the two-paragraph intro.
 *
 * HERO_CREDENTIALS maps to entries in src/data/certifications.js by `id`;
 * a cell links out only when a real credential URL exists, while the status
 * stays CERTIFIED either way.
 */
export const PROFILE = {
  displayName: "ARJAY S. DE LOS ANGELES",
  fullName: "Arjay S. De Los Angeles",
  brandName: "Arjay Angeles",
  role: "Software Developer · Cloud & Network Engineer",
  intro: [
    "Computer Engineering student focused on software, cloud (AWS), Linux, packet-level networking, and agentic engineering — building AI-assisted code that connects systems and infrastructure.",
  ],
};

/** Three credential cells shown above the tools marquee in the hero. */
export const HERO_CREDENTIALS = [
  {
    id: "oracle-oci-foundations",
    issuer: "Oracle",
    detail: "OCI Foundations Associate",
  },
  {
    id: "cisco-python-essentials",
    issuer: "Cisco",
    detail: "Python Essentials",
  },
  {
    id: "microsoft-azure-fundamentals",
    issuer: "Microsoft",
    detail: "Azure Fundamentals",
  },
];
