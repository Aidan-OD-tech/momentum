import Link from "next/link";

// The Momentum wordmark: the Bookmark mark and the name in Newsreader (Margin notes, 2026-12-15).
// The mark is an ink square with a blue-pencil bookmark tucked into its top edge: the place you
// left off. A link home, so every screen has a way back (H-17). Focus shows the token ring.
export function Wordmark() {
  return (
    <Link href="/" aria-label="Momentum, home" className="flex items-center gap-2 rounded-sm font-serif text-heading-m text-text-primary">
      <BookmarkMark />
      Momentum
    </Link>
  );
}

// Drawn on the round 1 logo grid (200 units): a 120-unit rounded square, the bookmark rising 6 units above it.
export function BookmarkMark() {
  return (
    <svg aria-hidden="true" viewBox="37 34 126 126" className="size-logo shrink-0">
      <rect x="40" y="40" width="120" height="120" rx="30" className="fill-action-primary" />
      <path d="M108 34H136V112L122 98L108 112Z" className="fill-accent-pencil" />
    </svg>
  );
}
