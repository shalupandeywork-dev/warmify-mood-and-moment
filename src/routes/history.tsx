import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Leaf } from "lucide-react";
import { AppShell, CategoryIcon } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { useWellness } from "@/components/wellness-provider";
import { activities, moodLabels } from "@/lib/wellness";
export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "Your history · Warmify" },
      {
        name: "description",
        content:
          "A quiet record of the moments you made for yourself. Revisit your activities, mood check-ins and reflections.",
      },
      { property: "og:title", content: "Your history · Warmify" },
      {
        property: "og:description",
        content: "Your private activity history and reflections, without scores or streaks.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HistoryPage,
});
function HistoryPage() {
  const { entries, ready } = useWellness();
  const moods = entries.filter((e) => e.before !== null || e.after !== null).length;
  return (
    <AppShell>
      <p className="eyebrow mb-3">Your moments, at your own pace</p>
      <h1 className="page-title">A little space, remembered.</h1>
      <p className="page-subtitle">
        A record of what you’ve tried, not a measure of how you’re doing.
      </p>
      {!ready ? (
        <p className="page-subtitle" role="status">
          Opening your history…
        </p>
      ) : entries.length === 0 ? (
        <div className="empty-state">
          <span className="category-icon tone-perspective">
            <Leaf />
          </span>
          <h2>Your story starts with a moment.</h2>
          <p>
            When you complete an activity, your check-ins and reflections will be here. No rush.
          </p>
          <Button asChild>
            <Link to="/activities">
              Find an activity <ArrowRight />
            </Link>
          </Button>
        </div>
      ) : (
        <>
          <div className="history-summary">
            <div>
              <strong>{entries.length}</strong>
              <span>moments for yourself</span>
            </div>
            <div>
              <strong>{moods}</strong>
              <span>activities with check-ins</span>
            </div>
          </div>
          <div>
            {entries.map((entry) => {
              const activity = activities.find((a) => a.id === entry.activityId);
              if (!activity) return null;
              return (
                <article className="history-entry" key={entry.id}>
                  <div className="history-entry-top">
                    <CategoryIcon category={activity.category} />
                    <div>
                      <h3>{activity.title}</h3>
                      <div className="history-date">
                        {new Date(entry.completedAt).toLocaleString("en", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                  </div>
                  <p>
                    Before: {entry.before === null ? "Not recorded" : moodLabels[entry.before]}{" "}
                    <ArrowRight className="inline mx-2" size={12} /> After:{" "}
                    {entry.after === null ? "Not recorded" : moodLabels[entry.after]}
                  </p>
                  {entry.reflection && <p>{entry.reflection}</p>}
                </article>
              );
            })}
          </div>
        </>
      )}
    </AppShell>
  );
}
