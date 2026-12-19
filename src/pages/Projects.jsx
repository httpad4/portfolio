import { useState } from "react";
import SectionHeading from "../components/SectionHeading";
import { PROJECTS } from "../data/projects";
import { getSection } from "../data/sections";

const section = getSection("projects");
const TOTAL = PROJECTS.length;

const wrapIndex = (index) => ((index % TOTAL) + TOTAL) % TOTAL;

/** Shortest signed distance from the active card, so the fan wraps cleanly. */
function fanOffset(index, activeIndex) {
  let offset = index - activeIndex;
  if (offset > TOTAL / 2) offset -= TOTAL;
  if (offset < -TOTAL / 2) offset += TOTAL;
  return offset;
}

/**
 * Projects — interactive fanned/stacked card carousel.
 * Click/tap a side card, use the previous/next buttons, dot indicators, or
 * arrow/Home/End keys. Each card keeps its outcome, description, stack tags,
 * and Live/Repo links; no screenshot placeholder is rendered.
 */
export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);

  const goTo = (index) => setActiveIndex(wrapIndex(index));
  const showPrevious = () => goTo(activeIndex - 1);
  const showNext = () => goTo(activeIndex + 1);

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPrevious();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showNext();
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(TOTAL - 1);
    }
  };

  const activeProject = PROJECTS[activeIndex];

  return (
    <section
      id="projects"
      className="page page-section"
      aria-labelledby="projects-heading"
    >
      <SectionHeading section={section} />

      <div
        className="card-carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects carousel"
        onKeyDown={handleKeyDown}
      >
        <ul className="card-stage">
          {PROJECTS.map((project, index) => {
            const isActive = index === activeIndex;
            const offset = fanOffset(index, activeIndex);
            const distance = Math.abs(offset);
            const hasLinks = Boolean(project.liveUrl || project.repoUrl);

            return (
              <li
                key={project.id}
                className={`card-slide${isActive ? " is-active" : ""}`}
                style={{
                  "--card-offset": offset,
                  "--card-abs": distance,
                  "--card-z": TOTAL - distance,
                }}
                aria-current={isActive ? "true" : undefined}
              >
                <article className="project-card">
                  <div className="project-body">
                    <div className="project-head">
                      <h3 className="project-title">{project.title}</h3>
                      <span
                        className={`project-status project-status--${project.status}`}
                      >
                        {project.statusLabel}
                      </span>
                    </div>

                    <p className="project-outcome">{project.outcome}</p>
                    <p className="project-desc">{project.description}</p>

                    <div className="project-row">
                      <p className="section-title">stack</p>
                      <div className="tag-row">
                        {project.tags.map((tag) => (
                          <span className="tag" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {hasLinks && (
                      <div className="project-links">
                        {project.liveUrl && (
                          <a
                            className="project-link project-link--primary"
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={isActive ? 0 : -1}
                          >
                            Live <span aria-hidden="true">↗</span>
                          </a>
                        )}
                        {project.repoUrl && (
                          <a
                            className="project-link"
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={isActive ? 0 : -1}
                          >
                            Repo <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>

                {!isActive && (
                  <button
                    type="button"
                    className="card-select"
                    onClick={() => goTo(index)}
                    tabIndex={-1}
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="card-controls">
          <button
            type="button"
            className="card-nav"
            onClick={showPrevious}
            aria-label="Previous project"
          >
            <span aria-hidden="true">←</span>
          </button>

          <div className="card-dots" role="group" aria-label="Choose project">
            {PROJECTS.map((project, index) => (
              <button
                key={project.id}
                type="button"
                className={`card-dot${index === activeIndex ? " is-active" : ""}`}
                onClick={() => goTo(index)}
                aria-label={`Show ${project.title}`}
                aria-pressed={index === activeIndex}
              />
            ))}
          </div>

          <button
            type="button"
            className="card-nav"
            onClick={showNext}
            aria-label="Next project"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <p className="sr-only" aria-live="polite">
          {`Project ${activeIndex + 1} of ${TOTAL}: ${activeProject.title}`}
        </p>
      </div>
    </section>
  );
}
