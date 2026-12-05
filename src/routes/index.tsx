import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Clock3, Sparkles, Sprout } from "lucide-react";
import { AppShell, CategoryIcon } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { ExerciseDialog } from "@/components/exercise-dialog";
import { activities, categories, dailyActivity, duration, type Activity } from "@/lib/wellness";
import olive from "@/assets/warmify-olive.asset.json";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Warmify · A better relationship with yourself" },
      {
        name: "description",
        content:
          "Make a little space for yourself with short, guided emotional wellness activities and private mood check-ins.",
      },
      { property: "og:title", content: "Warmify · A better relationship with yourself" },
      {
        property: "og:description",
        content:
          "Short daily activities for mood, self-kindness, perspective and pressure. Your space. Your pace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});
function HomePage() {
  const [selected, setSelected] = useState<Activity | null>(null);
  const [recommended, setRecommended] = useState<Activity | undefined>(
    activities.find((a) => a.id === "ground"),
  );
  useEffect(() => {
    setRecommended(dailyActivity(new Date()));
  }, []);
  return (
    <AppShell>
      <section className="welcome">
        <p className="eyebrow">A little time, just for you</p>
        <h1 className="page-title">A better relationship with yourself.</h1>
        <p className="page-subtitle">
          You don’t have to figure it all out. Start with a small moment.
        </p>
      </section>
      {recommended && (
        <section className="recommendation" aria-label="Today's recommendation">
          <div className="recommendation-copy">
            <p className="eyebrow">
              <Sparkles size={13} /> A small suggestion for today
            </p>
            <h2>{recommended.title}</h2>
            <p>{recommended.intro}</p>
            <div className="recommendation-action">
              <Button onClick={() => setSelected(recommended)}>
                Take a moment <ArrowRight />
              </Button>
              <span className="duration">
                <Clock3 size={12} />
                {duration(recommended.seconds)}
              </span>
            </div>
          </div>
          <img
            className="recommendation-image"
            src={olive.url}
            alt="Olive branches in afternoon sunlight beside a warm plaster wall"
          />
        </section>
      )}
      <section>
        <div className="section-heading">
          <h2>What do you need today?</h2>
          <span>There’s no wrong place to start.</span>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link
              key={category.id}
              to="/activities"
              search={{ category: category.id }}
              className="category-card"
            >
              <CategoryIcon category={category.id} />
              <div>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <p className="category-count">5 activities · 30 sec–5 min</p>
              </div>
              <ArrowRight className="category-arrow" />
            </Link>
          ))}
        </div>
      </section>
      <p className="gentle-note">
        <Sprout size={16} strokeWidth={1.4} /> Small moments count. Even on the ordinary days.
      </p>
      <ExerciseDialog activity={selected} onClose={() => setSelected(null)} />
    </AppShell>
  );
}
