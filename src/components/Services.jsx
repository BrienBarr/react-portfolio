import { profile } from "../data/profile.js";
import "./Services.css";

export default function Services() {
  return (
    <section className="services" aria-labelledby="services-heading">
      <div className="services-inner container">
        <h2 id="services-heading">What I can help with</h2>
        <div>
          <p>
            Front-end builds, WordPress plugins and web applications, from the
            first conversation through launch and upkeep.
          </p>
          <p className="services-contact">
            <a href={`mailto:${profile.email}`}>
              Email me about a role or project
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
