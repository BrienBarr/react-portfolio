import "./ProjectCard.css";

export default function ProjectCard({ project }) {
  const { projectName, image, description, tech, deployed, repository } =
    project;

  return (
    <article className="project">
      <img
        className="project-image"
        src={`${import.meta.env.BASE_URL}${image}`}
        alt={`Screenshot of ${projectName}`}
        loading="lazy"
      />
      <h3>{projectName}</h3>
      <p className="project-description">{description}</p>
      {tech?.length > 0 && (
        <ul className="project-tech" aria-label="Built with">
          {tech.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      )}
      <p className="project-links">
        {deployed && (
          <a
            href={deployed}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open the app: ${projectName}`}
          >
            Open the app
          </a>
        )}
        <a
          href={repository}
          target="_blank"
          rel="noreferrer"
          aria-label={`View the code: ${projectName}`}
        >
          View the code
        </a>
      </p>
    </article>
  );
}
