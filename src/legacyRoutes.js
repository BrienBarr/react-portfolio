// The site used to be three hash-routed pages. Links to them may still be out
// there on resumes and profiles, so send each one to its section.
const SECTIONS = new Map([
  ["#/", "top"],
  ["#/about", "about"],
  ["#/portfolio", "work"],
]);

export function legacySection(hash) {
  return SECTIONS.get(hash) ?? null;
}

function isRestoringScroll(win) {
  const [entry] = win.performance.getEntriesByType?.("navigation") ?? [];
  return entry?.type === "reload" || entry?.type === "back_forward";
}

/** Redirects old links now and on later hash changes. Returns a cleanup. */
export function installLegacyRoutes(win = window) {
  function scrollTo(id) {
    win.document.getElementById(id)?.scrollIntoView();
  }

  function redirect() {
    const section = legacySection(win.location.hash);
    if (!section) return;
    win.history.replaceState(null, "", `#${section}`);
    scrollTo(section);
  }

  // The browser looks for the section before React has drawn it, so links
  // straight to a section need a scroll on first load too. On reload and
  // back/forward the browser restores the reader's place, so leave it.
  if (!isRestoringScroll(win)) {
    scrollTo(win.location.hash.slice(1));
  }
  redirect();
  win.addEventListener("hashchange", redirect);
  return () => win.removeEventListener("hashchange", redirect);
}
