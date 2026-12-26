import { useEffect } from "react";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Experience from "./components/Experience.jsx";
import Header from "./components/Header.jsx";
import Intro from "./components/Intro.jsx";
import Services from "./components/Services.jsx";
import Skills from "./components/Skills.jsx";
import Timeline from "./components/Timeline.jsx";
import Work from "./components/Work.jsx";
import { roles } from "./data/experience.js";
import { installLegacyRoutes } from "./legacyRoutes.js";

export default function App() {
  // Runs after the sections are on the page, so there is something to scroll to.
  useEffect(() => installLegacyRoutes(), []);

  return (
    <>
      <Header />
      <main>
        <Intro />
        <Timeline roles={roles} startYear={2002} endYear={2026} />
        <Experience />
        <Work />
        <Skills />
        <Services />
        <About />
        <Contact />
      </main>
    </>
  );
}
