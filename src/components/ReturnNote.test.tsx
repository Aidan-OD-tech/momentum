import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ReturnNote } from "@/components/ReturnNote";

describe("ReturnNote", () => {
  it("labels the working-step note “You stopped here” and shows the student's words as written", () => {
    render(<ReturnNote note="Halfway through the method section" savedAt={null} variant="shown" onHide={() => {}} />);
    expect(screen.getByText("You stopped here")).toBeInTheDocument();
    expect(screen.getByText("Halfway through the method section")).toBeInTheDocument();
  });

  it("keeps “Your note” on home and in review", () => {
    render(<ReturnNote note="Outline done" savedAt={null} variant="static" />);
    expect(screen.getByText("Your note")).toBeInTheDocument();
  });
});
