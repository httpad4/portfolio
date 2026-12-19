import { useEffect, useState } from "react";
import CommandPalette from "./components/CommandPalette";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Certifications from "./pages/Certifications";
import Contact from "./pages/Contact";
import { STACK, THEME_STORAGE_KEY } from "./data/site";

const THEMES = ["system", "light", "dark"];

function readTheme() {
  if (typeof window === "undefined") return "system";
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (THEMES.includes(saved)) return saved;
  } catch {
    // Storage can be blocked (private mode, embedded previews); fall through.
  }
  return "system";
}

function prefersDark() {
  if (typeof window === "undefined" || !window.matchMedia) return true;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

/**
 * App — sticky sidebar shell plus one scrolling main column. All sections are
 * anchored; the command palette is a sibling of `.app` so the page can be made
 * inert while the dialog is open.
 */
export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    const resolved = theme === "system" ? (prefersDark() ? "dark" : "light") : theme;
    document.documentElement.dataset.theme = resolved;

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = resolved === "dark" ? "#0b0b0d" : "#f7f7f8";

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Persistence is best-effort; the in-memory choice still applies.
    }

    if (theme !== "system" || !window.matchMedia) return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      document.documentElement.dataset.theme = prefersDark() ? "dark" : "light";
      const current = document.querySelector('meta[name="theme-color"]');
      if (current) {
        current.content = prefersDark() ? "#0b0b0d" : "#f7f7f8";
      }
    };
    media.addEventListener?.("change", onChange);
    return () => media.removeEventListener?.("change", onChange);
  }, [theme]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <div className="app">
        <Sidebar
          theme={theme}
          setTheme={setTheme}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <main id="main" className="main">
          <Home />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Certifications />
          <Contact />
        </main>

        <footer className="app-footer">
          <p>
            © {new Date().getFullYear()} Arjay S. De Los Angeles · Built with{" "}
            {STACK.join(" + ")} · <a href="#hero">Back to top</a>
          </p>
        </footer>
      </div>

      <CommandPalette
        key={paletteOpen ? "palette-open" : "palette-closed"}
        open={paletteOpen}
        setOpen={setPaletteOpen}
      />
    </>
  );
}
