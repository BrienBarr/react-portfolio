import Experience from "./components/Experience.jsx";
import Header from "./components/Header.jsx";
import Intro from "./components/Intro.jsx";
import Timeline from "./components/Timeline.jsx";
import Work from "./components/Work.jsx";
import { roles } from "./data/experience.js";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Intro />
        <Timeline roles={roles} startYear={2002} endYear={2026} />
        <Experience />
        <Work />
      </main>
    </>
  );
}
