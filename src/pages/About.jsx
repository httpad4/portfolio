import SectionHeading from "../components/SectionHeading";
import { ABOUT_PARAGRAPHS, INTERESTS } from "../data/about";
import { getSection } from "../data/sections";

const section = getSection("about");

/**
 * About — short bio and interests. Edit content in src/data/about.js.
 * The interest chips are a list so the grouping is announced, not just seen.
 */
export default function About() {
  return (
    <section
      id="about"
      className="page page-section"
      aria-labelledby="about-heading"
    >
      <SectionHeading section={section} />

      <div className="section-block">
        {ABOUT_PARAGRAPHS.map((paragraph) => (
          <p className="about-paragraph" key={paragraph}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className="section-block">
        <h3 className="section-title">Interests</h3>
        <ul className="tag-row">
          {INTERESTS.map((interest) => (
            <li className="tag" key={interest}>
              {interest}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
