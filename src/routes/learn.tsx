import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, BookOpen, ChevronDown, ShieldCheck } from "lucide-react";
import { AppShell, CategoryIcon } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { ExerciseDialog } from "@/components/exercise-dialog";
import { activities, type Activity } from "@/lib/wellness";
import { lessons } from "@/lib/wellness-library";

export const Route = createFileRoute("/learn")({
  head: () => ({
    meta: [
      { title: "Learn · Evidence & books · Warmify" },
      {
        name: "description",
        content:
          "Explore the psychology-based self-help approaches and respected books that inform Warmify’s gentle wellness practices.",
      },
      { property: "og:title", content: "Learn · Evidence & books · Warmify" },
      {
        property: "og:description",
        content:
          "Understand reframing, self-compassion, acceptance, learning and small habits without exaggerated promises.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LearnPage,
});
function LearnPage() {
  const [selected, setSelected] = useState<Activity | null>(null);
  return (
    <AppShell>
      <p className="eyebrow section-eyebrow">
        <BookOpen /> Evidence & books
      </p>
      <h1 className="page-title">A little understanding.</h1>
      <p className="page-subtitle">The ideas behind the practices, at your own pace.</p>
      <aside className="trust-note">
        <ShieldCheck />
        <p>
          These evidence-informed tools draw on psychology-based self-help. A book connection is not
          a guarantee of benefit. Warmify supports general emotional wellness; it does not replace
          therapy, counselling or professional support.
        </p>
      </aside>
      <div className="learn-list">
        {lessons.map((lesson) => (
          <article className="learn-item" key={lesson.id}>
            <CategoryIcon category={lesson.category} />
            <div className="learn-body">
              <p className="library-label">{lesson.technique}</p>
              <h2>{lesson.title}</h2>
              <p>{lesson.explanation}</p>
              <div className="book-reference">
                <BookOpen />
                <div>
                  <cite>{lesson.book}</cite>
                  <span>
                    {lesson.author} · {lesson.approach}
                  </span>
                </div>
              </div>
              <details>
                <summary>
                  Why this may help <ChevronDown />
                </summary>
                <div className="learn-detail">
                  <p>{lesson.benefit}</p>
                  <p>{lesson.connection}</p>
                  <Button
                    variant="outline"
                    onClick={() =>
                      setSelected(activities.find((a) => a.id === lesson.activityId) ?? null)
                    }
                  >
                    Try a related activity <ArrowRight />
                  </Button>
                </div>
              </details>
            </div>
          </article>
        ))}
      </div>
      <ExerciseDialog activity={selected} onClose={() => setSelected(null)} />
    </AppShell>
  );
}
