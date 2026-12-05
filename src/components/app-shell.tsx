import { useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  Flower2,
  Home,
  LayoutGrid,
  History,
  ShieldCheck,
  Sun,
  HeartHandshake,
  Compass,
  Mountain,
  Trash2,
  Quote,
  BookOpen,
} from "lucide-react";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
import { useWellness } from "./wellness-provider";
import type { CategoryId } from "@/lib/wellness";
export function CategoryIcon({ category }: { category: CategoryId }) {
  const Icon = { mood: Sun, kindness: HeartHandshake, perspective: Compass, pressure: Mountain }[
    category
  ];
  return (
    <span className={`category-icon tone-${category}`}>
      <Icon />
    </span>
  );
}
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useLocation({ select: (location) => location.pathname });
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [cleared, setCleared] = useState(false);
  const { clear, storageError, entries, favorites } = useWellness();
  return (
    <>
      <header className="app-header">
        <div className="header-inner">
          <Link to="/" className="wordmark">
            <Flower2 className="brand-icon" strokeWidth={1.4} />
            Warmify<span className="text-primary">.</span>
          </Link>
          <Button
            variant="ghost"
            className="header-note"
            aria-label="Privacy and personal data"
            onClick={() => {
              setPrivacyOpen(true);
              setConfirm(false);
              setCleared(false);
            }}
          >
            <ShieldCheck />
            <span>Your space. Your pace.</span>
          </Button>
        </div>
      </header>
      <main className="app-main">
        {storageError && (
          <p role="alert" className="text-sm text-destructive mb-5">
            Your browser can’t save personal data right now. New entries may not survive a refresh.
          </p>
        )}
        {children}
        <footer className="wellness-footer">
          Warmify is for general emotional wellness. It does not replace therapy, counselling or
          professional support.
        </footer>
      </main>
      <nav className="bottom-nav" aria-label="Main navigation">
        <div className="nav-inner">
          {[
            { to: "/" as const, label: "Home", Icon: Home },
            { to: "/activities" as const, label: "Activities", Icon: LayoutGrid },
            { to: "/quotes" as const, label: "Quotes", Icon: Quote },
            { to: "/learn" as const, label: "Learn", Icon: BookOpen },
            { to: "/history" as const, label: "History", Icon: History },
          ].map(({ to, label, Icon }) => (
            <Link
              key={to}
              to={to}
              className={`nav-item ${pathname === to ? "active" : ""}`}
              aria-current={pathname === to ? "page" : undefined}
            >
              <Icon />
              {label}
            </Link>
          ))}
        </div>
      </nav>
      <Dialog open={privacyOpen} onOpenChange={setPrivacyOpen}>
        <DialogContent className="exercise-dialog">
          <ShieldCheck className="text-sage-foreground" />
          <DialogTitle className="exercise-title">A space that stays yours.</DialogTitle>
          <DialogDescription className="exercise-copy">
            Your mood check-ins, reflections, completed activities and favorite quotes are saved
            only in this browser. No account, no cloud storage. Clearing browser data will also
            remove them.
          </DialogDescription>
          {cleared && !storageError ? (
            <p role="status" className="text-sm text-sage-foreground">
              Your saved personal data has been cleared.
            </p>
          ) : confirm ? (
            <>
              <p className="exercise-copy">
                Delete all {entries.length} saved {entries.length === 1 ? "activity" : "activities"}
                and {favorites.length} saved {favorites.length === 1 ? "quote" : "quotes"},
                including mood entries and reflections? This cannot be undone.
              </p>
              <Button
                variant="destructive"
                onClick={() => {
                  clear();
                  setCleared(true);
                  setConfirm(false);
                }}
              >
                <Trash2 />
                Delete my personal data
              </Button>
              <Button variant="outline" onClick={() => setConfirm(false)}>
                Keep my data
              </Button>
            </>
          ) : (
            <Button variant="outline" onClick={() => setConfirm(true)}>
              <Trash2 />
              Clear saved personal data
            </Button>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
