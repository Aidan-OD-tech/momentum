import Link from "next/link";
import { CheckIcon } from "@/components/icons";
import { PencilCircle } from "@/components/PencilMarks";
import { cn } from "@/lib/utils";

type RailStepProps = {
  number: number;
  label: string;
  state: "done" | "current";
  // The step on screen: aria-current="step". The in-progress step looks current wherever it is.
  onScreen: boolean;
};

// One row in the step rail, linking to that step. Done: check, struck through, tertiary.
// Current (in progress): dot, medium weight, circled in blue pencil (Margin notes). "In progress" is read out when it isn't the step on screen.
export function RailStep({ number, label, state, onScreen }: RailStepProps) {
  const done = state === "done";
  return (
    <li>
      <Link
        href={`/step/${number}`}
        aria-current={onScreen ? "step" : undefined}
        className={cn(
          "flex items-start gap-2 rounded-sm py-1",
          done ? "text-body text-text-tertiary" : "text-body-strong text-text-primary",
        )}
      >
        <span className="flex h-lh w-4 shrink-0 items-center justify-center">
          {done ? <CheckIcon /> : <span className="size-2 rounded-full bg-text-primary" />}
        </span>
        {done ? (
          <span className="line-through">
            <span className="sr-only">Done: </span>
            {number}. {label}
          </span>
        ) : (
          // The loop goes round the title only, so the number stays clear of the pencil, and it
          // wraps a whole block so a two-line title is circled as one.
          <span className="flex gap-3">
            {!onScreen && <span className="sr-only">In progress: </span>}
            <span>{number}.</span>{" "}
            <span className="relative">
              {label}
              <PencilCircle />
            </span>
          </span>
        )}
      </Link>
    </li>
  );
}
