import { describe, expect, it } from "vitest";
import { cn } from "@/lib/utils";

describe("cn utility", () => {
  it("merges class names and ignores falsy values", () => {
    expect(cn("flex", false && "hidden", undefined, "items-center")).toBe(
      "flex items-center"
    );
  });

  it("resolves conflicting Tailwind classes using the last value", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
  });
});
