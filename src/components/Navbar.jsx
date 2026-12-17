import { useEffect, useState } from "react";

/**
 * Navbar — persistent top navigation bar.
 * Desktop: row of anchor links. Mobile: hamburger drawer that slides in
 * from the right. The active link follows the section in view.
 *
 * EDIT the `links` array below to add/remove navigation items.
 */
const links = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");

  const closeMenu = () => setOpen(false);
  const selectLink = (href) => {
    setActive(href.slice(1));
    closeMenu();
  };

  // While the drawer is open: lock page scroll and close on Escape
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Highlight the navigation item for the section currently in view.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const isActive = (href) => active === href.slice(1);

  return (
    <header className="navbar">
      <nav className="navbar-shell" aria-label="Primary">
        {/* Brand / logo — edit your name or handle */}
        <a href="#hero" className="navbar-brand" onClick={closeMenu}>
          <span className="navbar-brand-caret">&gt;</span>
          ada.net
        </a>

        {/* Desktop links */}
        <ul className="navbar-links">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`navbar-link${isActive(link.href) ? " active" : ""}`}
                aria-current={isActive(link.href) ? "location" : undefined}
                onClick={() => selectLink(link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger toggle (mobile only) */}
        <button
          className={`hamburger${open ? " open" : ""}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </nav>

      {/* Backdrop shown behind the open drawer (mobile only) */}
      <div
        className={`mobile-backdrop${open ? " open" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* Mobile drawer — slides in from the right */}
      <div
        id="mobile-menu"
        className={`mobile-menu${open ? " open" : ""}`}
        aria-hidden={!open}
      >
        <div className="mobile-menu-head">
          <button
            type="button"
            className="mobile-close"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            <span className="mobile-close-line" />
            <span className="mobile-close-line" />
          </button>
        </div>
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`mobile-link${isActive(link.href) ? " active" : ""}`}
                aria-current={isActive(link.href) ? "location" : undefined}
                onClick={() => selectLink(link.href)}
              >
                <span className="mobile-link-prefix">./</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
