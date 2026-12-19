import { SiCisco } from "react-icons/si";
import IconMarquee from "../components/IconMarquee";
import MicrosoftLogo from "../components/MicrosoftLogo";
import { CERTIFICATIONS } from "../data/certifications";
import { HERO_CREDENTIALS, PROFILE } from "../data/profile";
import { SOCIALS } from "../data/socials";

/**
 * Home — photo-left hero, verified social links, credential proof cells, and
 * the tools marquee. All copy lives in src/data/profile.js and
 * src/data/socials.js.
 */
const SOCIAL_LINKS = SOCIALS.filter(({ href }) => Boolean(href));

/* Oracle has no icon in react-icons; this rounded-rectangle mark matches the
   elongated "O" of the wordmark in monochrome at 24px. */
function OracleLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="2"
        y="6"
        width="20"
        height="12"
        rx="6"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
}

const CREDENTIAL_LOGOS = {
  Oracle: OracleLogo,
  Cisco: SiCisco,
  Microsoft: MicrosoftLogo,
};

const CERTS_BY_ID = Object.fromEntries(
  CERTIFICATIONS.map((cert) => [cert.id, cert]),
);

/* A credential links out only when a real credential URL exists in the data. */
const PROOF_CREDENTIALS = HERO_CREDENTIALS.map((item) => {
  const url = CERTS_BY_ID[item.id]?.url ?? "";
  return {
    ...item,
    url,
    linked: Boolean(url),
  };
});

const BASE = import.meta.env.BASE_URL;

export default function Home() {
  const { nameLine1, nameLine2, fullName, intro } = PROFILE;

  return (
    <section id="hero" className="page home-page" aria-label="Introduction">
      <div className="hero">
        {/* Original portrait, rendered as-is with only the bottom fade mask.
            It is the LCP image, so it is eager and high priority (not lazy). */}
        <div className="hero-photo">
          <picture className="hero-photo-pic">
            <source type="image/avif" srcSet={`${BASE}profile.avif`} />
            <source type="image/webp" srcSet={`${BASE}profile.webp`} />
            <img
              className="hero-photo-img"
              src={`${BASE}profile.webp`}
              alt={fullName}
              width="640"
              height="574"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>

        <div className="hero-copy">
          <h1 className="hero-name">
            {nameLine1}{" "}
            <br className="hero-name-break" />
            {nameLine2}
          </h1>

          <div className="hero-intro">
            {intro.map((paragraph) => (
              <p className="hero-tagline" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="hero-socials" role="group" aria-label="Social links">
            {SOCIAL_LINKS.map(({ label, href }) => (
              <a
                key={label}
                className="hero-social"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-proof" aria-label="Credentials">
        <ul className="proof-credentials" aria-label="Credentials">
          {PROOF_CREDENTIALS.map(
            ({ id, issuer, detail, url, linked }) => {
              const Logo = CREDENTIAL_LOGOS[issuer];
              const content = (
                <>
                  <span
                    className="proof-logo"
                    data-brand={issuer.toLowerCase()}
                  >
                    {Logo ? <Logo aria-hidden="true" focusable="false" /> : null}
                  </span>
                  <span className="proof-text">
                    <span className="proof-issuer">{issuer}</span>
                    <span className="proof-detail">{detail}</span>
                  </span>
                </>
              );

              return (
                <li
                  key={id}
                  className={`proof-credential${
                    linked
                      ? " proof-credential--linked"
                      : " proof-credential--unlinked"
                  }`}
                >
                  {linked ? (
                    <a
                      className="proof-credential-link"
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${issuer} credential: ${detail}`}
                    >
                      {content}
                    </a>
                  ) : (
                    <span className="proof-credential-inner">{content}</span>
                  )}
                </li>
              );
            },
          )}
        </ul>
      </div>

      {/* Tool icons marquee below the credential row */}
      <IconMarquee />
    </section>
  );
}
