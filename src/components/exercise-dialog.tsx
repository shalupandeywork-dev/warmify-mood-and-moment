import { useEffect, useState } from "react";
import { ArrowRight, Check, Frown, Meh, Pause, Play, Smile, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useWellness } from "./wellness-provider";
import { moodLabels, duration, type Activity } from "@/lib/wellness";
const moodIcons = [Frown, Frown, Meh, Smile, Smile];
function MoodPicker({
  selected,
  onChange,
}: {
  selected: number | null;
  onChange: (mood: number) => void;
}) {
  return (
    <div className="mood-options">
      {moodLabels.map((label, index) => {
        const Icon = moodIcons[index] ?? Meh;
        return (
          <Button
            key={label}
            variant={selected === index ? "default" : "outline"}
            className="mood-option"
            aria-pressed={selected === index}
            onClick={() => onChange(index)}
          >
            <Icon />
            {label}
          </Button>
        );
      })}
    </div>
  );
}
export function ExerciseDialog({
  activity,
  onClose,
}: {
  activity: Activity | null;
  onClose: () => void;
}) {
  return (
    <Dialog
      open={activity !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      {activity && <ExerciseSession key={activity.id} activity={activity} onClose={onClose} />}
    </Dialog>
  );
}
function ExerciseSession({ activity, onClose }: { activity: Activity; onClose: () => void }) {
  const { save, storageError } = useWellness();
  const [phase, setPhase] = useState<"before" | "exercise" | "after" | "done">("before");
  const [before, setBefore] = useState<number | null>(null);
  const [after, setAfter] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const [remaining, setRemaining] = useState(activity.seconds);
  const [running, setRunning] = useState(false);
  const [reflection, setReflection] = useState("");
  useEffect(() => {
    if (!running || phase !== "exercise") return;
    const timer = window.setInterval(() => setRemaining((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [running, phase]);
  useEffect(() => {
    if (remaining === 0) setRunning(false);
  }, [remaining]);
  function complete() {
    save({
      id: crypto.randomUUID(),
      activityId: activity.id,
      completedAt: new Date().toISOString(),
      before,
      after,
      reflection: reflection.trim(),
    });
    setPhase("done");
  }
  return (
    <DialogContent className="exercise-dialog">
      <div className="eyebrow">
        {phase === "done"
          ? "A moment for yourself"
          : `${duration(activity.seconds)} · ${phase === "exercise" ? "Guided activity" : "Mood check-in"}`}
      </div>
      <DialogTitle className="exercise-title">
        {phase === "before"
          ? "How are you feeling?"
          : phase === "after"
            ? "How do you feel now?"
            : phase === "done"
              ? "You made a little space."
              : activity.title}
      </DialogTitle>
      <DialogDescription className="exercise-copy">
        {phase === "before"
          ? `Before “${activity.title.toLowerCase()}”, take a moment to notice where you are.`
          : phase === "after"
            ? "There is no right result. Feeling the same is okay, too."
            : phase === "done"
              ? "No need to make this moment bigger than it is. Come back whenever you need."
              : activity.intro}
      </DialogDescription>
      {phase === "before" && (
        <>
          <MoodPicker selected={before} onChange={setBefore} />
          <Button disabled={before === null} onClick={() => setPhase("exercise")}>
            Begin activity <ArrowRight />
          </Button>
          <Button variant="ghost" onClick={() => setPhase("exercise")}>
            Skip check-in
          </Button>
        </>
      )}
      {phase === "exercise" && (
        <>
          <div
            className="step-progress"
            aria-label={`Step ${step + 1} of ${activity.steps.length}`}
          >
            {activity.steps.map((_, i) => (
              <span key={i} className={i <= step ? "filled" : ""} />
            ))}
          </div>
          <p className="eyebrow">
            Step {step + 1} of {activity.steps.length}
          </p>
          <p className="exercise-copy text-foreground">{activity.steps[step]}</p>
          <div className="timer-panel">
            <div>
              <div className="timer-number" role="timer" aria-label="Time remaining">
                {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, "0")}
              </div>
              <span className="text-xs text-muted-foreground">
                {remaining === 0 ? "Take your time. Continue when ready." : "At your own pace"}
              </span>
            </div>
            <Button
              variant="outline"
              size="icon"
              aria-label={running ? "Pause timer" : "Start timer"}
              title={running ? "Pause timer" : "Start timer"}
              disabled={remaining === 0}
              onClick={() => setRunning(!running)}
            >
              {running ? <Pause /> : <Play />}
            </Button>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" disabled={step === 0} onClick={() => setStep(step - 1)}>
              Back
            </Button>
            <Button
              className="flex-1"
              onClick={() => {
                if (step < activity.steps.length - 1) setStep(step + 1);
                else {
                  setRunning(false);
                  setPhase("after");
                }
              }}
            >
              {step === activity.steps.length - 1 ? "Finish activity" : "Continue"} <ArrowRight />
            </Button>
          </div>
          {step < activity.steps.length - 1 && (
            <Button variant="ghost" onClick={() => setStep(step + 1)}>
              Skip this step
            </Button>
          )}
        </>
      )}
      {phase === "after" && (
        <>
          <MoodPicker selected={after} onChange={setAfter} />
          <label htmlFor="reflection" className="text-sm">
            {activity.reflection} <span className="text-muted-foreground">(optional)</span>
          </label>
          <textarea
            id="reflection"
            className="reflection-input"
            placeholder="A thought, a word, or nothing at all…"
            maxLength={3000}
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
          />
          <Button disabled={after === null} onClick={complete}>
            Complete activity <Check />
          </Button>
          <Button variant="ghost" onClick={complete}>
            Skip check-in & complete
          </Button>
        </>
      )}
      {phase === "done" && (
        <>
          <div className="category-icon tone-perspective mx-auto my-4">
            <Check />
          </div>
          <p className="exercise-copy text-center">
            {storageError
              ? "This activity is complete, but your browser could not save it. Your history may not survive a refresh."
              : "Your activity and any check-ins are saved in your history."}
          </p>
          <Button onClick={onClose}>
            Back to my day <Heart />
          </Button>
        </>
      )}
      {phase !== "done" && (
        <Button variant="link" onClick={onClose}>
          Exit activity
        </Button>
      )}
    </DialogContent>
  );
}
