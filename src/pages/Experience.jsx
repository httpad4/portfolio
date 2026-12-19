import SectionHeading from "../components/SectionHeading";
import { EXPERIENCE } from "../data/experience";
import { getSection } from "../data/sections";

const section = getSection("experience");

/**
 * Experience — concise role and year/date headers only.
 * Edit content in src/data/experience.js.
 */
export default function Experience() {
  return (
    <section
      id="experience"
      className="page page-section"
      aria-labelledby="experience-heading"
    >
      <SectionHeading section={section} />

      <ol className="timeline" aria-label="Work history">
        {EXPERIENCE.map((job) => (
          <li className="timeline-item" key={job.id}>
            <h3 className="timeline-role">
              <span className="timeline-role-text">{job.role}</span>{" "}
              <span className="timeline-year">{job.year}</span>
            </h3>
          </li>
        ))}
      </ol>
    </section>
  );
}
