/**
 * Skills — grouped skill list.
 *
 * EDIT the `categories` array below to change your skills.
 */
const categories = [
  {
    title: "Software Development",
    skills: [
      "JavaScript",
      "Python",
      "HTML",
      "CSS",
      "MySQL",
      "MongoDB",
      "ClaudeCode",
      "OpenCode Go",
    ],
  },
  {
    title: "Cloud & Infrastructure",
    skills: ["AWS (EC2, S3)", "Active Directory", "Linux", "Git"],
  },
  {
    title: "Tools & Platforms",
    skills: [
      "VS Code",
      "VirtualBox",
      "GitHub",
      "Cisco Packet Tracer",
      "GNS3",
      "Tmux",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="page page-section"
      aria-labelledby="skills-heading"
    >
      <h2 id="skills-heading" className="page-heading">
        Skills
      </h2>
      <p className="page-subtitle">ls ~/skills</p>

      {categories.map((cat) => (
        <div className="section-block" key={cat.title}>
          <p className="section-title">{cat.title}</p>
          <div className="tag-row">
            {cat.skills.map((s) => (
              <span className="tag" key={s}>
                {s}
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}