const thoughts = [
  {
    text: "The time is always right to do what is right.",
    author: "Martin Luther King Jr.",
    context: "Oberlin address, 1964",
    category: "COURAGE",
    explanation: "You don’t have to wait for perfect timing or a grand gesture. A small choice that reflects your values is a meaningful place to begin."
  },
  {
    text: "Nothing will work unless you do.",
    author: "Maya Angelou",
    context: "Letter to My Daughter, 2008",
    category: "ACTION",
    explanation: "Hope can point you toward a possibility, but your effort is what gives it a chance to grow. Start with the piece that’s yours to do."
  },
  {
    text: "We are the change that we seek.",
    author: "Barack Obama",
    context: "Iowa Caucus victory speech, 2008",
    category: "IMPACT",
    explanation: "Change can feel distant when you wait for someone else to begin. Your choices, voice, and care are already part of the future you want."
  },
  {
    text: "You don’t have to solve the whole day. Just choose your next kind thing.",
    author: "Optimistic Impulse",
    context: "A reminder for right now",
    category: "KINDNESS",
    explanation: "When everything feels like a lot, shrink the horizon. One caring choice for yourself or someone else is enough for this moment."
  },
  {
    text: "You may encounter many defeats, but you must not be defeated.",
    author: "Maya Angelou",
    context: "Letter to My Daughter, 2008",
    category: "RESILIENCE",
    explanation: "A setback can interrupt your plans without defining your worth. Rest, take what you can learn, and decide what your next move will be."
  },
  {
    text: "If you’re walking down the right path and you’re willing to keep walking, eventually you’ll make progress.",
    author: "Barack Obama",
    context: "Commencement address, 2011",
    category: "PATIENCE",
    explanation: "Some meaningful work takes longer than you’d like. Keep choosing the direction you believe in, and let steady effort count as progress."
  },
  {
    text: "Rest is not a detour from becoming. It is part of the journey.",
    author: "Optimistic Impulse",
    context: "A reminder for right now",
    category: "REST",
    explanation: "You are allowed to pause without earning it first. Rest can help you return to what matters with care and energy."
  },
  {
    text: "The most common way people give up their power is by thinking they don’t have any.",
    author: "Alice Walker",
    context: "In Search of Our Mothers’ Gardens, 1983",
    category: "SELF-BELIEF",
    explanation: "You may not control every circumstance, but you still have choices about your response, your voice, and where you direct your energy."
  },
  {
    text: "Progress counts even when it is quiet.",
    author: "Optimistic Impulse",
    context: "A reminder for right now",
    category: "PROGRESS",
    explanation: "Not every important change is visible to other people. The effort you keep showing up for still matters, even before anyone applauds it."
  },
  {
    text: "Let hope be a direction, not a deadline.",
    author: "Optimistic Impulse",
    context: "A reminder for right now",
    category: "POSSIBILITY",
    explanation: "You can move toward something good without demanding that it arrive on a schedule. Give the process room to unfold."
  },
  {
    text: "Begin again with what you know now.",
    author: "Optimistic Impulse",
    context: "A reminder for right now",
    category: "GROWTH",
    explanation: "Starting over doesn’t erase what you learned. Let experience make this next beginning wiser and gentler."
  },
  {
    text: "Even a small light changes the room.",
    author: "Optimistic Impulse",
    context: "A reminder for right now",
    category: "PERSPECTIVE",
    explanation: "One kind word, one honest breath, or one small win can make a hard moment feel less total. Small does not mean insignificant."
  },
  {
    text: "Your pace can be slower than your hope. Both can be true.",
    author: "Optimistic Impulse",
    context: "A reminder for right now",
    category: "PATIENCE",
    explanation: "Wanting things to change quickly is human. You can honor that hope while still taking the time your real life requires."
  },
  {
    text: "One brave minute can open a different day.",
    author: "Optimistic Impulse",
    context: "A reminder for right now",
    category: "COURAGE",
    explanation: "Courage doesn’t have to last forever to matter. Sometimes it’s the small decision to try, speak up, or ask for help."
  }
];

const elements = {
  text: document.querySelector("#quote-text"),
  author: document.querySelector("#quote-author"),
  explanation: document.querySelector("#quote-explanation"),
  topic: document.querySelector(".quote-topic"),
  count: document.querySelector("#quote-count"),
  save: document.querySelector("#save-quote"),
  savedCount: document.querySelector("#saved-count"),
  savedPanel: document.querySelector("#saved-panel"),
  savedList: document.querySelector("#saved-list"),
  emptySaved: document.querySelector("#empty-saved"),
  copyStatus: document.querySelector("#copy-status")
};

