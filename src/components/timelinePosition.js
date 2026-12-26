// Bars narrower than this can't hold their own label.
const MIN_INSIDE_WIDTH = 25;

/** Where a role's bar sits on the axis, as percentages of its width. */
export function getBarPosition({ start, end }, startYear, endYear) {
  const span = endYear - startYear;
  const left = ((start - startYear) / span) * 100;
  const width = ((end - start) / span) * 100;

  let label = "inside";
  if (width < MIN_INSIDE_WIDTH) {
    label = left < 50 ? "right" : "left";
  }

  return { left, width, label };
}
