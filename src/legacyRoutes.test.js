import { installLegacyRoutes, legacySection } from "./legacyRoutes.js";

describe("legacySection", () => {
  test.each([
    ["#/", "top"],
    ["#/about", "about"],
    ["#/portfolio", "work"],
    ["#work", null],
    ["#/other", null],
    ["#/toString", null],
    ["", null],
  ])("%j maps to %j", (hash, section) => {
    expect(legacySection(hash)).toBe(section);
  });
});

describe("installLegacyRoutes", () => {
  let scrolledTo;
  let cleanup;

  beforeEach(() => {
    scrolledTo = [];
    document.body.innerHTML = '<div id="about"></div><div id="work"></div>';
    // jsdom has no layout, so it doesn't implement scrolling.
    Element.prototype.scrollIntoView = function () {
      scrolledTo.push(this.id);
    };
  });

  afterEach(() => {
    cleanup?.();
    delete Element.prototype.scrollIntoView;
    window.history.replaceState(null, "", "/");
  });

  function visit(hash) {
    window.history.replaceState(null, "", hash);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }

  test("redirects an old link on first load", () => {
    window.history.replaceState(null, "", "#/portfolio");
    cleanup = installLegacyRoutes();
    expect(window.location.hash).toBe("#work");
    expect(scrolledTo).toEqual(["work"]);
  });

  test("redirects an old link opened later without adding history", () => {
    cleanup = installLegacyRoutes();
    const entries = window.history.length;
    visit("#/about");
    expect(window.location.hash).toBe("#about");
    expect(scrolledTo).toEqual(["about"]);
    expect(window.history.length).toBe(entries);
  });

  test("scrolls to a current section link on first load", () => {
    window.history.replaceState(null, "", "#work");
    cleanup = installLegacyRoutes();
    expect(window.location.hash).toBe("#work");
    expect(scrolledTo).toEqual(["work"]);
  });

  test.each(["reload", "back_forward"])(
    "leaves the scroll position to the browser on %s",
    (type) => {
      window.performance.getEntriesByType = () => [{ type }];
      window.history.replaceState(null, "", "#work");
      cleanup = installLegacyRoutes();
      delete window.performance.getEntriesByType;
      expect(scrolledTo).toEqual([]);
    }
  );

  test("leaves other hashes alone", () => {
    cleanup = installLegacyRoutes();
    visit("#/other");
    expect(window.location.hash).toBe("#/other");
    expect(scrolledTo).toEqual([]);
  });

  test("stops listening after cleanup", () => {
    installLegacyRoutes()();
    visit("#/about");
    expect(window.location.hash).toBe("#/about");
  });
});
