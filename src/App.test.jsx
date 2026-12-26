import { render, screen } from "@testing-library/react";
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
});
