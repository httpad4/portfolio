import { useEffect, useRef, useState } from "react";
import SectionHeading from "../components/SectionHeading";
import {
  CONTACT_EMAIL,
  EMAIL_DISPLAY,
  RESUME_FILENAME,
  RESUME_URL,
} from "../data/contact";
import { getSection } from "../data/sections";

const section = getSection("contact");

/** Lucide-style copy icon: two overlapping, slightly offset rounded outlines. */
function CopyIcon() {
  return (
    <svg
      className="copy-icon"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

/** Lucide-style checkmark shown while the copied state is active. */
function CheckIcon() {
  return (
    <svg
      className="check-icon"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/**
 * Contact — direct email with copy feedback and the resume download.
 * No message form is rendered.
 */
export default function Contact() {
  const [copyStatus, setCopyStatus] = useState("idle"); // idle | copied | error
  const copyTimerRef = useRef(null);

  useEffect(() => () => clearTimeout(copyTimerRef.current), []);

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
    clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopyStatus("idle"), 2000);
  };

  const isCopied = copyStatus === "copied";
  const copyAnnouncement = isCopied
    ? `Copied! ${CONTACT_EMAIL}`
    : copyStatus === "error"
      ? "Copy failed — use the address shown above."
      : "";

  return (
    <section
      id="contact"
      className="page page-section"
      aria-labelledby="contact-heading"
    >
      <SectionHeading section={section} />

      <div className="section-block contact-direct">
        <h3 className="section-title">Email</h3>
        <div className="contact-direct-row">
          <code className="contact-email">{EMAIL_DISPLAY}</code>
          <button
            type="button"
            className={`copy-button${isCopied ? " is-copied" : ""}`}
            onClick={handleCopy}
            aria-label={
              isCopied ? "Email address copied" : "Copy email address to clipboard"
            }
            title={isCopied ? "Copied!" : "Copy email address"}
          >
            {isCopied ? <CheckIcon /> : <CopyIcon />}
            {isCopied ? "Copied!" : "Copy"}
          </button>
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          {copyAnnouncement}
        </p>

        <div className="resume-slot">
          <a
            className="resume-link"
            href={RESUME_URL}
            download={RESUME_FILENAME}
          >
            Download Resume <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
