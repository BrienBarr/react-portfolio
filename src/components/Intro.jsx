import headshot from "../assets/images/headshot.jpg";
import { profile } from "../data/profile.js";
import "./Intro.css";

export default function Intro() {
  return (
    <section className="intro container">
      <div>
        <h1>{profile.headline}</h1>
        <p className="intro-text">{profile.intro}</p>
        <div className="intro-actions">
          <a
            className="button"
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
          >
            Read my resume
          </a>
          <a href={`mailto:${profile.email}`}>Email me</a>
        </div>
      </div>
      <img
        className="intro-photo"
        src={headshot}
        width="200"
        height="200"
        alt="Brien Barr smiling and holding a comic book mug"
      />
    </section>
  );
}
