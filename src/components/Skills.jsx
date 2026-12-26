import { skills } from "../data/skills.js";
import "./Skills.css";

export default function Skills() {
  return (
    <section className="skills" aria-labelledby="skills-heading">
      <div className="section container">
        <h2 id="skills-heading">Skills</h2>
        <dl className="skills-list">
          {skills.map(({ group, items }) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
