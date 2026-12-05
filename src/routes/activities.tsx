import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Clock3 } from "lucide-react";
import { AppShell, CategoryIcon } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { ExerciseDialog } from "@/components/exercise-dialog";
import { activities, categories, duration, type Activity, type CategoryId } from "@/lib/wellness";
type ActivitySearch = { category?: CategoryId };
export const Route = createFileRoute("/activities")({
  validateSearch: (search: Record<string, unknown>): ActivitySearch => {
    const category = categories.find((c) => c.id === search["category"]);
    return category ? { category: category.id } : {};
  },
  head: () => ({
    meta: [
      { title: "Activities · Warmify" },
      {
        name: "description",
        content:
          "Explore twenty guided activities to shift your mood, ease self-criticism, gain perspective and handle pressure.",
      },
      { property: "og:title", content: "Activities · Warmify" },
      {
        property: "og:description",
        content:
          "Find a short activity for what you need today, from thirty seconds to five minutes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ActivitiesPage,
});
function ActivitiesPage() {
  const { category } = Route.useSearch();
  const navigate = useNavigate({ from: "/activities" });
  const [selected, setSelected] = useState<Activity | null>(null);
  const visible = activities.filter((a) => !category || a.category === category);
  return (
    <AppShell>
      <p className="eyebrow mb-3">A moment that meets you where you are</p>
      <h1 className="page-title">Activities</h1>
      <p className="page-subtitle">A few minutes. A little more room to breathe.</p>
      <div className="filter-bar" aria-label="Activity categories">
        <Button
          variant={!category ? "default" : "outline"}
          aria-pressed={!category}
          onClick={() => navigate({ search: {} })}
        >
          All activities
        </Button>
        {categories.map((c) => (
          <Button
            key={c.id}
            variant={category === c.id ? "default" : "outline"}
            aria-pressed={category === c.id}
            onClick={() => navigate({ search: { category: c.id } })}
          >
            {c.title}
          </Button>
        ))}
      </div>
      <div className="activity-list">
        {visible.map((a) => (
          <article className="activity-card" key={a.id}>
            <CategoryIcon category={a.category} />
            <h3>{a.title}</h3>
            <p>{a.intro}</p>
            <div className="activity-card-footer">
              <span className="duration">
                <Clock3 size={13} />
                {duration(a.seconds)}
              </span>
              <Button
                variant="ghost"
                aria-label={`Start ${a.title}`}
                onClick={() => setSelected(a)}
              >
                Start <ArrowRight />
              </Button>
            </div>
          </article>
        ))}
      </div>
      <ExerciseDialog activity={selected} onClose={() => setSelected(null)} />
    </AppShell>
  );
}
