import { FaMicrosoft } from "react-icons/fa";
import { SiCisco, SiFreecodecamp } from "react-icons/si";

/** Local inline SVG for Oracle (no icon exists in react-icons). */
function OracleLogo(props) {
  return (
    <svg
      viewBox="0 0 120 32"
      width="120"
      height="32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect
        x="1.5"
        y="1.5"
        width="117"
        height="29"
        rx="6"
        stroke="currentColor"
        strokeWidth="2"
      />
      <text
        x="60"
        y="21"
        textAnchor="middle"
        fontSize="13"
        fontWeight="700"
        fontFamily="Arial, Helvetica, sans-serif"
        letterSpacing="1"
        fill="currentColor"
      >
        ORACLE
      </text>
    </svg>
  );
}

const certifications = [
  {
    title: "Oracle Cloud Infrastructure Certified Foundations Associate",
    issuer: "Oracle",
    Logo: OracleLogo,
    url: "https://bit.ly/4gbvjVl",
  },
  {
    title: "Python Essentials",
    issuer: "Cisco Networking Academy",
    Logo: SiCisco,
    url: "https://www.credly.com/earner/earned/badge/18f4620f-a113-473a-8c26-44a51f03c9f3",
  },
  {
    title: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft (via TESDA)",
    Logo: FaMicrosoft,
    // TODO: Add credential URL
    url: "",
  },
  {
    title: "Back-End Development and APIs",
    issuer: "freeCodeCamp",
    Logo: SiFreecodecamp,
    // TODO: Add credential URL
    url: "",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="page page-section"
      aria-labelledby="certifications-heading"
    >
      <h2 id="certifications-heading" className="page-heading">
        Certifications
      </h2>
      <p className="page-subtitle">cat ~/certifications</p>

      <div className="cert-grid">
        {certifications.map((cert) => {
          const Logo = cert.Logo;
          return (
            <article className="cert-card" key={cert.title}>
              <span
                className="cert-logo"
                role="img"
                aria-label={`${cert.issuer} logo`}
              >
                <Logo aria-hidden="true" focusable="false" />
              </span>
              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-issuer">{cert.issuer}</p>
              {cert.url ? (
                <a
                  className="cert-link"
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View credential <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <span
                  className="cert-link cert-link--pending"
                  aria-disabled="true"
                >
                  View credential
                </span>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
