"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AssignmentRow } from "@/components/AssignmentRow";
import { CheckIcon, ChevronIcon, SavedCheckIcon } from "@/components/icons";
import { usePanel } from "@/components/SidePanel";
import { TopBar } from "@/components/TopBar";
import { Button } from "@/components/ui/button";
import { UpNextCard } from "@/components/UpNextCard";
import { readBriefDrafts } from "@/lib/brief-drafts";
import { useBuildQueue } from "@/lib/build-queue";
import { currentStatusLine, finishedStatusLine, openPath } from "@/lib/home-list";
import { useMomentumData } from "@/lib/momentum-store";
import { currentAssignments, deadlinePassed, finishedAssignments, hasDeadline, upNextAssignment } from "@/lib/priority";
import type { Assignment } from "@/lib/types";
import { useFocusHeading } from "@/lib/use-focus-heading";
import { cn } from "@/lib/utils";

// "/" once there is at least one assignment (M7-1): Up next, then the plans ready to review, then the
// other started assignments, then the finished ones. The order comes only from src/lib/priority.ts.
// Every screen after this one works on the open assignment, so each button opens its assignment first.
export function HomeListScreen() {
  const { data, saveStatus, progressSaved, justFinishedId, act } = useMomentumData();
  const { openPanel } = usePanel();
  const queue = useBuildQueue();
  const router = useRouter();
  const headingRef = useFocusHeading<HTMLHeadingElement>();
  // Collapsed on every visit; not stored.
  const [finishedOpen, setFinishedOpen] = useState(false);

  const now = new Date();
  const current = currentAssignments(data.assignments);
  const upNext = upNextAssignment(current);
  const rest = current.filter((assignment) => assignment !== upNext);
  // Filtering keeps the priority order within each group. Plans not started yet have their own group.
  const toReview = rest.filter((assignment) => assignment.status === "review");
  const started = rest.filter((assignment) => assignment.status !== "review");
  const dated = started.filter(hasDeadline);
  const undated = started.filter((assignment) => !hasDeadline(assignment));
  const finished = finishedAssignments(data.assignments);
  const justFinished = data.assignments.find((assignment) => assignment.id === justFinishedId);
  // Briefs kept as drafts but not built: after Error 02 or 03, Stop, a 429 or a reload mid-queue
  // (M7c risk review, finding 1). Shown only when no queue is running, which has its own line.
  const unbuilt = readBriefDrafts(data).filter((draft) => draft.text.trim()).length;

  function go(assignment: Assignment, path: string) {
    act({ type: "openAssignment", id: assignment.id });
    router.push(path);
  }

  const addAssignments = (variant: "primary" | "secondary") => (
    <Button variant={variant} onClick={() => router.push("/new")}>
      Add assignments
    </Button>
  );

  const currentRow = (assignment: Assignment) => (
    <AssignmentRow
      key={assignment.id}
      assignment={assignment}
      status={currentStatusLine(assignment, now)}
      deadlinePassed={deadlinePassed(assignment, now)}
      actionLabel={assignment.status === "review" ? "Review plan" : "Open"}
      onAction={() => go(assignment, openPath(assignment))}
    />
  );

  return (
    <>
      <TopBar mode="home" saveStatus={saveStatus} />
      <main className="mx-auto flex w-full max-w-home flex-col gap-8 px-4 pt-12 pb-16">
        {queue.running && (
          // A week's plans are still being built (M7c). Back to the building screen.
          <Link href="/new" className="flex h-button-text items-center self-start rounded-sm text-link text-text-primary">
            Building plans: {queue.items.filter((item) => item.state === "ready").length} of {queue.items.length} ready
          </Link>
        )}
        {!queue.running && unbuilt > 0 && (
          // Wording approved by Aidan (M7c risk review).
          <Link href="/new" className="flex h-button-text items-center self-start rounded-sm text-link text-text-primary">
            {unbuilt} {unbuilt === 1 ? "brief" : "briefs"} not built yet
          </Link>
        )}
        {progressSaved && saveStatus !== "failed" && (
          <p role="status" className="flex items-center gap-2 text-caption text-text-secondary">
            <SavedCheckIcon />
            Progress saved
          </p>
        )}
        {justFinished && saveStatus !== "failed" && (
          // Keeps the R3 02 honesty copy now that the completed home is gone.
          <p role="status" className="flex items-start gap-2 text-body text-text-secondary">
            <span className="flex h-lh items-center text-text-primary">
              <CheckIcon />
            </span>
            {justFinished.title}: all steps done. Your plan and final check are kept in this browser. Submission happens in
            Turnitin. Momentum doesn’t submit or track it.
          </p>
        )}

        {/* From 600 px the button sits beside the h1 with the intro below both; narrower, the intro
            stays under the h1 and the button comes after it (M7d compose C1). Tab order is the same. */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <h1 ref={headingRef} tabIndex={-1} className="text-display text-text-primary focus-visible:shadow-none">
            Your assignments
          </h1>
          <p className="order-1 basis-full text-body text-text-secondary sm:order-2">
            Soonest deadline first. Time left adds up the estimates for steps you haven’t finished, so it’s approximate.
          </p>
          {/* With nothing in progress, the empty state's Primary button is the only one. */}
          {upNext && <div className="order-2 pt-2 sm:order-1 sm:pt-0">{addAssignments("secondary")}</div>}
        </div>

        {upNext ? (
          <Group id="up-next" heading="Up next">
            <UpNextCard
              assignment={upNext}
              deadlinePassed={deadlinePassed(upNext, now)}
              onGo={(path) => go(upNext, path)}
              onViewPlan={() => {
                act({ type: "openAssignment", id: upNext.id });
                openPanel("plan");
              }}
            />
          </Group>
        ) : (
          <div className="flex flex-col items-start gap-4">
            <p className="text-body-l text-text-primary">Nothing in progress.</p>
            {addAssignments("primary")}
          </div>
        )}

        {toReview.length > 0 && (
          <Group id="ready-to-review" heading="Ready to review">
            <ul role="list" className="border-b border-border-default">
              {toReview.map(currentRow)}
            </ul>
          </Group>
        )}

        {dated.length > 0 && (
          <Group id="after-that" heading="After that">
            <ul role="list" className="border-b border-border-default">
              {dated.map(currentRow)}
            </ul>
          </Group>
        )}

        {undated.length > 0 && (
          <Group id="no-deadline" heading="No deadline">
            <ul role="list" className="border-b border-border-default">
              {undated.map(currentRow)}
            </ul>
          </Group>
        )}

        {finished.length > 0 && (
          <section aria-labelledby="finished" className="flex flex-col gap-3">
            <h2 id="finished" className="text-label text-text-secondary">
              <button
                type="button"
                aria-expanded={finishedOpen}
                aria-controls="finished-list"
                onClick={() => setFinishedOpen((open) => !open)}
                className="flex h-button-text items-center gap-2 rounded-sm text-text-secondary hover:text-text-primary"
              >
                {/* The chevron points down; turned a quarter it points right, while collapsed. */}
                <ChevronIcon className={cn("motion-safe:transition-transform", !finishedOpen && "-rotate-90")} />
                Finished ({finished.length}) · kept in this browser
              </button>
            </h2>
            <ul id="finished-list" role="list" hidden={!finishedOpen} className="border-b border-border-default">
              {finished.map((assignment) => (
                <AssignmentRow
                  key={assignment.id}
                  assignment={assignment}
                  status={finishedStatusLine(assignment)}
                  actionLabel="Review"
                  onAction={() => go(assignment, "/review")}
                />
              ))}
            </ul>
          </section>
        )}
      </main>
    </>
  );
}

// A labeled group of the list: a small h2 in the Label style, then its content.
function Group({ id, heading, children }: { id: string; heading: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3">
      <h2 id={id} className="text-label text-text-secondary">
        {heading}
      </h2>
      {children}
    </section>
  );
}
