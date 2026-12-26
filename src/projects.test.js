import { readdirSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import projects from "./projects.json";

// Compares against a directory listing because macOS ignores letter case
// when opening files, but GitHub Pages does not.
function existsWithExactCase(path) {
  return readdirSync(dirname(path)).includes(basename(path));
}

test("the image check is case-sensitive", () => {
  expect(existsWithExactCase("public/assets/images/proj1.png")).toBe(true);
  expect(existsWithExactCase("public/assets/images/Proj1.PNG")).toBe(false);
});

test("project names are unique", () => {
  const names = projects.map((p) => p.projectName);
  expect(new Set(names).size).toBe(names.length);
});

describe.each(projects)("$projectName", (project) => {
  test("has every required field", () => {
    for (const field of ["projectName", "image", "description", "repository"]) {
      expect(project[field], field).toEqual(expect.any(String));
      expect(project[field].trim(), field).not.toBe("");
    }
  });

  test("points to an image that exists in public/", () => {
    expect(project.image).not.toMatch(/^[./]/);
    expect(existsWithExactCase(join("public", project.image))).toBe(true);
  });
});
