import { profile } from "../data/profile.js";
import "./Header.css";

export default function Header() {
  return (
    <header className="header container" id="top">
      <a className="header-name" href="#top">
        {profile.name}
      </a>
      <nav aria-label="Main">
        <ul className="header-links">
          <li><a href="#work">Work</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#about">About</a></li>
          <li>
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
              Resume
            </a>
          </li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}
