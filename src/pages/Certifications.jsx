import { SiCisco, SiFreecodecamp } from "react-icons/si";
import MicrosoftLogo from "../components/MicrosoftLogo";
import SectionHeading from "../components/SectionHeading";
import { CERTIFICATIONS } from "../data/certifications";
import { getSection } from "../data/sections";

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

/** Data files store a logo key; visual components stay in the page layer. */
const LOGOS = {
  oracle: OracleLogo,
  cisco: SiCisco,
  microsoft: MicrosoftLogo,
  freecodecamp: SiFreecodecamp,
};

const section = getSection("certifications");

/**
 * Certifications — standard static card grid.
 * Every credential shows CERTIFIED; a credential without a public URL renders
 * without a link and without any placeholder notice.
 */
export default function Certifications() {
  return (
    <section
      id="certifications"
      className="page page-section"
      aria-labelledby="certifications-heading"
    >
      <SectionHeading section={section} />

      <div className="cert-grid">
        {CERTIFICATIONS.map((cert) => {
          const Logo = LOGOS[cert.logo];
          const hasUrl = Boolean(cert.url);

          return (
            <article className="cert-card" key={cert.id}>
              <div className="cert-head">
                <span
                  className="cert-logo"
                  data-brand={cert.logo}
                  role="img"
                  aria-label={`${cert.issuer} logo`}
                >
                  <Logo aria-hidden="true" focusable="false" />
                </span>
                <span className="cert-badge cert-badge--earned">
                  CERTIFIED
                </span>
              </div>
              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-issuer">{cert.issuer}</p>
              {hasUrl ? (
                <div className="cert-footer">
                  <a
                    className="cert-link"
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View credential <span aria-hidden="true">↗</span>
                  </a>
                </div>
              ) : (
                <div className="cert-footer" aria-hidden="true" />
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
