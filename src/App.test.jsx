import { render, screen, within } from "@testing-library/react";
import App from "./App.jsx";

describe("App", () => {
  beforeEach(() => {
    render(<App />);
  });

  test("the headline is the only top-level heading", () => {
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(
      "Full stack developer with a production background"
    );
  });

  test("the intro says what Brien builds", () => {
    expect(
      screen.getByText(
        "I build web apps, interactive experiences, and mobile apps. I started out editing audio and video, and have been making things for the web since 2003."
      )
    ).toBeInTheDocument();
  });

  test("the email link opens a message to Brien", () => {
    expect(screen.getByRole("link", { name: "Email me" })).toHaveAttribute(
      "href",
      "mailto:brien.barr3320@gmail.com"
    );
  });

  test("resume links open the PDF in a new tab", () => {
    const links = screen.getAllByRole("link", { name: /resume/i });
    expect(links.length).toBeGreaterThanOrEqual(2);
    for (const link of links) {
      expect(link.getAttribute("href")).toMatch(/\.pdf$/);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noreferrer");
    }
  });

  test("the phone number is not published", () => {
    expect(document.body.textContent).not.toMatch(/317\D*910\D*6049/);
  });

  test("sections appear in order", () => {
    expect(
      screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)
    ).toEqual([
      "Experience",
      "Selected work",
      "Skills",
      "What I can help with",
      "About",
      "Contact",
    ]);
  });

  test("every in-page link points to a section that exists", () => {
    const anchors = [...document.querySelectorAll('a[href^="#"]')];
    expect(anchors.length).toBeGreaterThanOrEqual(5);
    for (const anchor of anchors) {
      const id = anchor.getAttribute("href").slice(1);
      expect(document.getElementById(id), id).not.toBeNull();
    }
  });

  test("contact links go to Brien's profiles and inbox", () => {
    const contact = within(screen.getByRole("region", { name: "Contact" }));
    expect(contact.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/brien-barr/"
    );
    expect(contact.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/BrienBarr"
    );
    expect(
      contact.getByRole("link", { name: "brien.barr3320@gmail.com" })
    ).toHaveAttribute("href", "mailto:brien.barr3320@gmail.com");
  });

  test("clients can email about a role or project", () => {
    expect(
      screen.getByRole("link", { name: "Email me about a role or project" })
    ).toHaveAttribute("href", "mailto:brien.barr3320@gmail.com");
  });

  test("skills are grouped", () => {
    const skills = within(screen.getByRole("region", { name: "Skills" }));
    expect(skills.getAllByRole("term").map((t) => t.textContent)).toEqual([
      "Languages",
      "Frontend",
      "Backend",
      "Platforms",
      "Tools",
      "Design",
    ]);
    expect(
      skills.getByText("Node.js, NestJS, RESTful APIs, PostgreSQL")
    ).toBeInTheDocument();
  });
});

test("an old About link lands on the About section", () => {
  const scrolledTo = [];
  Element.prototype.scrollIntoView = function () {
    scrolledTo.push(this.id);
  };
  window.history.replaceState(null, "", "#/about");
  render(<App />);
  expect(window.location.hash).toBe("#about");
  expect(scrolledTo).toEqual(["about"]);
  delete Element.prototype.scrollIntoView;
  window.history.replaceState(null, "", "/");
});
