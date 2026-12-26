import { getBarPosition } from "./timelinePosition.js";
import "./Timeline.css";

const TICK_INTERVALS = 4;

export default function Timeline({ roles, startYear, endYear }) {
  const ticks = Array.from({ length: TICK_INTERVALS + 1 }, (_, i) =>
    Math.round(startYear + ((endYear - startYear) * i) / TICK_INTERVALS)
  );

  return (
    <section className="timeline" aria-label="Career timeline">
      <div className="container">
        <div className="timeline-axis" aria-hidden="true">
          {ticks.map((year) => (
            <span key={year}>{year}</span>
          ))}
        </div>
        <ol className="timeline-rows">
          {roles.map((role) => (
            <TimelineRow
              key={role.id}
              role={role}
              position={getBarPosition(role, startYear, endYear)}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

function TimelineRow({ role, position }) {
  const years = `${role.start}–${role.end}`;
  const style = {
    "--bar-color": `var(${role.color})`,
    "--bar-left": `${position.left}%`,
    "--bar-width": `${position.width}%`,
  };

  return (
    <li className="timeline-row" style={style}>
      <span className="timeline-track">{role.track}</span>
      {/* The bar repeats the text below it, so only sighted users get it. */}
      <div className="timeline-lane" aria-hidden="true">
        <span className="timeline-bar" />
        <span className={`timeline-label timeline-label-${position.label}`}>
          {role.title} <span className="timeline-label-years">{years}</span>
        </span>
      </div>
      <p className="timeline-text">
        <strong>{role.title}</strong>
        <span className="timeline-text-comma">, </span>
        <span>
          {role.employer}, {years}
        </span>
      </p>
    </li>
  );
}
