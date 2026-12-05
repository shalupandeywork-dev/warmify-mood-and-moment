import { describe, it, expect } from "vitest";
import { activities, categories, dailyActivity, decodeEntries } from "@/lib/wellness";
describe("Warmify rules", () => {
  it.each(categories)("includes five activities for $title", (category) => {
    expect(activities.filter((a) => a.category === category.id)).toHaveLength(5);
  });
  it("keeps all activity durations between thirty seconds and five minutes", () => {
    expect(activities).toHaveLength(20);
    for (const a of activities) {
      expect(a.seconds).toBeGreaterThanOrEqual(30);
      expect(a.seconds).toBeLessThanOrEqual(300);
    }
  });
  it("retains mood entries and reflection in saved completion history", () => {
    const entry = {
      id: "one",
      activityId: "ground",
      completedAt: "2026-12-05T12:00:00Z",
      before: 0,
      after: 3,
      reflection: "I noticed the light.",
    };
    expect(decodeEntries(JSON.stringify([entry]))).toEqual([entry]);
  });
  it("allows both mood check-ins to be skipped", () => {
    const entry = {
      id: "skip",
      activityId: "slow",
      completedAt: "2026-12-05T12:00:00Z",
      before: null,
      after: null,
      reflection: "",
    };
    expect(decodeEntries(JSON.stringify([entry]))).toEqual([entry]);
  });
  it("recovers safely from invalid local data", () => {
    expect(decodeEntries("not json")).toEqual([]);
    expect(decodeEntries(JSON.stringify([{ before: 9 }]))).toEqual([]);
    expect(decodeEntries(null)).toEqual([]);
  });
  it("recommends the same activity for the same day and changes the next day", () => {
    const morning = dailyActivity(new Date(2026, 11, 5, 8));
    expect(dailyActivity(new Date(2026, 11, 5, 20))).toEqual(morning);
    expect(dailyActivity(new Date(2026, 11, 6, 8))).not.toEqual(morning);
  });
});
