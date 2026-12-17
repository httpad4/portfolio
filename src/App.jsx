import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Certifications from "./pages/Certifications";
import Contact from "./pages/Contact";
import { GITHUB_URL, LINKEDIN_URL } from "./data/socials";

/** Tools used to build this site (shown in the footer). */
const STACK = ["HTML", "CSS", "JavaScript", "React", "Vite"];

/**
 * App — single-page layout shell.
 * All sections scroll vertically on one page; the navbar anchors jump to them.
 */
export default function App() {
  return (
    <div className="app">
      <Navbar />

      <main className="main">
        <Home />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      <footer className="app-footer">
        <p className="footer-copyright">© {new Date().getFullYear()} Made by ARJAY DA</p>

        <p className="footer-tools">
          Built with {STACK.join(", ")}
        </p>

        <div className="footer-links">
          <a
            className="footer-link"
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <span className="footer-pipe">|</span>
          <a
            className="footer-link"
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <span className="footer-pipe">|</span>
          <a className="footer-link" href="#hero">
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}
