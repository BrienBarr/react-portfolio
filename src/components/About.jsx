import "./About.css";

export default function About() {
  return (
    <section
      className="about section container"
      id="about"
      aria-labelledby="about-heading"
    >
      <h2 id="about-heading">About</h2>
      <div className="about-text">
        <p>
          I grew up in Danville, Indiana, and moved to Cypress, Texas, in 2023
          with my wife and our daughters. I studied telecommunications and film
          at Ball State University, trained in audio engineering at the
          Recording Workshop in Ohio, and completed Butler's Executive Coding
          Bootcamp in 2021.
        </p>
        <p>
          Away from work I'm usually with my family and our four dogs, watching
          the Colts, Reds or Pacers, or reading comics, Star Wars and James
          Bond.
        </p>
      </div>
    </section>
  );
}
