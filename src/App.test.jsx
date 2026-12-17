import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

const NAV_ITEMS = [
  ["Home", "#hero"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Certifications", "#certifications"],
  ["Contact", "#contact"],
];

const css = readFileSync(resolve(process.cwd(), "src/index.css"), "utf8");

describe("Portfolio single-page layout", () => {
  it("keeps the existing navbar links and adds Certifications with valid section targets", () => {
    render(<App />);

    const nav = screen.getByRole("navigation");
    for (const [label, href] of NAV_ITEMS) {
      const links = within(nav).getAllByRole("link", { name: label });
      expect(links.length).toBeGreaterThan(0);
      for (const link of links) {
        expect(link).toHaveAttribute("href", href);
      }
      expect(document.querySelector(href)).toBeInTheDocument();
    }
  });

  it("renders the scrollable sections in order on the landing page", () => {
    render(<App />);

    const sectionIds = [...document.querySelectorAll("main section[id]")].map(
      (section) => section.id,
    );
    expect(sectionIds).toEqual([
      "hero",
      "about",
      "skills",
      "projects",
      "certifications",
      "contact",
    ]);
  });

  it("renders accessible hero social links with verified URLs and a graceful X placeholder", () => {
    render(<App />);

    const hero = document.getElementById("hero");

    const github = within(hero).getByRole("link", { name: "GitHub" });
    expect(github).toHaveAttribute("href", "https://github.com/httpad4");
    expect(github).toHaveAttribute("target", "_blank");
    expect(github).toHaveAttribute("rel", "noopener noreferrer");

    const linkedin = within(hero).getByRole("link", { name: "LinkedIn" });
    expect(linkedin).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/arjay-de-los-angeles-2ba1793b7",
    );
    expect(linkedin).toHaveAttribute("target", "_blank");
    expect(linkedin).toHaveAttribute("rel", "noopener noreferrer");

    const x = within(hero).getByRole("button", {
      name: "X (link coming soon)",
    });
    expect(x).toBeVisible();
    expect(x).toBeDisabled();
    expect(x).toHaveAttribute("type", "button");
    expect(x).toHaveAttribute("aria-disabled", "true");
    expect(x).not.toHaveAttribute("href");
    expect(x.closest("a")).toBeNull();
  });

  it("renders the updated hero tagline and removes the old copy", () => {
    render(<App />);

    const hero = document.getElementById("hero");
    expect(
      within(hero).getByText(
        "Aspiring Computer Engineer focused on Software Development, Cloud Computing, Computer Networks, and Agentic AI Engineering.",
      ),
    ).toBeInTheDocument();
    expect(
      within(hero).queryByText(
        "Aspiring Computer Engineer focused on programming, cloud infrastructure, and networking.",
      ),
    ).not.toBeInTheDocument();
  });

  it("aligns the hero CTA and social icons in a shared centered action row", () => {
    render(<App />);

    const hero = document.getElementById("hero");
    const cta = within(hero).getByRole("link", { name: /get in touch/i });
    const socials = within(hero).getByRole("group", { name: "Social links" });

    expect(cta.parentElement).toHaveClass("hero-actions");
    expect(socials.parentElement).toBe(cta.parentElement);
    expect(css).toMatch(
      /\.hero-actions\s*\{[^}]*display:\s*flex;[^}]*align-items:\s*center;/s,
    );
  });

  it("shows the updated Interests labels and removes the old ones", () => {
    render(<App />);

    const about = document.getElementById("about");
    const interests = within(about).getByText("Interests").closest(".section-block");
    const tags = [...interests.querySelectorAll(".tag")].map((tag) => tag.textContent);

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

  it("updates the Skills categories and adds the new technologies without duplicates", () => {
    render(<App />);

    const skills = document.getElementById("skills");
    expect(within(skills).queryByText("Programming & Web")).not.toBeInTheDocument();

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
        "ClaudeCode",
        "OpenCode Go",
      ]),
    );
    expect(software.tags).not.toContain("C");
    expect(new Set(software.tags).size).toBe(software.tags.length);

    const tools = groups.find((group) => group.title === "Tools & Platforms");
    expect(tools).toBeDefined();
    expect(tools.tags).toContain("Tmux");
    expect(new Set(tools.tags).size).toBe(tools.tags.length);
  });

  it("removes CloudExplorer from the Projects section", () => {
    render(<App />);

    const projects = document.getElementById("projects");
    expect(within(projects).queryByText(/CloudExplorer/i)).not.toBeInTheDocument();
    expect(within(projects).getAllByRole("article")).toHaveLength(3);
  });

  it("renders all certifications with issuer logos and accurate credential link states", () => {
    render(<App />);

    const section = document.getElementById("certifications");
    expect(within(section).getByRole("heading", { name: "Certifications" })).toBeInTheDocument();
    expect(section.textContent).not.toMatch(/link coming soon/i);

    const cards = within(section).getAllByRole("article");
    expect(cards).toHaveLength(4);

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
      expect(within(card).getByRole("heading", { name: item.title })).toBeInTheDocument();
      expect(within(card).getByText(item.issuer)).toBeInTheDocument();
      expect(within(card).getByRole("img", { name: item.logo })).toBeInTheDocument();
      expect(within(card).getByText(/view credential/i)).toBeInTheDocument();

      if (item.url) {
        const link = within(card).getByRole("link", { name: /view credential/i });
        expect(link).toHaveAttribute("href", item.url);
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
      } else {
        expect(within(card).queryByRole("link")).not.toBeInTheDocument();
        expect(card.querySelector("a")).toBeNull();
        expect(within(card).getByText("View credential")).toHaveAttribute(
          "aria-disabled",
          "true",
        );
      }
    });
  });

  it("uses a balanced 2-column certifications grid on larger viewports", () => {
    expect(css).toMatch(
      /\.cert-grid\s*\{[^}]*grid-template-columns:\s*1fr;/s,
    );
    expect(css).toMatch(
      /@media\s*\(min-width:\s*768px\)\s*\{\s*\.cert-grid\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\);/s,
    );
    expect(css).toMatch(/\.cert-card\s*\{[^}]*height:\s*100%;/s);
  });
});
