import { render, screen, within } from "@testing-library/react";
import projects from "../projects.json";
import ProjectCard from "./ProjectCard.jsx";
import Work from "./Work.jsx";

const project = {
  projectName: "Employee Directory",
  image: "assets/images/employee-directory.png",
  description: "Filter a staff list.",
  repository: "https://github.com/BrienBarr/employee-directory",
  deployed: "https://brienbarr.github.io/employee-directory/",
  tech: ["React", "JavaScript"],
};

test("links to the app and the code, naming the project", () => {
  render(<ProjectCard project={project} />);
  expect(
    screen.getByRole("link", { name: "Open the app: Employee Directory" })
  ).toHaveAttribute("href", project.deployed);
  expect(
    screen.getByRole("link", { name: "View the code: Employee Directory" })
  ).toHaveAttribute("href", project.repository);
});

test("shows the description, technologies and screenshot", () => {
  render(<ProjectCard project={project} />);
  expect(screen.getByText("Filter a staff list.")).toBeInTheDocument();
  expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual([
    "React",
    "JavaScript",
  ]);
  expect(screen.getByRole("img")).toHaveAttribute(
    "src",
    `${import.meta.env.BASE_URL}assets/images/employee-directory.png`
  );
});

test("leaves out the app link when the project is not deployed", () => {
  render(<ProjectCard project={{ ...project, deployed: undefined }} />);
  expect(screen.getAllByRole("link")).toHaveLength(1);
  expect(screen.queryByText(/open the app/i)).not.toBeInTheDocument();
});

test("leaves out the technology list when there is none", () => {
  const { rerender } = render(
    <ProjectCard project={{ ...project, tech: undefined }} />
  );
  expect(screen.queryByRole("list")).not.toBeInTheDocument();
  rerender(<ProjectCard project={{ ...project, tech: [] }} />);
  expect(screen.queryByRole("list")).not.toBeInTheDocument();
});

test("the work section shows every project", () => {
  render(<Work />);
  const section = screen.getByRole("region", { name: "Selected work" });
  expect(section).toHaveAttribute("id", "work");
  expect(
    within(section)
      .getAllByRole("heading", { level: 3 })
      .map((h) => h.textContent)
  ).toEqual(projects.map((p) => p.projectName));
});
