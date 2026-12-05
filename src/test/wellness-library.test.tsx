import { beforeEach, describe, expect, it } from "vitest";
import { act, renderHook, waitFor } from "@testing-library/react";
import { WellnessProvider, useWellness } from "@/components/wellness-provider";
import { decodeFavorites, FAVORITES_KEY, lessons, toggleFavorite } from "@/lib/wellness-library";
import { STORAGE_KEY } from "@/lib/wellness";

describe("Quotes and learning", () => {
  beforeEach(() => localStorage.clear());
  it("saves and removes a quote without duplicates", () => {
    expect(toggleFavorite([], "worth")).toEqual(["worth"]);
    expect(toggleFavorite(["worth"], "worth")).toEqual([]);
    expect(decodeFavorites('["worth","worth","invalid"]')).toEqual(["worth"]);
    expect(decodeFavorites("broken")).toEqual([]);
  });
  it("persists favorites locally and restores them after remounting", async () => {
    const first = renderHook(() => useWellness(), { wrapper: WellnessProvider });
    await waitFor(() => expect(first.result.current.ready).toBe(true));
    act(() => first.result.current.toggleQuote("worth"));
    expect(localStorage.getItem(FAVORITES_KEY)).toBe('["worth"]');
    first.unmount();
    const second = renderHook(() => useWellness(), { wrapper: WellnessProvider });
    await waitFor(() => expect(second.result.current.favorites).toEqual(["worth"]));
  });
  it("clears saved quotes together with activity history", async () => {
    const entry = {
      id: "one",
      activityId: "ground",
      completedAt: "2026-12-05T12:00:00Z",
      before: 0,
      after: 3,
      reflection: "A moment",
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify([entry]));
    localStorage.setItem(FAVORITES_KEY, '["worth"]');
    const hook = renderHook(() => useWellness(), { wrapper: WellnessProvider });
    await waitFor(() => expect(hook.result.current.entries).toEqual([entry]));
    act(() => hook.result.current.clear());
    expect(hook.result.current.entries).toEqual([]);
    expect(hook.result.current.favorites).toEqual([]);
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
    expect(localStorage.getItem(FAVORITES_KEY)).toBeNull();
  });
  it("includes the five requested book and author connections", () => {
    expect(lessons.map(({ book, author }) => [book, author])).toEqual([
      ["Feeling Good", "David D. Burns"],
      ["Self-Compassion", "Kristin Neff"],
      ["The Confidence Gap", "Russ Harris"],
      ["Mindset", "Carol S. Dweck"],
      ["Atomic Habits", "James Clear"],
    ]);
  });
});
