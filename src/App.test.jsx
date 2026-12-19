import { existsSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import App from "./App";
import { COMMANDS, HELP_OUTPUT } from "./data/commands";
import { CONTACT_EMAIL, EMAIL_DISPLAY } from "./data/contact";
import { CERTIFICATIONS } from "./data/certifications";
import { ABOUT_PARAGRAPHS } from "./data/about";
import { HERO_CREDENTIALS, PROFILE } from "./data/profile";
import { PROJECTS } from "./data/projects";

const NAV_ITEMS = [
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Certifications", "#certifications"],
  ["Contact", "#contact"],
];

const SECTION_IDS = [
  "hero",
  "about",
  "experience",
  "skills",
  "projects",
  "certifications",
  "contact",
];

const SITE_URL = "https://adaportfolio.vercel.app";
const SEO_DESCRIPTION =
  "Portfolio of Arjay S. De Los Angeles, a Computer Engineering student building web applications, deploying Linux servers on AWS, and designing computer networks.";
const HERO_ROLE = "Software Developer · Cloud & Network Engineer";
const HERO_SENTENCE =
  "Computer Engineering student focused on software, cloud (AWS), Linux, packet-level networking, and agentic engineering — building AI-assisted code that connects systems and infrastructure.";

const read = (relPath) => readFileSync(resolve(process.cwd(), relPath), "utf8");
const fileSize = (relPath) => statSync(resolve(process.cwd(), relPath)).size;

const css = read("src/index.css");
const html = read("index.html");
const pkg = JSON.parse(read("package.json"));
const lock = JSON.parse(read("package-lock.json"));
const readme = read("README.md");

function metaContent(attr, key) {
  const match = html.match(
    new RegExp(`<meta[^>]*${attr}="${key}"[^>]*content="([^"]*)"`, "i"),
  );
  return match?.[1] ?? null;
}

const sidebar = () =>
  screen.getByRole("complementary", { name: "Site navigation" });
const primaryNav = () =>
  within(sidebar()).getByRole("navigation", { name: "Primary" });
const quickSearch = () =>
  within(sidebar()).getByRole("button", { name: /quick search/i });

describe("Portfolio sidebar shell", () => {
  it("renders the five requested primary nav links and valid section targets", () => {
    render(<App />);

    const nav = primaryNav();
    const links = within(nav).getAllByRole("link");
    expect(links.map((link) => link.textContent)).toEqual(
      NAV_ITEMS.map(([label]) => label),
    );

    for (const [label, href] of NAV_ITEMS) {
      const link = within(nav).getByRole("link", { name: label });
      expect(link).toHaveAttribute("href", href);
      expect(document.querySelector(href)).toBeInTheDocument();
    }
    expect(within(nav).queryByRole("link", { name: "Home" })).toBeNull();
  });

  it("offers a skip link to the main content", () => {
    render(<App />);

    const skip = screen.getByRole("link", { name: "Skip to main content" });
    expect(skip).toHaveAttribute("href", "#main");
    expect(document.getElementById("main")).toBeInTheDocument();
    expect(css).toMatch(/\.skip-link:focus\s*\{\s*transform:\s*translateY\(0\)/);
  });

  it("renders the Arjay Angeles brand text in the navbar and keeps the back-to-top link", () => {
    render(<App />);

    expect(PROFILE.brandName).toBe("Arjay Angeles");

    const brand = within(sidebar()).getByRole("link", {
      name: `${PROFILE.fullName} — back to top`,
    });
    expect(brand).toHaveAttribute("href", "#hero");
    expect(brand).toHaveTextContent("Arjay Angeles");
    expect(brand.querySelector("svg.rj-logo")).toBeNull();
    expect(document.querySelector(".rj-logo")).toBeNull();
    expect(brand).not.toHaveTextContent("ada.net");
    expect(html).not.toMatch(/ada\.com/i);

    const brands = [...document.querySelectorAll(".wordmark")];
    expect(brands.map((node) => node.textContent)).toEqual([
      "Arjay Angeles",
      "Arjay Angeles",
      "Arjay Angeles",
    ]);
    expect(brands.map((node) => node.getAttribute("href"))).toEqual([
      "#hero",
      "#hero",
      "#hero",
    ]);

    expect(css).toMatch(
      /\.wordmark\s*\{[^}]*display:\s*inline-flex;[^}]*align-items:\s*center;[^}]*min-height:\s*28px;[^}]*font-family:\s*var\(--font-mono\);[^}]*font-size:\s*var\(--nav-text\);[^}]*font-weight:\s*600;[^}]*line-height:\s*1\.2;[^}]*white-space:\s*nowrap;/s,
    );
    expect(css).not.toMatch(/\.rj-logo/);
    expect(css).toMatch(
      /\.sidebar > \.wordmark\s*\{\s*align-self:\s*flex-start;/s,
    );
  });

  it("keeps all rail and drawer text on one shared mono size and the email nowrap", () => {
    render(<App />);

    expect(css).toMatch(/--nav-text:\s*0\.875rem;/);
    expect(css).toMatch(
      /\.sidebar,\s*\.side-drawer\s*\{[^}]*font-family:\s*var\(--font-mono\);[^}]*font-size:\s*var\(--nav-text\);/s,
    );

    for (const selector of [
      "wordmark",
      "side-link",
      "side-secondary-link",
      "side-search",
      "theme-option",
      "side-email",
      "side-contact-blurb",
      "drawer-link",
    ]) {
      expect(css).toMatch(
        new RegExp(
          `\\.${selector}\\s*\\{[^}]*font-family:\\s*var\\(--font-mono\\);[^}]*font-size:\\s*var\\(--nav-text\\);`,
          "s",
        ),
      );
    }

    expect(css).toMatch(
      /\.side-email\s*\{[^}]*white-space:\s*nowrap;[^}]*\}/s,
    );
    expect(css).toMatch(
      /\.side-drawer\s*\{[^}]*overflow-y:\s*auto;[^}]*overscroll-behavior:\s*contain;/s,
    );

    expect(
      document.querySelectorAll(".drawer-toggle .drawer-toggle-line"),
    ).toHaveLength(3);
    expect(document.body.textContent).not.toMatch(/arjaj|résumé|résume/i);
    expect(readme).not.toMatch(/arjaj|résumé|résume/i);
  });

  it("renders all anchored sections in order", () => {
    render(<App />);

    const sectionIds = [...document.querySelectorAll("main section[id]")].map(
      (section) => section.id,
    );
    expect(sectionIds).toEqual(SECTION_IDS);
  });

  it("uses plain section headings with no terminal commands", () => {
    render(<App />);

    const headings = [
      ...document.querySelectorAll("main section[id] .section-heading"),
    ];
    expect(headings).toHaveLength(6);
    expect(headings.map((heading) => heading.textContent)).toEqual([
      "About",
      "Experience",
      "Skills",
      "Projects",
      "Certifications",
      "Contact",
    ]);

    for (const heading of headings) {
      expect(heading.tagName).toBe("H2");
      expect(heading).toHaveAttribute("tabindex", "-1");
      expect(heading).toHaveAccessibleName(heading.textContent);
    }
    expect(document.querySelector(".section-eyebrow")).toBeNull();
    expect(document.querySelectorAll(".section-head")).toHaveLength(6);
    expect(document.querySelector(".page-heading-line")).toBeNull();
    expect(css).not.toMatch(/cat ~\/|ls ~\//);
    expect(css).not.toMatch(/\.section-eyebrow\s*\{/);
  });

  it("sizes every section heading exactly 3px above its description", () => {
    render(<App />);

    expect(css).toMatch(/--section-heading-size:\s*calc\(var\(--text-base\) \+ 3px\);/);
    expect(css).toMatch(
      /\.page-section\s*\{[^}]*--desc-size:\s*var\(--text-base\);[^}]*--section-heading-size:\s*calc\(var\(--desc-size\) \+ 3px\);/s,
    );
    expect(css).toMatch(
      /\.section-heading\s*\{[^}]*font-size:\s*var\(--section-heading-size\);/s,
    );
    expect(css).toMatch(
      /\.section-subtitle\s*\{[^}]*font-size:\s*var\(--desc-size\);/s,
    );
    expect(css).toMatch(
      /\.hero-name\s*\{[^}]*font-size:\s*calc\(var\(--section-heading-size\) \+ 3px\);[^}]*line-height:\s*1\.15;[^}]*white-space:\s*nowrap;/s,
    );
    expect(css).toMatch(
      /@media \(max-width: 339px\)\s*\{\s*\.hero-name\s*\{[^}]*font-size:\s*min\([^}]*calc\(\(100vw - 32px\) \/ 14\)/s,
    );
    expect(css).not.toMatch(/\.hero-name-break\s*\{/);

    const descriptions = [
      ...document.querySelectorAll("main section[id] .section-subtitle"),
    ];
    expect(descriptions).toHaveLength(5);
    expect(
      document.querySelector("#experience .section-subtitle"),
    ).not.toBeInTheDocument();
    for (const description of descriptions) {
      expect(
        description.closest(".page-section") ?? description.closest("section"),
      ).not.toBeNull();
    }
  });

  it("gives the experience, projects, and certifications dividers footer spacing", () => {
    render(<App />);

    expect(css).toMatch(/#experience,\s*#projects,\s*#certifications\s*\{[^}]*padding-bottom:\s*var\(--space-7\);[^}]*margin-bottom:\s*var\(--space-7\);/s);
    expect(css).toMatch(/--space-7:\s*40px;/);
    for (const id of ["experience", "projects", "certifications"]) {
      expect(document.getElementById(id)).toHaveClass("page-section");
    }
  });

  it("offers an icon-only segmented theme control with labels and pressed state", () => {
    render(<App />);

    const labels = ["System", "Light", "Dark"];
    const group = within(sidebar()).getByRole("group", { name: "Color theme" });
    const options = within(group).getAllByRole("button");
    expect(options.map((button) => button.textContent)).toEqual(labels);
    expect(options.map((button) => button.getAttribute("aria-label"))).toEqual(
      labels,
    );
    expect(options.map((button) => button.getAttribute("title"))).toEqual([
      "System theme",
      "Light theme",
      "Dark theme",
    ]);

    for (const [index, button] of options.entries()) {
      const icon = button.querySelector("svg");
      expect(icon).not.toBeNull();
      expect(icon).toHaveAttribute("aria-hidden", "true");
      expect(button.querySelector(".sr-only")).toHaveTextContent(labels[index]);
    }
    expect(options.filter((button) => button.getAttribute("aria-pressed") === "true"))
      .toHaveLength(1);
    expect(within(group).getByRole("button", { name: "System" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    const drawerOptions = [
      ...document.querySelectorAll("#mobile-menu .drawer-theme .theme-option"),
    ];
    expect(drawerOptions.map((button) => button.getAttribute("aria-label"))).toEqual(
      labels,
    );
    expect(drawerOptions.every((button) => button.querySelector("svg"))).toBe(
      true,
    );
    expect(css).toMatch(/\.theme-option svg\s*\{[^}]*width:\s*15px;[^}]*height:\s*15px;/s);
    expect(css).toMatch(
      /\.drawer-theme \.theme-option\s*\{[^}]*width:\s*44px;[^}]*min-height:\s*44px;/s,
    );

    fireEvent.click(within(group).getByRole("button", { name: "Dark" }));
    expect(within(group).getByRole("button", { name: "Dark" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(window.localStorage.getItem("ada-theme")).toBe("dark");
    expect(metaContent("name", "theme-color")).toBe("#0b0b0d");
  });

  it("still applies the chosen theme when storage access throws", () => {
    const setItem = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new Error("storage blocked");
      });

    try {
      render(<App />);
      fireEvent.click(
        within(sidebar()).getByRole("button", { name: "Light" }),
      );
      expect(document.documentElement.dataset.theme).toBe("light");
    } finally {
      setItem.mockRestore();
    }
  });

  it("keeps the closed mobile drawer out of the tab order and a11y tree", () => {
    render(<App />);

    const drawer = document.getElementById("mobile-menu");
    const controls = () => [...drawer.querySelectorAll("a, button")];
    const toggle = screen.getByRole("button", {
      name: "Toggle navigation menu",
    });

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(drawer).toHaveAttribute("aria-hidden", "true");
    expect(drawer).toHaveAttribute("inert");
    expect(controls().length).toBeGreaterThan(5);
    expect(controls().every((control) => control.tabIndex === -1)).toBe(true);

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(drawer).toHaveAttribute("aria-hidden", "false");
    expect(drawer).not.toHaveAttribute("inert");
    expect(controls().every((control) => control.tabIndex === 0)).toBe(true);
    expect(within(drawer).getByRole("button", { name: "Close navigation menu" }))
      .toHaveFocus();

    fireEvent.click(
      within(drawer).getByRole("button", { name: "Close navigation menu" }),
    );
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveFocus();
  });

  it("locks scroll while the drawer is open and closes it on Escape", () => {
    render(<App />);

    const toggle = screen.getByRole("button", {
      name: "Toggle navigation menu",
    });
    fireEvent.click(toggle);
    expect(document.body.style.overflow).toBe("hidden");

    fireEvent.keyDown(document, { key: "Escape" });
    expect(document.getElementById("mobile-menu")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(document.body.style.overflow).toBe("");
  });

  it("exposes quick search as a button with keyboard shortcut chips", () => {
    render(<App />);

    const trigger = quickSearch();
    expect(within(trigger).getByText("⌘K")).toBeInTheDocument();
    expect(within(trigger).getByText("Ctrl K")).toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-keyshortcuts", "Control+K Meta+K");

    fireEvent.click(trigger);
    const dialog = screen.getByRole("dialog", { name: "Command palette" });
    expect(within(dialog).getByRole("combobox")).toHaveFocus();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders a minimal one-line footer aligned to the main column", () => {
    render(<App />);

    const footer = screen.getByRole("contentinfo");
    expect(footer.querySelectorAll("p")).toHaveLength(1);
    expect(footer).toHaveTextContent("Built with React + Vite + CSS");
    expect(within(footer).getByRole("link", { name: "Back to top" })).toHaveAttribute(
      "href",
      "#hero",
    );
    expect(css).toMatch(
      /@media \(min-width: 1024px\)\s*\{\s*\.app-footer\s*\{\s*grid-column: 2;/s,
    );
  });
});

describe("SEO, tokens, and assets", () => {
  it("ships complete share and SEO metadata pointing at the production URL", () => {
    expect(html).toContain(`<link rel="canonical" href="${SITE_URL}/" />`);
    expect(metaContent("name", "color-scheme")).toBe("dark light");
    expect(metaContent("name", "theme-color")).toBe("#0b0b0d");

    const title =
      "Arjay S. De Los Angeles | Software, Cloud &amp; Network Engineer";
    expect(html).toContain(`<title>${title}</title>`);
    expect(metaContent("name", "description")).toBe(SEO_DESCRIPTION);
    expect(metaContent("property", "og:type")).toBe("website");
    expect(metaContent("property", "og:site_name")).toBe("ada.net");
    expect(metaContent("property", "og:url")).toBe(`${SITE_URL}/`);
    expect(metaContent("property", "og:title")).toBe(title);
    expect(metaContent("property", "og:description")).toBe(SEO_DESCRIPTION);
    expect(metaContent("property", "og:image")).toBe(`${SITE_URL}/og-image.png`);
    expect(metaContent("property", "og:image:width")).toBe("1200");
    expect(metaContent("property", "og:image:height")).toBe("630");
    expect(metaContent("property", "og:image:alt")).toBeTruthy();

    expect(metaContent("name", "twitter:card")).toBe("summary_large_image");
    expect(metaContent("name", "twitter:title")).toBe(title);
    expect(metaContent("name", "twitter:description")).toBe(SEO_DESCRIPTION);
    expect(metaContent("name", "twitter:image")).toBe(`${SITE_URL}/og-image.png`);
    expect(metaContent("name", "twitter:image:alt")).toBeTruthy();
  });

  it("self-hosts Geist and Geist Mono without a third-party round trip", () => {
    expect(html).not.toMatch(/fonts\.googleapis\.com|fonts\.gstatic\.com/);
    expect(html).toMatch(
      /rel="preload"[\s\S]*?as="font"[\s\S]*?href="\/fonts\/geist-latin\.woff2"[\s\S]*?crossorigin/,
    );
    expect(html).toMatch(/href="\/fonts\/geist-mono-latin\.woff2"/);
    expect(css).toMatch(
      /@font-face\s*\{[^}]*font-family:\s*"Geist"[^}]*font-display:\s*swap[^}]*geist-latin\.woff2/s,
    );
    expect(css).toMatch(
      /@font-face\s*\{[^}]*font-family:\s*"Geist Mono"[^}]*font-display:\s*swap[^}]*geist-mono-latin\.woff2/s,
    );

    for (const file of [
      "public/fonts/geist-latin.woff2",
      "public/fonts/geist-mono-latin.woff2",
    ]) {
      expect(existsSync(resolve(process.cwd(), file))).toBe(true);
      expect(fileSize(file)).toBeGreaterThan(10_000);
      expect(fileSize(file)).toBeLessThan(80_000);
    }
  });

  it("ships a sidebar-style 1200x630 Open Graph card and its renderer", () => {
    const png = resolve(process.cwd(), "public/og-image.png");
    expect(existsSync(png)).toBe(true);

    const bytes = readFileSync(png);
    expect(bytes.subarray(1, 4).toString()).toBe("PNG");
    expect(bytes.readUInt32BE(16)).toBe(1200);
    expect(bytes.readUInt32BE(20)).toBe(630);
    expect(fileSize("public/og-image.png")).toBeGreaterThan(10_000);

    expect(metaContent("property", "og:image")).toBe(`${SITE_URL}/og-image.png`);
    expect(metaContent("property", "og:image:width")).toBe("1200");
    expect(metaContent("property", "og:image:height")).toBe("630");
    expect(metaContent("name", "twitter:image")).toBe(`${SITE_URL}/og-image.png`);

    const card = read("scripts/og-card.html");
    expect(card).toMatch(/ada\.net/);
    expect(card).toMatch(
      /Projects[\s\S]*Experience[\s\S]*Skills[\s\S]*Certifications[\s\S]*Contact/,
    );
    expect(card).toMatch(/--bg:\s*#0a0a0b/);
    expect(card).toMatch(/radial-gradient/);
    for (const terminal of ["whoami", "ls ~/", "cat ~/", "> "]) {
      expect(card).not.toContain(terminal);
    }

    const renderer = read("scripts/render_og.mjs");
    expect(renderer).toMatch(/--window-size=1200,630/);
    expect(renderer).toMatch(/--screenshot=/);
    expect(renderer).toMatch(/og-card\.html/);
    expect(renderer).not.toMatch(/from "(puppeteer|playwright)"/);
    expect(pkg.scripts.og).toMatch(/render_og\.mjs/);
  });

  it("defines light and dark tokens, a fading dot grid, focus, and reduced motion", () => {
    expect(css).toMatch(/:root,\s*:root\[data-theme="dark"\]/);
    expect(css).toMatch(/:root\[data-theme="light"\]/);
    expect(css).toMatch(/--bg:\s*#0b0b0d/);
    expect(css).toMatch(/--bg:\s*#f7f7f8/);
    expect(css).toMatch(/background-image:\s*radial-gradient\(var\(--dot\)/);
    expect(css).toMatch(/mask-image:\s*radial-gradient\(/);
    expect(css).toMatch(/:where\(a, button, input, textarea, \[tabindex\]\):focus-visible/);
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)/);
    expect(css).toMatch(/grid-template-columns:\s*var\(--sidebar-w\)/);
  });

  it("provides a real 1200x630 og-image.png, robots.txt, and sitemap.xml", () => {
    const ogPath = resolve(process.cwd(), "public/og-image.png");
    expect(existsSync(ogPath)).toBe(true);

    const png = readFileSync(ogPath);
    expect(png.subarray(1, 4).toString("ascii")).toBe("PNG");
    expect(png.readUInt32BE(16)).toBe(1200);
    expect(png.readUInt32BE(20)).toBe(630);

    const robots = read("public/robots.txt");
    expect(robots).toMatch(/User-agent:\s*\*/);
    expect(robots).toMatch(/Allow:\s*\//);
    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);

    const sitemap = read("public/sitemap.xml");
    expect(sitemap).toMatch(/<urlset[^>]*sitemaps\.org\/schemas\/sitemap\/0\.9/);
    expect(sitemap).toContain(`<loc>${SITE_URL}/</loc>`);
  });

  it("drops unused router dependencies and keeps README references current", () => {
    expect(pkg.dependencies).not.toHaveProperty("react-router-dom");
    expect(pkg.dependencies).not.toHaveProperty("react-router");
    expect(Object.keys(lock.packages ?? {})).not.toContain(
      "node_modules/react-router-dom",
    );
    expect(readme).not.toMatch(/react-router|HashRouter|Hash routing/i);
    expect(readme).toMatch(/ada\.net/);
  });
});

describe("Content", () => {
  it("renders the name, intro paragraph, and no removed hero chrome", () => {
    render(<App />);

    const hero = document.getElementById("hero");
    const heading = within(hero).getByRole("heading", { level: 1 });
    expect(heading.textContent).toBe("ARJAY S. DE LOS ANGELES");
    expect(heading.querySelector("br")).toBeNull();
    expect(heading.querySelector(".hero-name-break")).toBeNull();

    const paragraphs = [...hero.querySelectorAll(".hero-tagline")];
    expect(paragraphs).toHaveLength(1);
    expect(paragraphs.map((paragraph) => paragraph.textContent)).toEqual([
      HERO_SENTENCE,
    ]);

    expect(hero.querySelector(".hero-prompt")).toBeNull();
    expect(hero.querySelector(".hero-prompt-caret")).toBeNull();
    expect(hero.querySelector(".hero-overline")).toBeNull();
    expect(hero.querySelector(".hero-role")).toBeNull();
    expect(hero.querySelector(".hero-cta")).toBeNull();
    expect(hero.textContent).not.toMatch(/whoami|cat ~\/|ls ~\//i);
    expect(hero.textContent).not.toMatch(/get in touch/i);
  });

  it("renders only verified social links", () => {
    render(<App />);

    const hero = document.getElementById("hero");
    const socials = within(hero).getByRole("group", { name: "Social links" });
    const links = within(socials).getAllByRole("link");

    expect(links).toHaveLength(2);
    expect(links.map((link) => link.getAttribute("aria-label"))).toEqual([
      "GitHub",
      "LinkedIn",
    ]);

    const github = within(socials).getByRole("link", { name: "GitHub" });
    expect(github).toHaveAttribute("href", "https://github.com/httpad4");
    expect(github).toHaveAttribute("target", "_blank");
    expect(github).toHaveAttribute("rel", "noopener noreferrer");

    const linkedin = within(socials).getByRole("link", { name: "LinkedIn" });
    expect(linkedin).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/arjay-de-los-angeles-2ba1793b7",
    );
    expect(within(socials).queryByRole("link", { name: "X" })).toBeNull();
  });

  it("omits the old numeric stats strip so the tools marquee stays visible", () => {
    render(<App />);

    const hero = document.getElementById("hero");
    expect(hero.querySelector(".hero-stats")).toBeNull();
    expect(hero.querySelectorAll(".hero-stat")).toHaveLength(0);
    expect(hero.textContent).not.toMatch(
      /support tickets resolved|workstations deployed|AD access requests|technical documents delivered/i,
    );

    const proof = hero.querySelector(".hero-proof");
    const tools = hero.querySelector(".tools");
    expect(
      proof.compareDocumentPosition(tools) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it("shows credential proof cells with linked certified credentials", () => {
    render(<App />);

    const hero = document.getElementById("hero");
    const proof = hero.querySelector(".hero-proof");
    expect(proof).toHaveAttribute("aria-label", "Credentials");

    const credentials = [...proof.querySelectorAll(".proof-credential")];
    expect(credentials).toHaveLength(3);
    expect(HERO_CREDENTIALS.map(({ issuer }) => issuer)).toEqual([
      "Oracle",
      "Cisco",
      "Microsoft",
    ]);
    expect(
      credentials.map((cell) => ({
        issuer: cell.querySelector(".proof-issuer").textContent,
        detail: cell.querySelector(".proof-detail").textContent,
        logo: Boolean(cell.querySelector(".proof-logo svg")),
      })),
    ).toEqual([
      {
        issuer: "Oracle",
        detail: "OCI Foundations Associate",
        logo: true,
      },
      { issuer: "Cisco", detail: "Python Essentials", logo: true },
      {
        issuer: "Microsoft",
        detail: "Azure Fundamentals",
        logo: true,
      },
    ]);

    const links = [...proof.querySelectorAll(".proof-credential-link")];
    expect(links).toHaveLength(2);
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "https://bit.ly/4gbvjVl",
      "https://www.credly.com/earner/earned/badge/18f4620f-a113-473a-8c26-44a51f03c9f3",
    ]);
    for (const link of links) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }

    expect(credentials[2].querySelector("a")).toBeNull();
    expect(credentials[2]).toHaveClass("proof-credential--unlinked");
    expect(within(credentials[2]).getByText("Microsoft")).toBeVisible();

    expect(proof.querySelector(".hero-stats")).toBeNull();
    expect(css).toMatch(/\.hero-proof\s*\{[^}]*border-top:\s*1px solid var\(--border\)/s);
  });

  it("restores brand colors on light mode only for proof, cert, and tool marks", () => {
    render(<App />);

    expect(
      [...document.querySelectorAll(".proof-logo")].map((el) => el.dataset.brand),
    ).toEqual(["oracle", "cisco", "microsoft"]);
    expect(
      [...document.querySelectorAll(".cert-logo")].map((el) => el.dataset.brand),
    ).toEqual(["oracle", "cisco", "microsoft", "freecodecamp"]);
    const marqueeBrands = [...document.querySelectorAll(".marquee-icon")].map(
      (el) => el.dataset.brand,
    );
    const expectedBrands = [
      "virtualbox",
      "aws",
      "ubuntu",
      "gns3",
      "cisco",
      "git",
      "html5",
      "css",
      "javascript",
      "nodejs",
      "sqlite",
    ];
    expect(marqueeBrands.slice(0, expectedBrands.length)).toEqual(
      expectedBrands,
    );
    expect(marqueeBrands.slice(expectedBrands.length)).toEqual(
      expectedBrands,
    );

    expect(document.querySelectorAll(".proof-logo .ms-square")).toHaveLength(4);
    expect(document.querySelectorAll(".cert-logo .ms-square")).toHaveLength(4);

    const brandSelectors = [
      '[data-theme="light"] .proof-logo[data-brand="oracle"]',
      '[data-theme="light"] .cert-logo[data-brand="oracle"]',
      '[data-theme="light"] .proof-logo[data-brand="cisco"]',
      '[data-theme="light"] .marquee-icon[data-brand="aws"]',
      '[data-theme="light"] .marquee-icon[data-brand="ubuntu"]',
      '[data-theme="light"] .marquee-icon[data-brand="git"]',
      '[data-theme="light"] .marquee-icon[data-brand="javascript"]',
      '[data-theme="light"] .marquee-icon[data-brand="nodejs"]',
      '[data-theme="light"] .marquee-icon[data-brand="sqlite"]',
    ];
    for (const selector of brandSelectors) {
      expect(css).toContain(selector);
    }
    expect(css).toContain("color: #c74634;");
    expect(css).toContain("color: #ff9900;");

    // Every rule that paints a brand mark with a literal color is light-scoped.
    for (const [, selector, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      if (
        /(?:proof-logo|cert-logo|marquee-icon|ms-square)/.test(selector) &&
        /#[0-9a-f]{3,8}\b/i.test(body) &&
        !/border(?:-color)?:\s*(?:#|var\(--border)/.test(body)
      ) {
        expect(selector).toContain('[data-theme="light"]');
      }
    }
  });

  it("renders the original portrait as-is with the bottom fade mask", () => {
    render(<App />);

    const hero = document.getElementById("hero");
    const portrait = within(hero).getByRole("img", {
      name: "Arjay S. De Los Angeles",
    });
    expect(portrait).toHaveAttribute("width", "640");
    expect(portrait).toHaveAttribute("height", "574");
    expect(portrait).toHaveAttribute("fetchpriority", "high");
    expect(portrait).toHaveAttribute("decoding", "async");
    expect(portrait).not.toHaveAttribute("loading", "lazy");
    expect(portrait.getAttribute("src")).toMatch(/profile\.webp$/);
    expect(portrait.getAttribute("src")).not.toMatch(/halftone/);

    const picture = portrait.closest("picture");
    const sources = [...picture.querySelectorAll("source")];
    expect(sources.map((source) => source.getAttribute("type"))).toEqual([
      "image/avif",
      "image/webp",
    ]);
    expect(sources[0].getAttribute("srcset")).toMatch(/profile\.avif$/);
    expect(sources[1].getAttribute("srcset")).toMatch(/profile\.webp$/);

    expect(existsSync(resolve(process.cwd(), "public/profile.avif"))).toBe(true);
    expect(existsSync(resolve(process.cwd(), "public/profile.webp"))).toBe(true);
    expect(css).toMatch(
      /\.hero-photo-img\s*\{[^}]*mask-image:\s*linear-gradient\(\s*to bottom,\s*#000 80%,\s*rgba\(0, 0, 0, 0\.55\) 94%,\s*transparent 100%\s*\)/s,
    );
    expect(css).toMatch(
      /@media \(max-width: 767px\)\s*\{[^}]*\.main\s*\{[^}]*padding-top:\s*var\(--space-4\);[^}]*\.hero\s*\{[^}]*gap:\s*var\(--space-5\);[^}]*\.hero-photo-pic\s*\{[^}]*max-width:\s*clamp\(270px, 84vw, 320px\);/s,
    );
    expect(css).toMatch(
      /@media \(max-width: 359px\)\s*\{[^}]*\.hero-photo-pic\s*\{[^}]*max-width:\s*260px;/s,
    );
    expect(css).not.toMatch(/\.hero-photo-img\s*\{[^}]*filter:\s*grayscale/s);
  });

  it("shows the updated Interests labels and removes old ones", () => {
    render(<App />);

    const about = document.getElementById("about");
    expect(
      [...about.querySelectorAll(".about-paragraph")].map(
        (paragraph) => paragraph.textContent,
      ),
    ).toEqual(ABOUT_PARAGRAPHS);
    const heading = within(about).getByRole("heading", {
      level: 3,
      name: "Interests",
    });
    const interests = heading.closest(".section-block");
    const list = interests.querySelector(".tag-row");
    const tags = [...list.querySelectorAll(".tag")].map((tag) => tag.textContent);

    expect(list.tagName).toBe("UL");
    expect([...list.children].every((child) => child.tagName === "LI")).toBe(true);
    expect(about.textContent).not.toMatch(/generative AI/i);
    expect(tags).toEqual([
      "Software Development",
      "Cloud Computing",
      "Computer Networks",
      "Linux",
      "Agentic Engineering",
    ]);
    for (const oldLabel of [
      "Programming",
      "Cloud Infrastructure",
      "Networking",
      "Generative AI",
    ]) {
      expect(tags).not.toContain(oldLabel);
    }
  });

  it("keeps Skills consistent with About: C removed, both AI tools named", () => {
    render(<App />);

    const about = document.getElementById("about");
    expect(about.textContent).not.toMatch(/\bin C\b|building things in C/);

    const skills = document.getElementById("skills");
    const groups = [...skills.querySelectorAll(".section-block")].map((block) => ({
      title: block.querySelector(".section-title").textContent,
      tags: [...block.querySelectorAll(".tag")].map((tag) => tag.textContent),
    }));

    const software = groups.find((group) => group.title === "Software Development");
    expect(software).toBeDefined();
    expect(software.tags).toEqual(
      expect.arrayContaining([
        "JavaScript",
        "Python",
        "HTML",
        "CSS",
        "MySQL",
        "MongoDB",
        "Claude Code",
        "OpenCode",
      ]),
    );
    expect(software.tags).not.toContain("C");
    expect(software.tags).not.toContain("ClaudeCode");
    expect(software.tags).not.toContain("OpenCode Go");
    expect(new Set(software.tags).size).toBe(software.tags.length);

    const groupsAsHeadings = [...skills.querySelectorAll(".section-title")];
    expect(groupsAsHeadings).toHaveLength(3);
    expect(groupsAsHeadings.every((el) => el.tagName === "H3")).toBe(true);
    expect(
      [...skills.querySelectorAll(".tag-row")].every((el) => el.tagName === "UL"),
    ).toBe(true);
  });

  it("shows only the concise role and year headers in Experience", () => {
    render(<App />);

    const section = document.getElementById("experience");
    expect(
      within(section).getByRole("heading", { level: 2, name: "Experience" }),
    ).toBeInTheDocument();
    expect(section.querySelector(".section-subtitle")).toBeNull();
    expect(section.textContent).not.toMatch(/where i['’]ve worked/i);

    const items = [...section.querySelectorAll(".timeline-item")];
    expect(items).toHaveLength(2);

    const expected = [
      {
        role: "IT Technical Support Engineer Intern",
        year: "2026",
      },
      {
        role: "Freelance Academic Consultant",
        year: "2023 - 2024",
      },
    ];

    expected.forEach((item, index) => {
      const el = items[index];
      const heading = within(el).getByRole("heading", {
        level: 3,
        name: `${item.role} ${item.year}`,
      });
      expect(heading).toHaveTextContent(`${item.role} ${item.year}`);
      expect(heading).not.toHaveTextContent(`- ${item.year}`);
      expect(heading.querySelector(".timeline-role-text")).toHaveTextContent(
        item.role,
      );
      expect(heading.querySelector(".timeline-year")).toHaveTextContent(
        item.year,
      );
      expect(el.querySelector(".timeline-org")).toBeNull();
      expect(el.querySelector(".timeline-points")).toBeNull();
      expect(el.querySelectorAll("li")).toHaveLength(0);
    });

    expect(section.textContent).not.toMatch(/\[COMPANY|@|helpdesk|research papers/i);
    expect(css).not.toMatch(/\.timeline-points\s*\{/);
    expect(css).toMatch(
      /\.timeline-role\s*\{[^}]*display:\s*flex;[^}]*align-items:\s*baseline;[^}]*justify-content:\s*space-between;/s,
    );
    expect(css).toMatch(
      /\.timeline-year\s*\{[^}]*flex-shrink:\s*0;[^}]*white-space:\s*nowrap;/s,
    );
    expect(css).toMatch(
      /@media \(max-width: 390px\)\s*\{\s*\.timeline-role\s*\{[^}]*gap:\s*var\(--space-2\);/s,
    );
    expect(document.getElementById("hero").textContent).not.toMatch(
      /IT Technical Support Engineer Intern/,
    );
  });

  it("renders project cards without screenshot placeholders", () => {
    render(<App />);

    const projects = document.getElementById("projects");
    const cards = within(projects).getAllByRole("article");
    expect(cards).toHaveLength(3);

    const expected = [
      {
        title: "NetForge",
        status: "live",
        links: [
          ["Live", "https://netforge-web-n3a6.onrender.com"],
          ["Repo", "https://github.com/httpad4/netforge.web"],
        ],
      },
      {
        title: "Linux Web Server Deployment on AWS EC2",
        status: "deployed",
        links: [],
      },
      { title: "network-lab-sim", status: "lab", links: [] },
    ];

    expected.forEach((item, index) => {
      const card = cards[index];
      expect(
        within(card).getByRole("heading", { level: 3, name: item.title }),
      ).toBeInTheDocument();

      const badge = card.querySelector(".project-status");
      expect(badge).toHaveTextContent(item.status);
      expect(badge).toHaveClass(`project-status--${item.status}`);

      const outcome = card.querySelector(".project-outcome");
      expect(outcome.textContent.trim().length).toBeGreaterThan(20);
      expect(outcome.textContent).not.toMatch(/\n/);
      expect(card.querySelector(".project-desc")).not.toBeNull();

      expect(card.querySelector(".project-shot")).toBeNull();
      expect(within(card).queryByRole("img")).toBeNull();
      expect(card.textContent).not.toMatch(/screenshot/i);

      const cardLinks = within(card).queryAllByRole("link");
      expect(cardLinks).toHaveLength(item.links.length);
      item.links.forEach(([name, href], linkIndex) => {
        const link = cardLinks[linkIndex];
        expect(link).toHaveAccessibleName(name);
        expect(link).toHaveAttribute("href", href);
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
      });
    });
  });

  it("keeps all project content in src/data/projects.js", () => {
    render(<App />);

    expect(PROJECTS).toHaveLength(3);
    for (const project of PROJECTS) {
      expect(project).toEqual(
        expect.objectContaining({
          id: expect.any(String),
          title: expect.any(String),
          status: expect.any(String),
          statusLabel: expect.any(String),
          outcome: expect.any(String),
          description: expect.any(String),
          liveUrl: expect.any(String),
          repoUrl: expect.any(String),
        }),
      );
      expect(project.outcome).not.toMatch(/\n/);
      expect(project.tags.length).toBeGreaterThan(0);
    }

    expect(
      [...document.querySelectorAll("#projects .project-title")].map(
        (el) => el.textContent,
      ),
    ).toEqual(PROJECTS.map((project) => project.title));
    expect(css).toMatch(/\.project-body\s*\{/);
    expect(css).not.toMatch(/\.project-shot\s*\{/);
    expect(css).toMatch(/\.project-link\s*\{[^}]*min-height:\s*44px;/s);
  });

  it("renders a static certification card grid with badges and no missing-credential notices", () => {
    render(<App />);

    const section = document.getElementById("certifications");
    expect(CERTIFICATIONS).toHaveLength(4);
    expect(section.querySelector(".cert-carousel")).toBeNull();
    expect(section.querySelector(".cert-slide")).toBeNull();
    expect(section.querySelector(".cert-grid")).not.toBeNull();
    const cards = [...section.querySelectorAll(".cert-card")];
    expect(cards).toHaveLength(4);
    expect(section.textContent).not.toMatch(
      /credential not yet available|coming soon|in progress/i,
    );
    expect(section.querySelector(".cert-pending")).toBeNull();

    const expected = [
      {
        title: "Oracle Cloud Infrastructure Certified Foundations Associate",
        issuer: "Oracle",
        logo: "Oracle logo",
        url: "https://bit.ly/4gbvjVl",
      },
      {
        title: "Python Essentials",
        issuer: "Cisco Networking Academy",
        logo: "Cisco Networking Academy logo",
        url: "https://www.credly.com/earner/earned/badge/18f4620f-a113-473a-8c26-44a51f03c9f3",
      },
      {
        title: "Microsoft Certified: Azure Fundamentals",
        issuer: "Microsoft (via TESDA)",
        logo: "Microsoft (via TESDA) logo",
        url: null,
      },
      {
        title: "Back-End Development and APIs",
        issuer: "freeCodeCamp",
        logo: "freeCodeCamp logo",
        url: null,
      },
    ];

    expected.forEach((item, index) => {
      const card = cards[index];
      expect(
        within(card).getByRole("heading", { name: item.title }),
      ).toBeInTheDocument();
      expect(within(card).getByText(item.issuer)).toBeInTheDocument();
      expect(
        within(card).getByRole("img", { name: item.logo }),
      ).toBeInTheDocument();

      const badge = card.querySelector(".cert-badge");
      expect(badge).toHaveTextContent("CERTIFIED");
      expect(badge).toHaveClass("cert-badge--earned");

      const footer = card.querySelector(".cert-footer");
      expect(footer).not.toBeNull();
      expect(card.lastElementChild).toBe(footer);

      if (item.url) {
        const link = within(card).getByRole("link", {
          name: /view credential/i,
        });
        expect(link).toHaveAttribute("href", item.url);
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
        expect(footer).toContainElement(link);
      } else {
        expect(within(card).queryByRole("link")).not.toBeInTheDocument();
        expect(card.querySelector("[aria-disabled='true']")).toBeNull();
        expect(card.querySelector(".cert-pending")).toBeNull();
        expect(card.textContent).not.toMatch(
          /credential not yet available|coming soon|in progress/i,
        );
        expect(card.children).toHaveLength(4);
        expect(footer).toBeEmptyDOMElement();
        expect(footer).toHaveAttribute("aria-hidden", "true");
      }
    });

    expect(css).toMatch(/\.cert-grid\s*\{[^}]*align-items:\s*stretch;[^}]*grid-auto-rows:\s*1fr;/s);
    expect(css).toMatch(
      /\.cert-card\s*\{[^}]*display:\s*flex;[^}]*flex-direction:\s*column;[^}]*height:\s*100%;/s,
    );
    expect(css).toMatch(
      /\.cert-footer\s*\{[^}]*display:\s*flex;[^}]*min-height:\s*44px;[^}]*margin-top:\s*auto;/s,
    );
    expect(css).toMatch(
      /\.cert-title\s*\{[^}]*min-height:\s*0;[^}]*line-height:\s*1\.4;/s,
    );
    expect(css).toMatch(
      /@media \(min-width: 768px\)\s*\{\s*\.cert-title\s*\{[^}]*min-height:\s*4\.2rem;/s,
    );
    expect(css).not.toMatch(/\.cert-carousel\s*\{/);
    expect(css).not.toMatch(/\.cert-slide\s*\{/);
    expect(css).not.toMatch(/\.cert-pending\s*\{/);
    expect(css).toMatch(/\.cert-badge\s*\{[^}]*white-space:\s*nowrap/s);
    expect(css).toMatch(/\.cert-badge--earned\s*\{/);
  });

  it("renders a fanned project carousel with interactive selection controls", () => {
    render(<App />);

    const section = document.getElementById("projects");
    const slides = [...section.querySelectorAll(".card-slide")];
    expect(slides).toHaveLength(PROJECTS.length);
    expect(section.querySelector(".project-grid")).toBeNull();
    expect(section.querySelector(".card-carousel")).not.toBeNull();
    expect(slides[0]).toHaveClass("is-active");
    expect(slides[0]).toHaveAttribute("aria-current", "true");
    expect(slides[1]).not.toHaveClass("is-active");

    const next = within(section).getByRole("button", {
      name: "Next project",
    });
    const previous = within(section).getByRole("button", {
      name: "Previous project",
    });

    fireEvent.click(next);
    expect(slides[1]).toHaveClass("is-active");
    expect(slides[0]).not.toHaveClass("is-active");
    expect(section.querySelector("[aria-live]")).toHaveTextContent(
      "Project 2 of 3: Linux Web Server Deployment on AWS EC2",
    );
    expect(section.querySelectorAll(".project-link")).toHaveLength(2);
    for (const link of section.querySelectorAll(".project-link")) {
      expect(link).toHaveAttribute("tabindex", "-1");
    }

    fireEvent.click(previous);
    expect(slides[0]).toHaveClass("is-active");
    for (const link of section.querySelectorAll(".project-link")) {
      expect(link).toHaveAttribute("tabindex", "0");
    }

    fireEvent.click(
      within(section).getByRole("button", {
        name: "Show network-lab-sim",
      }),
    );
    expect(slides[2]).toHaveClass("is-active");

    fireEvent.click(slides[0].querySelector(".card-select"));
    expect(slides[0]).toHaveClass("is-active");

    fireEvent.keyDown(section.querySelector(".card-carousel"), {
      key: "ArrowRight",
    });
    expect(slides[1]).toHaveClass("is-active");

    fireEvent.keyDown(section.querySelector(".card-carousel"), {
      key: "End",
    });
    expect(slides[2]).toHaveClass("is-active");

    fireEvent.keyDown(section.querySelector(".card-carousel"), {
      key: "Home",
    });
    expect(slides[0]).toHaveClass("is-active");

    expect(css).toMatch(/\.card-slide\s*\{[^}]*transform:\s*translateX/s);
    expect(css).toMatch(/\.card-select\s*\{/);
    expect(css).toMatch(/\.card-nav\s*\{[^}]*width:\s*44px;[^}]*height:\s*44px;/s);
    expect(css).toMatch(/\.project-status\s*\{[^}]*white-space:\s*nowrap/s);
  });

  it("shows the real email, resume link, and no message form", () => {
    render(<App />);
    const contact = document.getElementById("contact");

    expect(within(contact).getByText("Email")).toBeInTheDocument();
    expect(EMAIL_DISPLAY).toBe(CONTACT_EMAIL);
    expect(within(contact).getByText(CONTACT_EMAIL)).toBeInTheDocument();
    expect(within(sidebar()).getByText(CONTACT_EMAIL)).toBeInTheDocument();
    expect(contact.textContent).not.toMatch(/\[at\]|\[dot\]/i);
    expect(contact.textContent).not.toMatch(/obfuscated to deter scrapers/i);
    expect(contact.textContent).not.toMatch(/\bMessage\b/);
    expect(contact.querySelector("form")).toBeNull();
    expect(contact.querySelector("textarea")).toBeNull();
    expect(contact.querySelector('a[href^="mailto:"]')).toBeNull();

    const resume = within(contact).getByRole("link", {
      name: /download resume/i,
    });
    expect(resume).toHaveAttribute(
      "href",
      "/arjaydelosangeles_12-11-26.docx.pdf",
    );
    expect(resume).toHaveAttribute(
      "download",
      "arjaydelosangeles_12-11-26.docx.pdf",
    );
    expect(
      existsSync(
        resolve(process.cwd(), "public/arjaydelosangeles_12-11-26.docx.pdf"),
      ),
    ).toBe(true);

    const sideResume = within(sidebar()).getByRole("link", {
      name: /^resume$/i,
    });
    expect(sideResume).toHaveAttribute(
      "href",
      "/arjaydelosangeles_12-11-26.docx.pdf",
    );

    const copyButton = within(contact).getByRole("button", {
      name: /copy email address to clipboard/i,
    });
    expect(copyButton).toHaveClass("copy-button");
    expect(copyButton).toHaveTextContent("Copy");
    expect(copyButton.querySelector("svg.copy-icon")).not.toBeNull();
    expect(copyButton).toHaveAttribute("title", "Copy email address");
    expect(css).toMatch(
      /\.copy-button\s*\{[^}]*border:\s*0;[^}]*border-radius:\s*8px;[^}]*background:\s*transparent;/s,
    );
    expect(css).not.toMatch(
      /\.copy-button[^{]*\{[^}]*border-radius:\s*var\(--radius-pill\)/s,
    );
    expect(css).not.toMatch(/résumé|résume/i);
    expect(readme).not.toMatch(/résumé|résume|rèsumè/i);
    expect(readme).toMatch(/resume/i);
  });

  it("copies the email from the contact button and announces success", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(<App />);
    const contact = document.getElementById("contact");
    fireEvent.click(
      within(contact).getByRole("button", {
        name: /copy email address to clipboard/i,
      }),
    );

    await waitFor(() => expect(writeText).toHaveBeenCalledWith(CONTACT_EMAIL));
    expect(within(contact).getByRole("status")).toHaveTextContent(
      `Copied! ${CONTACT_EMAIL}`,
    );
    const copiedButton = within(contact).getByRole("button", {
      name: /email address copied/i,
    });
    expect(copiedButton).toHaveClass("copy-button", "is-copied");
    expect(copiedButton).toHaveTextContent("Copied!");
    expect(copiedButton.querySelector("svg.check-icon")).not.toBeNull();
  });
});

describe("Quick search and motion", () => {
  it("uses non-terminal labels and keeps whoami out of the command list", () => {
    expect(COMMANDS.map((command) => command.id)).toContain("intro");
    expect(COMMANDS.map((command) => command.id)).not.toContain("whoami");
    expect(HELP_OUTPUT).not.toMatch(/whoami/);
  });

  it("opens from Ctrl+K and returns focus on Escape", () => {
    render(<App />);
    const trigger = quickSearch();
    trigger.focus();

    fireEvent.keyDown(document, { key: "k", ctrlKey: true });
    const dialog = screen.getByRole("dialog", { name: "Command palette" });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(within(dialog).getByRole("combobox")).toHaveFocus();
    expect(within(dialog).getByRole("combobox")).toHaveAttribute(
      "placeholder",
      "Search sections and links…",
    );
    expect(dialog.textContent).not.toMatch(/^\s*>/m);
    expect(document.querySelector(".app")).toHaveAttribute("aria-hidden", "true");
    expect(document.querySelector(".app")).toHaveAttribute("inert");

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(document.querySelector(".app")).not.toHaveAttribute("inert");
  });

  it("supports Cmd+K and traps Tab inside the dialog", () => {
    render(<App />);
    fireEvent.keyDown(document, { key: "K", metaKey: true });
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    const dialog = screen.getByRole("dialog");
    const input = within(dialog).getByRole("combobox");
    const close = within(dialog).getByRole("button", {
      name: /close command palette/i,
    });

    close.focus();
    fireEvent.keyDown(document, { key: "Tab" });
    expect(input).toHaveFocus();

    fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
    expect(close).toHaveFocus();

    fireEvent.keyDown(document, { key: "Escape" });
  });

  it("filters commands and runs intro and section jumps", async () => {
    const scrollIntoView = vi.fn();
    const original = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = scrollIntoView;

    try {
      render(<App />);
      fireEvent.click(quickSearch());
      const dialog = screen.getByRole("dialog");
      const input = within(dialog).getByRole("combobox");

      expect(within(dialog).getAllByRole("option")).toHaveLength(
        COMMANDS.length,
      );
      expect(COMMANDS.filter((command) => command.action === "scroll")).toHaveLength(
        6,
      );

      fireEvent.change(input, { target: { value: "intro" } });
      const options = within(dialog).getAllByRole("option");
      expect(options).toHaveLength(1);
      expect(options[0]).toHaveAttribute("aria-selected", "true");
      expect(input).toHaveAttribute("aria-activedescendant", options[0].id);

      fireEvent.keyDown(input, { key: "Enter" });
      expect(within(dialog).getByRole("status")).toHaveTextContent(
        `${PROFILE.fullName} — ${HERO_ROLE}`,
      );

      fireEvent.change(input, { target: { value: "skills" } });
      fireEvent.click(
        within(dialog).getByRole("option", { name: /goto skills/i }),
      );

      await waitFor(() =>
        expect(scrollIntoView).toHaveBeenCalledWith(
          expect.objectContaining({ block: "start" }),
        ),
      );
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

      const heading = document.getElementById("skills").querySelector("h2");
      expect(heading).toHaveAttribute("tabindex", "-1");
      expect(heading).toHaveFocus();
    } finally {
      Element.prototype.scrollIntoView = original;
    }
  });

  it("runs help, clear, and copy-email commands with clipboard feedback", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(<App />);
    fireEvent.click(quickSearch());
    const dialog = screen.getByRole("dialog");
    const input = within(dialog).getByRole("combobox");

    fireEvent.change(input, { target: { value: "help" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(within(dialog).getByRole("status")).toHaveTextContent(HELP_OUTPUT);

    fireEvent.change(input, { target: { value: "clear" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(input).toHaveValue("");

    fireEvent.change(input, { target: { value: "copy email" } });
    fireEvent.keyDown(input, { key: "Enter" });
    await waitFor(() => expect(writeText).toHaveBeenCalledWith(CONTACT_EMAIL));
    expect(within(dialog).getByRole("status")).toHaveTextContent(
      `Copied ${CONTACT_EMAIL}`,
    );
  });

  it("drives the marquee through refs and marks its icons decorative", () => {
    const marquee = read("src/components/IconMarquee.jsx");
    expect(marquee).toMatch(/requestAnimationFrame/);
    expect(marquee).toMatch(/trackRef\.current\.style\.transform\s*=/);
    expect(marquee).toMatch(/setPressedVisual/);
    expect(marquee).not.toMatch(/style=\{\{\s*transform/);
    expect(css).toMatch(/\.icon-marquee-track\s*\{[^}]*will-change:\s*transform;/s);

    render(<App />);
    const items = [...document.querySelectorAll(".marquee-item")].filter(
      (item) => item.getAttribute("aria-hidden") !== "true",
    );
    expect(items.length).toBeGreaterThan(0);
    for (const item of items) {
      const label = item.querySelector(".marquee-label").textContent;
      expect(item).toHaveAccessibleName(label);
      expect(item.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    }
    expect(marquee).toContain("marquee-info-dot");
    expect(marquee).not.toContain("marquee-info-prefix");
    expect(document.querySelector(".marquee-info-prefix")).toBeNull();
  });

  it("prerenders the full page and hydrates it from static HTML", () => {
    const prerender = read("scripts/prerender.mjs");
    const main = read("src/main.jsx");

    expect(pkg.scripts.build).toMatch(/prerender\.mjs/);
    expect(prerender).toContain('import { renderToString } from "react-dom/server"');
    expect(prerender).toContain('vite.ssrLoadModule("/src/App.jsx")');
    expect(prerender).toContain('<div id="root">${markup}</div>');

    expect(main).toContain('import { createRoot, hydrateRoot } from "react-dom/client"');
    expect(main).toContain("container.hasChildNodes()");
    expect(main).toContain("hydrateRoot(container, app)");
  });
});
