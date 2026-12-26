import { render, screen, within } from "@testing-library/react";
import { employers, roles } from "../data/experience.js";
import Experience from "./Experience.jsx";
import Timeline from "./Timeline.jsx";
import { getBarPosition } from "./timelinePosition.js";

describe("getBarPosition", () => {
  test.each([
    [2002, 2003, 0, 4.17, "right"],
    [2003, 2021, 4.17, 75, "inside"],
    [2017, 2021, 62.5, 16.67, "left"],
    [2021, 2026, 79.17, 20.83, "left"],
  ])("%i to %i on a 2002-2026 axis", (start, end, left, width, label) => {
    const position = getBarPosition({ start, end }, 2002, 2026);
    expect(position.left).toBeCloseTo(left, 2);
    expect(position.width).toBeCloseTo(width, 2);
    expect(position.label).toBe(label);
  });
});

describe("Timeline", () => {
  test("lists every role with its employer and years as text", () => {
    render(<Timeline roles={roles} startYear={2002} endYear={2026} />);
    const items = screen.getAllByRole("listitem");
    const expected = [
      ["Assistant audio/video editor", "Bowen Technovation", "2002–2003"],
      ["Website creation and maintenance", "Bowen Technovation", "2003–2021"],
      ["Full stack interactive developer", "Bowen Technovation", "2017–2021"],
      ["Software engineer", "Mediavine", "2021–2026"],
    ];
    expect(items).toHaveLength(expected.length);
    expected.forEach((texts, i) => {
      for (const text of texts) {
        expect(items[i]).toHaveTextContent(text);
      }
    });
  });

  test("separates the title from the employer for screen readers", () => {
    const { container } = render(
      <Timeline roles={roles} startYear={2002} endYear={2026} />
    );
    const texts = container.querySelectorAll(".timeline-text");
    expect(texts[3].textContent).toBe("Software engineer, Mediavine, 2021–2026");
  });

  test("hides the bars and year ticks from assistive technology", () => {
    const { container } = render(
      <Timeline roles={roles} startYear={2002} endYear={2026} />
    );
    const lanes = container.querySelectorAll(".timeline-lane");
    expect(lanes).toHaveLength(4);
    for (const lane of lanes) {
      expect(lane).toHaveAttribute("aria-hidden", "true");
    }
    const axis = container.querySelector(".timeline-axis");
    expect(axis).toHaveAttribute("aria-hidden", "true");
    expect([...axis.querySelectorAll("span")].map((s) => s.textContent)).toEqual(
      ["2002", "2008", "2014", "2020", "2026"]
    );
  });
});

describe("Experience", () => {
  test("shows both employers and all six highlights", () => {
    render(<Experience />);
    const section = screen.getByRole("region", { name: "Experience" });
    expect(section).toHaveAttribute("id", "experience");
    for (const name of ["Mediavine", "Bowen Technovation"]) {
      expect(
        within(section).getByRole("heading", { name, level: 3 })
      ).toBeInTheDocument();
    }
    const highlights = employers.flatMap((e) => e.highlights);
    expect(highlights).toHaveLength(6);
    for (const highlight of highlights) {
      expect(within(section).getByText(highlight)).toBeInTheDocument();
    }
  });
});
