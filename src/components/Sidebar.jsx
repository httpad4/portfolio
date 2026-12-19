import { useEffect, useRef, useState } from "react";
import {
  FiAward,
  FiBriefcase,
  FiCode,
  FiFileText,
  FiFolder,
  FiMail,
  FiSend,
} from "react-icons/fi";
import { EMAIL_DISPLAY, RESUME_FILENAME, RESUME_URL } from "../data/contact";
import { PROFILE } from "../data/profile";
import { SIDEBAR_LINKS } from "../data/sections";
import ThemeToggle from "./ThemeToggle";

const NAV_ICONS = {
  "#projects": FiFolder,
  "#experience": FiBriefcase,
  "#skills": FiCode,
  "#certifications": FiAward,
  "#contact": FiSend,
};

function NavIcon({ href }) {
  const Icon = NAV_ICONS[href];
  return Icon ? <Icon aria-hidden="true" /> : null;
}

function Wordmark({ onClick, tabIndex }) {
  return (
    <a
      href="#hero"
      className="wordmark"
      onClick={onClick}
      tabIndex={tabIndex}
      aria-label={`${PROFILE.fullName} — back to top`}
    >
      {PROFILE.brandName}
    </a>
  );
}

function ShortcutButton({ onOpenPalette, tabIndex }) {
  return (
    <button
      type="button"
      className="side-search"
      onClick={onOpenPalette}
      tabIndex={tabIndex}
      aria-label="Quick search (Control+K or Command+K)"
      aria-keyshortcuts="Control+K Meta+K"
    >
      <span>Quick search</span>
      <kbd>⌘K</kbd>
      <kbd>Ctrl K</kbd>
    </button>
  );
}

/**
 * Sidebar — sticky desktop rail and slim sticky top bar on smaller screens.
 *
 * The mobile drawer keeps the existing drawer contract: scroll lock, Escape
 * to close, `aria-expanded` on the trigger, and `inert` + `tabIndex=-1` while
 * closed so its controls stay out of the tab order and accessibility tree.
 */
export default function Sidebar({ theme, setTheme, onOpenPalette }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("projects");
  const drawerRef = useRef(null);
  const closeRef = useRef(null);
  const toggleRef = useRef(null);
  const wasOpenRef = useRef(false);

  const closeMenu = () => setOpen(false);
  const selectLink = (href) => {
    setActive(href.slice(1));
    closeMenu();
  };

  // Drawer: lock scroll, close on Escape, and move focus in/out.
  useEffect(() => {
    if (open) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      closeRef.current?.focus();

      const onKey = (event) => {
        if (event.key === "Escape") closeMenu();
      };
      window.addEventListener("keydown", onKey);

      wasOpenRef.current = true;
      return () => {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener("keydown", onKey);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      toggleRef.current?.focus();
    }
  }, [open]);

  // Active nav item follows whichever watched section is most visible.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sections = SIDEBAR_LINKS.map((link) =>
      document.querySelector(link.href),
    ).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: "-72px 0px -60% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const isActive = (href) => active === href.slice(1);
  const controlTabIndex = open ? 0 : -1;

  const secondaryLinks = (tabIndex) => (
    <>
      <a
        className="side-secondary-link"
        href={RESUME_URL}
        download={RESUME_FILENAME}
        tabIndex={tabIndex}
      >
        <FiFileText aria-hidden="true" /> Resume
      </a>
      <a
        href="#contact"
        className="side-secondary-link"
        onClick={() => selectLink("#contact")}
        tabIndex={tabIndex}
      >
        <FiMail aria-hidden="true" /> Contact
      </a>
    </>
  );

  const emailRow = (
    <>
      <FiMail aria-hidden="true" />
      <code className="side-email">{EMAIL_DISPLAY}</code>
    </>
  );

  return (
    <>
      <aside className="sidebar" aria-label="Site navigation">
        <Wordmark onClick={closeMenu} />
        <div className="side-divider" />

        <nav className="side-nav" aria-label="Primary">
          <ul>
            {SIDEBAR_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`side-link${isActive(link.href) ? " active" : ""}`}
                  aria-current={isActive(link.href) ? "location" : undefined}
                  onClick={() => selectLink(link.href)}
                >
                  <NavIcon href={link.href} />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="side-divider" />
        <div className="side-secondary">{secondaryLinks(undefined)}</div>

        <div className="side-divider" />
        <div className="side-shortcuts">
          <ShortcutButton onOpenPalette={onOpenPalette} />
        </div>

        <div className="side-divider" />
        <div className="side-theme">
          <ThemeToggle value={theme} onChange={setTheme} />
        </div>

        <div className="side-contact">
          <p className="side-contact-blurb">
            Open to software, cloud, and networking work.
          </p>
          <div className="side-email-row">{emailRow}</div>
        </div>
      </aside>

      {/* Mobile / tablet: slim sticky bar + right-hand drawer */}
      <header className="topbar">
        <Wordmark onClick={closeMenu} />
        <button
          ref={toggleRef}
          type="button"
          className={`drawer-toggle${open ? " open" : ""}`}
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <span className="drawer-toggle-line" />
          <span className="drawer-toggle-line" />
          <span className="drawer-toggle-line" />
        </button>
      </header>

      <div
        className={`side-backdrop${open ? " open" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <div
        ref={drawerRef}
        id="mobile-menu"
        className={`side-drawer${open ? " open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="drawer-head">
          <Wordmark
            onClick={closeMenu}
            tabIndex={controlTabIndex}
          />
          <button
            ref={closeRef}
            type="button"
            className="drawer-close"
            onClick={closeMenu}
            tabIndex={controlTabIndex}
            aria-label="Close navigation menu"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <nav className="drawer-nav" aria-label="Mobile">
          <ul>
            {SIDEBAR_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`drawer-link${isActive(link.href) ? " active" : ""}`}
                  aria-current={isActive(link.href) ? "location" : undefined}
                  onClick={() => selectLink(link.href)}
                  tabIndex={controlTabIndex}
                >
                  <NavIcon href={link.href} />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="drawer-secondary">
          {secondaryLinks(controlTabIndex)}
        </div>

        <div className="drawer-shortcuts">
          <ShortcutButton
            onOpenPalette={() => {
              closeMenu();
              onOpenPalette();
            }}
            tabIndex={controlTabIndex}
          />
        </div>

        <div className="drawer-theme">
          <ThemeToggle
            value={theme}
            onChange={setTheme}
            tabIndex={controlTabIndex}
          />
        </div>

        <div className="drawer-contact">
          <p className="side-contact-blurb">
            Open to software, cloud, and networking work.
          </p>
          <div className="side-email-row">{emailRow}</div>
        </div>
      </div>
    </>
  );
}
