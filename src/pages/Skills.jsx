import SectionHeading from "../components/SectionHeading";
import { SKILL_CATEGORIES } from "../data/skills";
import { getSection } from "../data/sections";

const section = getSection("skills");

/**
 * Skills — grouped skill lists. Edit content in src/data/skills.js.
 * Each group is a real h3 + list so screen readers get the same hierarchy
 * that sighted visitors get from the visual grouping.
 */
export default function Skills() {
  return (
    <section
      id="skills"
      className="page page-section"
      aria-labelledby="skills-heading"
    >
      <SectionHeading section={section} />

      {SKILL_CATEGORIES.map((category) => (
        <div className="section-block" key={category.title}>
          <h3 className="section-title">{category.title}</h3>
          <ul className="tag-row">
            {category.skills.map((skill) => (
              <li className="tag" key={skill}>
                {skill}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
