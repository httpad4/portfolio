/**
 * Hero identity and the two-paragraph intro.
 *
 * HERO_CREDENTIALS maps to entries in src/data/certifications.js by `id`;
 * a cell links out only when a real credential URL exists, while the status
 * stays CERTIFIED either way.
 */
export const PROFILE = {
  nameLine1: "ARJAY S.",
  nameLine2: "DE LOS ANGELES",
  fullName: "Arjay S. De Los Angeles",
  brandName: "Arjay Angeles",
  role: "Software Developer · Cloud & Network Engineer",
  intro: [
    "I build full-stack web applications, deploy Linux servers on AWS, and design networks in GNS3 and Cisco Packet Tracer.",
    "As a Computer Engineering student, I'm sharpening my cloud architecture and agentic AI engineering skills through hands-on projects.",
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
