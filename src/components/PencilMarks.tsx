// Blue-pencil marks (Margin notes, 2026-12-15): a tutor's pencil on the page. All decorative and
// aria-hidden; the text beside them always carries the meaning. Every mark uses the same stroke.
// pathLength="1" lets the draw-on animation (animate-pencil in globals.css) work for any path length.

const stroke = "fill-none stroke-accent-pencil";

// The tick on step complete and the final check. Draws itself once; under reduced motion it is just there.
export function PencilTick() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8">
      <path
        d="M5 17.5C7.5 19 10 21.5 12.5 25.5C16 17 21 10.5 28 5"
        pathLength={1}
        strokeDasharray={1}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`${stroke} animate-pencil motion-reduce:animate-none`}
      />
    </svg>
  );
}

// A loose pencil loop round its parent (which must be `relative`): the step in progress in the rail.
// It stretches to the label, keeping the stroke the same width at any size, and hugs the corners so a
// title that wraps to two or three lines still sits inside it.
export function PencilCircle() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute -inset-y-2 -right-3 -left-2">
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="size-full overflow-visible">
        <path
          d="M10 6C30 2 78 2 93 5C98 6 99 11 99 20C99 30 98 35 91 37C70 39 26 39 8 36C3 35 1 30 1 20C1 11 3 6 18 4"
          vectorEffect="non-scaling-stroke"
          strokeWidth={1.5}
          strokeLinecap="round"
          className={stroke}
        />
      </svg>
    </span>
  );
}
