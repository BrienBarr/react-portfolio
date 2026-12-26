import { profile } from "../data/profile.js";
import "./Contact.css";

export default function Contact() {
  return (
    <section
      className="contact"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="section container">
        <h2 id="contact-heading">Contact</h2>
        <p className="contact-email">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
        <ul className="contact-links">
          <li>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
              Resume
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
