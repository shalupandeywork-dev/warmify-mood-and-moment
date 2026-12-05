export const quoteTopics = [
  "All quotes",
  "Self-worth",
  "Resilience",
  "Perspective",
  "Self-compassion",
  "Emotional regulation",
  "Courage",
] as const;
export const quotes = [
  {
    id: "worth",
    topic: "Self-worth",
    text: "Your worth does not need a better result to become real.",
  },
  {
    id: "unfinished",
    topic: "Self-worth",
    text: "You can be a person in progress and a person deserving of care at the same time.",
  },
  {
    id: "return",
    topic: "Resilience",
    text: "Returning to something that matters is still a beginning.",
  },
  {
    id: "rest",
    topic: "Resilience",
    text: "Rest can be part of how you continue, not a departure from it.",
  },
  {
    id: "picture",
    topic: "Perspective",
    text: "What you can see right now is not the whole picture.",
  },
  {
    id: "story",
    topic: "Perspective",
    text: "A thought can feel convincing without being the only possible story.",
  },
  {
    id: "kind",
    topic: "Self-compassion",
    text: "You can be honest about what needs to change without being unkind to yourself.",
  },
  {
    id: "care",
    topic: "Self-compassion",
    text: "Care is not a reward for coping well. It is something you can offer yourself now.",
  },
  {
    id: "feeling",
    topic: "Emotional regulation",
    text: "A feeling can be present without making every decision for you.",
  },
  {
    id: "pause",
    topic: "Emotional regulation",
    text: "A pause does not have to solve the moment. It can simply give you room to choose.",
  },
  {
    id: "courage",
    topic: "Courage",
    text: "You do not need complete confidence to take one considered step.",
  },
  {
    id: "small",
    topic: "Courage",
    text: "The next step can be small enough to take with uncertainty beside you.",
  },
] as const;
export const FAVORITES_KEY = "warmify.quote-favorites.v1";
export function decodeFavorites(raw: string | null): string[] {
  try {
    const value: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(value)) return [];
    return [
      ...new Set(
        value.filter(
          (id): id is string => typeof id === "string" && quotes.some((quote) => quote.id === id),
        ),
      ),
    ];
  } catch {
    return [];
  }
}
export function toggleFavorite(ids: string[], id: string): string[] {
  if (!quotes.some((quote) => quote.id === id)) return ids;
  return ids.includes(id) ? ids.filter((saved) => saved !== id) : [...ids, id];
}
export const lessons = [
  {
    id: "reframing",
    category: "kindness" as const,
    title: "A thought is not the whole story",
    technique: "Cognitive reframing",
    book: "Feeling Good",
    author: "David D. Burns",
    approach: "Cognitive behavioral self-help",
    activityId: "fact",
    explanation:
      "Notice a thought, separate the observable facts from your interpretation, and consider a more balanced account. The goal is accuracy, not making everything positive.",
    benefit:
      "This may help you recognise patterns such as all-or-nothing thinking and give a harsh conclusion less authority.",
    connection:
      "Burns discusses identifying distorted thoughts and examining the evidence in Feeling Good. Warmify’s reflection is inspired by this broader approach, not a reproduction of the book’s exercises.",
  },
  {
    id: "compassion",
    category: "kindness" as const,
    title: "An honest, kinder inner voice",
    technique: "Self-compassion",
    book: "Self-Compassion",
    author: "Kristin Neff",
    approach: "Self-compassion research and practice",
    activityId: "response",
    explanation:
      "Acknowledge that something is difficult, remember that struggle is a shared human experience, and try speaking to yourself as you would to someone you care about.",
    benefit:
      "A kinder response can support you in facing a mistake without turning it into an attack on your worth. It does not mean ignoring responsibility.",
    connection:
      "Neff describes self-kindness, common humanity and mindfulness in Self-Compassion. These ideas inform the kinder-dialogue practices here.",
  },
  {
    id: "acceptance",
    category: "perspective" as const,
    title: "Make room, then choose what matters",
    technique: "Acceptance & values",
    book: "The Confidence Gap",
    author: "Russ Harris",
    approach: "Acceptance and commitment therapy (ACT) ideas",
    activityId: "priorities",
    explanation:
      "Notice an uncomfortable thought or feeling without needing to eliminate it. Then identify one action that reflects what matters to you.",
    benefit:
      "This may help you act with uncertainty present rather than waiting to feel completely ready. Acceptance does not mean accepting harm or abandoning boundaries.",
    connection:
      "Harris discusses relating differently to thoughts and acting by values in The Confidence Gap. Warmify draws on these self-help ideas; it does not deliver ACT therapy.",
  },
  {
    id: "mindset",
    category: "perspective" as const,
    title: "Let imperfection offer information",
    technique: "Learning-oriented mindset",
    book: "Mindset",
    author: "Carol S. Dweck",
    approach: "Growth mindset",
    activityId: "progress",
    explanation:
      "Look at a difficult result as information about a strategy, skill or situation, rather than a fixed verdict on who you are. Notice what support or adjustment might help next time.",
    benefit:
      "This can support a more flexible response to setbacks. Effort alone is not always enough; resources, context and useful feedback matter too.",
    connection:
      "Dweck explores beliefs about developing abilities in Mindset. Results depend on context, and adopting a mindset does not guarantee success.",
  },
  {
    id: "habits",
    category: "pressure" as const,
    title: "Make the next step workable",
    technique: "Small behavior changes",
    book: "Atomic Habits",
    author: "James Clear",
    approach: "Practical habit-building",
    activityId: "next",
    explanation:
      "Turn a large intention into one specific, manageable action. Consider making the action easier to start or attaching it to a familiar moment in your day.",
    benefit:
      "Reducing the size and friction of a task may make starting feel more approachable. A missed day is information, not a failure.",
    connection:
      "Clear discusses small changes, cues and environment design in Atomic Habits. This is a practical self-help connection, not evidence that a particular Warmify exercise will work for everyone.",
  },
];
