import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Bookmark, Quote } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { useWellness } from "@/components/wellness-provider";
import { quotes, quoteTopics } from "@/lib/wellness-library";

export const Route = createFileRoute("/quotes")({
  head: () => ({
    meta: [
      { title: "Quotes · Warmify" },
      {
        name: "description",
        content:
          "Thoughtful words for self-worth, resilience and perspective. Keep your favorite Warmify reflections privately in your browser.",
      },
      { property: "og:title", content: "Quotes · Warmify" },
      {
        property: "og:description",
        content: "A quiet collection of grounding words, to return to when you need them.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QuotesPage,
});
function QuotesPage() {
  const [topic, setTopic] = useState<string>("All quotes");
  const [savedOnly, setSavedOnly] = useState(false);
  const { favorites, toggleQuote, ready } = useWellness();
  const visible = quotes.filter(
    (q) =>
      (topic === "All quotes" || q.topic === topic) && (!savedOnly || favorites.includes(q.id)),
  );
  return (
    <AppShell>
      <p className="eyebrow section-eyebrow">
        <Quote /> Words to come back to
      </p>
      <div className="page-heading-row">
        <div>
          <h1 className="page-title">A little perspective.</h1>
          <p className="page-subtitle">Thoughtful words. No pressure to feel differently.</p>
        </div>
        <Button
          variant={savedOnly ? "default" : "outline"}
          aria-pressed={savedOnly}
          onClick={() => setSavedOnly(!savedOnly)}
        >
          <Bookmark /> Saved{ready ? ` · ${favorites.length}` : ""}
        </Button>
      </div>
      <div className="filter-bar" aria-label="Quote topics">
        {quoteTopics.map((t) => (
          <Button
            key={t}
            variant={topic === t ? "default" : "outline"}
            aria-pressed={topic === t}
            onClick={() => setTopic(t)}
          >
            {t}
          </Button>
        ))}
      </div>
      {visible.length ? (
        <div className="quote-grid">
          {visible.map((q) => {
            const saved = favorites.includes(q.id);
            return (
              <article className="quote-card" key={q.id}>
                <div className="quote-top">
                  <span className="library-label">{q.topic}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={!ready}
                    aria-label={`${saved ? "Unsave" : "Save"} quote: ${q.text}`}
                    aria-pressed={saved}
                    title={saved ? "Remove from saved quotes" : "Save quote"}
                    onClick={() => toggleQuote(q.id)}
                  >
                    <Bookmark className={saved ? "fill-primary text-primary" : ""} />
                  </Button>
                </div>
                <Quote className="quote-mark" strokeWidth={1.3} />
                <blockquote>{q.text}</blockquote>
                <p className="quote-credit">Warmify reflections</p>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <span className="category-icon tone-perspective">
            <Bookmark />
          </span>
          <h2>No saved quotes here yet.</h2>
          <Button
            variant="outline"
            className="mt-6"
            onClick={() => {
              setSavedOnly(false);
              setTopic("All quotes");
            }}
          >
            Browse all quotes
          </Button>
        </div>
      )}
    </AppShell>
  );
}