let currentThought = 0;
let lastThought = -1;
const storageKey = "optimistic-impulse-saved";
const lastThoughtKey = "optimistic-impulse-last-thought";

function getSavedThoughts() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (!Array.isArray(saved)) throw new TypeError("Saved thoughts are not a list.");
    return saved.filter((thought) => thought && typeof thought.text === "string" && typeof thought.author === "string");
  } catch (error) {
    elements.copyStatus.textContent = "Saved thoughts could not be loaded on this device.";
    return [];
  }
}

function saveThoughts(saved) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(saved));
  } catch (error) {
    elements.copyStatus.textContent = "Saved thoughts could not be stored on this device.";
  }
}

function isSaved(thought) {
  return getSavedThoughts().some((saved) => saved.text === thought.text);
}

function renderThought(index) {
  currentThought = index;
  const thought = thoughts[index];
  elements.text.textContent = `“${thought.text}”`;
  const author = document.createTextNode(thought.author);
  const separator = document.createElement("span");
  separator.textContent = "·";
  elements.author.replaceChildren(author, separator, document.createTextNode(thought.context));
  elements.explanation.textContent = thought.explanation;
  elements.topic.textContent = thought.category;
  elements.count.textContent = `A thought for today · ${index + 1} of ${thoughts.length}`;
  elements.save.setAttribute("aria-pressed", String(isSaved(thought)));
  elements.save.setAttribute("aria-label", isSaved(thought) ? "Remove saved thought" : "Save this thought");
  elements.save.title = isSaved(thought) ? "Remove saved thought" : "Save this thought";
  elements.save.querySelector("span").textContent = isSaved(thought) ? "♥" : "♡";
}

function showAnotherThought() {
  let next = Math.floor(Math.random() * thoughts.length);
  if (thoughts.length > 1 && next === lastThought) next = (next + 1) % thoughts.length;
  lastThought = next;
  renderThought(next);
  elements.copyStatus.textContent = "";
}

function renderSavedThoughts() {
  const saved = getSavedThoughts();
  elements.savedCount.textContent = String(saved.length);
  elements.emptySaved.hidden = saved.length > 0;
  elements.savedList.replaceChildren();

  for (const thought of saved) {
    const item = document.createElement("li");
    const quote = document.createElement("blockquote");
    quote.textContent = `“${thought.text}”`;
    const citation = document.createElement("cite");
    citation.textContent = thought.author;
    item.append(quote, citation);
    elements.savedList.append(item);
  }
}

document.querySelector("#another-quote").addEventListener("click", showAnotherThought);
elements.save.addEventListener("click", () => {
  const thought = thoughts[currentThought];
  const saved = getSavedThoughts();
  const existingIndex = saved.findIndex((item) => item.text === thought.text);
  if (existingIndex >= 0) {
    saved.splice(existingIndex, 1);
    elements.copyStatus.textContent = "Removed from saved thoughts.";
  } else {
    saved.unshift({ text: thought.text, author: thought.author });
    elements.copyStatus.textContent = "Saved for later.";
  }
  saveThoughts(saved);
  renderThought(currentThought);
  renderSavedThoughts();
});

document.querySelector("#copy-quote").addEventListener("click", async () => {
  const thought = thoughts[currentThought];
  const text = `“${thought.text}” — ${thought.author}`;
  try {
    await navigator.clipboard.writeText(text);
    elements.copyStatus.textContent = "Copied.";
  } catch {
    elements.copyStatus.textContent = "Clipboard access isn’t available here.";
  }
});

document.querySelector("#show-saved").addEventListener("click", () => {
  elements.savedPanel.hidden = !elements.savedPanel.hidden;
});
document.querySelector("#close-saved").addEventListener("click", () => {
  elements.savedPanel.hidden = true;
});
document.querySelector("#year").textContent = String(new Date().getFullYear());

function getInitialThoughtIndex() {
  let previousIndex = -1;

  try {
    previousIndex = Number(localStorage.getItem(lastThoughtKey));
  } catch {
    // The first thought is still selected if browser storage is unavailable.
  }

  let nextIndex = Math.floor(Math.random() * thoughts.length);
  if (thoughts.length > 1 && nextIndex === previousIndex) {
    nextIndex = (nextIndex + 1) % thoughts.length;
  }

  try {
    localStorage.setItem(lastThoughtKey, String(nextIndex));
  } catch {
    // The quote can still be randomized when browser storage is unavailable.
  }

  return nextIndex;
}

renderThought(getInitialThoughtIndex());
renderSavedThoughts();
