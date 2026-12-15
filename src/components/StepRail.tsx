"use client";

import { Progress } from "@/components/Progress";
import { RailStep } from "@/components/RailStep";
import { usePanel } from "@/components/SidePanel";
import { Button } from "@/components/ui/button";
import { formatDeadline } from "@/lib/format";
import { countDoneSteps } from "@/lib/step-state";
import type { Assignment } from "@/lib/types";

type StepRailProps = {
  assignment: Assignment;
  // The step on screen.
  currentNumber: number;
};

// The left rail on the working step: progress, the done steps, the one on screen and the one in progress
// (so a done step opened from the rail still shows the way back, H-17), two panel links, the due line.
export function StepRail({ assignment, currentNumber }: StepRailProps) {
  const { openPanel } = usePanel();
  const due = assignment.deadline ? formatDeadline(assignment.deadline) : null;
  const rows = assignment.steps
    .map((step, index) => ({ step, number: index + 1 }))
    .filter(({ step, number }) => step.status !== "upcoming" || number === currentNumber);

  return (
    <nav aria-label="Your steps" className="flex w-full flex-col gap-6 wide:mr-8 wide:w-rail wide:shrink-0 wide:pt-step-top">
      <Progress done={countDoneSteps(assignment)} total={assignment.steps.length} labelPosition="above" />
      <ol className="flex flex-col gap-1">
        {rows.map(({ step, number }) => (
          <RailStep
            key={step.id}
            number={number}
            label={step.title}
            state={step.status === "done" ? "done" : "current"}
            onScreen={number === currentNumber}
          />
        ))}
      </ol>
      <div className="flex flex-col items-start">
        <Button variant="tertiary" onClick={() => openPanel("plan")}>
          View full plan
        </Button>
        <Button variant="tertiary" onClick={() => openPanel("brief")}>
          Original brief
        </Button>
      </div>
      {due && <p className="text-caption text-text-tertiary">Due {due}</p>}
    </nav>
  );
}
