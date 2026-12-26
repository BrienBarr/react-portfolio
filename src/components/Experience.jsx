import { employers } from "../data/experience.js";
import "./Experience.css";

export default function Experience() {
  return (
    <section
      className="section container"
      id="experience"
      aria-labelledby="experience-heading"
    >
      <h2 id="experience-heading">Experience</h2>
      {employers.map((employer) => (
        <article className="employer" key={employer.name}>
          <div>
            <h3>{employer.name}</h3>
            <p className="employer-meta">
              {employer.location}, {employer.years}
            </p>
          </div>
          <div>
            <ul className="employer-titles">
              {employer.titles.map(({ title, years }) => (
                <li key={title}>
                  {title} <span>{years}</span>
                </li>
              ))}
            </ul>
            <ul className="employer-highlights">
              {employer.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}
