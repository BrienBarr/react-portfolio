import projects from "../projects.json";
import ProjectCard from "./ProjectCard.jsx";
import "./Work.css";

export default function Work() {
  return (
    <section
      className="section container"
      id="work"
      aria-labelledby="work-heading"
    >
      <h2 id="work-heading">Selected work</h2>
      <div className="work-grid">
        {projects.map((project) => (
          <ProjectCard key={project.projectName} project={project} />
        ))}
      </div>
    </section>
  );
}
