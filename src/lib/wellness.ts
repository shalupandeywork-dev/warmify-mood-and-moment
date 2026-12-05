export type CategoryId = "mood" | "kindness" | "perspective" | "pressure";
export type Activity = {
  id: string;
  category: CategoryId;
  title: string;
  seconds: number;
  intro: string;
  steps: string[];
  reflection: string;
};
export const categories = [
  {
    id: "mood",
    title: "Shift my mood",
    description: "A small change for how you feel.",
    label: "Make a little room",
    icon: "sun",
  },
  {
    id: "kindness",
    title: "Ease self-criticism",
    description: "Find a fairer way to talk to yourself.",
    label: "Soften your inner voice",
    icon: "heart",
  },
  {
    id: "perspective",
    title: "Gain perspective",
    description: "Step back. See a little more clearly.",
    label: "See the bigger picture",
    icon: "leaf",
  },
  {
    id: "pressure",
    title: "Handle pressure",
    description: "Take the next step, not every step.",
    label: "Find your footing",
    icon: "mountain",
  },
] as const;
function activity(
  id: string,
  category: CategoryId,
  title: string,
  seconds: number,
  intro: string,
  steps: string[],
  reflection: string,
): Activity {
  return { id, category, title, seconds, intro, steps, reflection };
}
export const activities: Activity[] = [
  activity(
    "surroundings",
    "mood",
    "Change your surroundings",
    120,
    "A different setting can interrupt a familiar loop. You don’t need to go far.",
    [
      "Notice the space you are in. Is there one small thing you could change?",
      "Move to a window, step outside if it’s safe, or simply sit somewhere different.",
      "Look for one detail you hadn’t noticed. Let your attention rest there for a few breaths.",
    ],
    "What felt different in this space?",
  ),
  activity(
    "move",
    "mood",
    "Move a little",
    180,
    "Movement doesn’t need to be a workout. Choose what feels comfortable for your body.",
    [
      "Relax your hands and gently roll your shoulders, or choose a seated movement.",
      "Stand, stretch or walk slowly if that is comfortable. Notice the sensation rather than the pace.",
      "Pause and feel the support beneath you. You can stop at any point.",
    ],
    "What did you notice in your body?",
  ),
  activity(
    "song",
    "mood",
    "Listen to a favourite song",
    300,
    "Choose a familiar song that fits what you need right now. It doesn’t have to be upbeat.",
    [
      "Put on a favourite song in your own music app, or remember a familiar melody.",
      "Listen for one instrument, a rhythm or a line. Gently come back to it when your mind wanders.",
      "When you’re ready, notice whether anything has shifted. It is fine if it hasn’t.",
    ],
    "What did the music make room for?",
  ),
  activity(
    "ground",
    "mood",
    "Ground yourself in the present",
    120,
    "Come back to what is here, without needing to change how you feel.",
    [
      "Feel your feet on the floor, or the chair supporting you. Let your breathing stay natural.",
      "Name three things you can see, two sounds you can hear and one physical sensation.",
      "Choose one of those details. Give it your attention for a few moments.",
    ],
    "What helped you feel a little more present?",
  ),
  activity(
    "enjoy",
    "mood",
    "Do something you enjoy",
    300,
    "You don’t have to earn a pleasant moment.",
    [
      "Choose something small: make a drink, doodle, read a page or look after a plant.",
      "Give that activity a few minutes, without trying to make it productive.",
      "Notice any comfort or interest. A neutral experience counts, too.",
    ],
    "What small thing would you like to make room for again?",
  ),
  activity(
    "tone",
    "kindness",
    "Check the tone",
    120,
    "The way you speak to yourself matters, even when there is something you want to change.",
    [
      "Recall a recent self-critical thought. Notice its tone, not just its message.",
      "Would you use that tone with someone you respect? What would you say instead?",
      "Try a more balanced sentence: “This was difficult. I can look at what happened without attacking myself.”",
    ],
    "What would a fairer version of that thought sound like?",
  ),
  activity(
    "fact",
    "kindness",
    "Separate fact from judgment",
    180,
    "A judgment can feel like a fact. Give yourself a moment to separate them.",
    [
      "Choose one thought that has been bothering you, such as “I always mess things up.”",
      "Describe only what a camera could have observed. Keep out labels, “always” and “never.”",
      "Compare the event with the story you added. What is true, and what is an interpretation?",
    ],
    "What happened, without the judgment?",
  ),
  activity(
    "response",
    "kindness",
    "Consider a different response",
    120,
    "You can take a mistake seriously without being harsh with yourself.",
    [
      "Bring to mind a moment you wish had gone differently.",
      "Imagine someone you care about had the same experience. What would be an honest, useful response?",
      "Offer yourself that same response. You don’t have to believe it completely to try it.",
    ],
    "What response feels both honest and kind?",
  ),
  activity(
    "performance",
    "kindness",
    "More than your performance",
    180,
    "A result tells you something about a moment, not everything about you.",
    [
      "Notice a result you have been treating as a verdict on your worth.",
      "Name two qualities, relationships or interests that exist outside that result.",
      "Hold both truths: you may care about doing well, and you are more than how you did.",
    ],
    "What matters about you beyond your performance?",
  ),
  activity(
    "right",
    "kindness",
    "Notice what went right",
    60,
    "A balanced view includes what worked, not just what didn’t.",
    [
      "Think about something you did today or recently.",
      "Find one specific thing you handled reasonably: showing up, asking a question or taking a pause.",
      "Acknowledge the action without needing to turn it into a big achievement.",
    ],
    "What deserves a little acknowledgment?",
  ),
  activity(
    "context",
    "perspective",
    "The missing context",
    180,
    "Comparisons often put your whole experience beside a small part of someone else’s.",
    [
      "Notice a comparison that has been taking up space.",
      "Name what you know, then what you cannot see: their support, trade-offs, timing or difficulties.",
      "Ask whether this comparison gives you useful information or only a harsher story.",
    ],
    "What context might be missing?",
  ),
  activity(
    "progress",
    "perspective",
    "Recognise personal progress",
    180,
    "Progress can be quiet, uneven and easy to overlook.",
    [
      "Think back to a situation that used to feel harder.",
      "Notice one thing you understand, handle or recover from differently now.",
      "Let that change stand on its own, without measuring it against someone else.",
    ],
    "What has changed for you over time?",
  ),
  activity(
    "priorities",
    "perspective",
    "Revisit your priorities",
    180,
    "You don’t have to want the same things as everyone around you.",
    [
      "Notice something you feel you “should” be pursuing.",
      "Ask yourself what matters underneath it: connection, stability, curiosity, rest or something else.",
      "Choose one small action that fits your own priority, rather than someone else’s timeline.",
    ],
    "What matters to you right now?",
  ),
  activity(
    "control",
    "perspective",
    "Focus on what you can control",
    120,
    "Not everything is yours to solve. Find the part you can influence.",
    [
      "Bring to mind a concern. Notice which parts depend on other people or uncertainty.",
      "Identify one part you can influence: your preparation, a request, a boundary or your next action.",
      "Choose a small step. You can leave the other parts unresolved for now.",
    ],
    "What is one thing within your influence?",
  ),
  activity(
    "disconnect",
    "perspective",
    "Disconnect briefly",
    300,
    "A little distance from other people’s updates can make room for your own experience.",
    [
      "Close or silence a feed that has been pulling you into comparison.",
      "Put your phone down if you can. Rest your eyes on your surroundings for a few minutes.",
      "Notice what you need before deciding whether to return. There is no obligation to stay offline.",
    ],
    "What do you need more of, or less of, right now?",
  ),
  activity(
    "slow",
    "pressure",
    "Slow your response",
    30,
    "A pause can give you a little more choice about what happens next.",
    [
      "Let your shoulders settle. Take one comfortable, natural breath.",
      "Name the feeling: “I’m noticing pressure,” or use words that fit you.",
      "Before responding, ask: “What would be useful next?” You don’t have to decide everything.",
    ],
    "What becomes possible when you pause?",
  ),
  activity(
    "next",
    "pressure",
    "Focus on the next action",
    120,
    "You only need to identify the next workable step.",
    [
      "Name the task or situation that feels too big.",
      "Break off one small action you could start: open a document, write a sentence or ask a question.",
      "Make the action specific and manageable. Let the rest wait while you begin.",
    ],
    "What is your next small action?",
  ),
  activity(
    "feedback",
    "pressure",
    "Process feedback",
    180,
    "Feedback is information to consider, not a complete definition of you.",
    [
      "Recall the feedback as accurately as you can, without adding what you think it means about you.",
      "Separate useful specifics from vague judgments. Consider whether the source understands the situation.",
      "Choose one point to act on, clarify or set aside. You can return to it when you feel less activated.",
    ],
    "Which part of the feedback is useful to you?",
  ),
  activity(
    "assumptions",
    "pressure",
    "Test your assumptions",
    180,
    "When the stakes feel high, your mind may fill in gaps with a worst-case story.",
    [
      "Name the prediction you are making. Try “I’m predicting that…” instead of stating it as a fact.",
      "Look for evidence for and against it. What else could reasonably happen?",
      "Identify how you might respond if things are imperfect. Uncertainty does not mean you have no options.",
    ],
    "What is a more balanced prediction?",
  ),
  activity(
    "seen",
    "pressure",
    "Practise being seen",
    300,
    "Choose a small, safe way to show up without waiting to feel completely ready.",
    [
      "Pick a low-stakes action: ask a question, share an unfinished idea or state a preference.",
      "Notice any discomfort. You can make the step smaller or choose to pause.",
      "Try the action if it feels manageable, or rehearse it privately. Notice what actually happens.",
    ],
    "What did you learn from this small step?",
  ),
];
export const moodLabels = ["Low", "Unsettled", "Okay", "Good", "Really good"] as const;
export type Entry = {
  id: string;
  activityId: string;
  completedAt: string;
  before: number | null;
  after: number | null;
  reflection: string;
};
export const STORAGE_KEY = "warmify-personal-v1";
export function decodeEntries(raw: string | null): Entry[] {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    return value.filter(
      (e): e is Entry =>
        typeof e === "object" &&
        e !== null &&
        typeof e.id === "string" &&
        typeof e.activityId === "string" &&
        activities.some((a) => a.id === e.activityId) &&
        typeof e.completedAt === "string" &&
        !Number.isNaN(Date.parse(e.completedAt)) &&
        typeof e.reflection === "string" &&
        [e.before, e.after].every((m) => m === null || (Number.isInteger(m) && m >= 0 && m <= 4)),
    );
  } catch {
    return [];
  }
}
export function dailyActivity(date: Date): Activity {
  const index =
    Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000) %
    activities.length;
  return activities[index] ?? (activities[0] as Activity);
}
export function duration(seconds: number) {
  return seconds < 60 ? `${seconds} sec` : `${seconds / 60} min`;
}
