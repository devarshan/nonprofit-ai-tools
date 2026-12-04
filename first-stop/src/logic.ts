export type Tone = "stop" | "draft" | "go";

export type Call = "Stop" | "Draft only" | "Go ahead";

export type Result = {
  tone: Tone;
  call: Call;
  why: string;
  how: string;
  playbook: string;
};

export type Choice = {
  label: string;
  next?: string;
  result?: Result;
};

export type Question = {
  id: string;
  step: number;
  total: number;
  text: string;
  choices: readonly Choice[];
};

export type State = {
  questionId: string;
  trail: readonly string[];
  result: Result | null;
};

const STOP_WHY = "Don't put that in the tool.";
const DRAFT_WHY = "Let it draft. You finish it.";
const GO_WHY = "Use the work account.";

const DRAFT_PLAY =
  "Unattended work stops at a draft. Names, numbers, and promises get a human check.";
const GO_PLAY =
  "Work stays in the team account. Tell it to use only what you pasted.";

const stopRows: Result = {
  tone: "stop",
  call: "Stop",
  why: STOP_WHY,
  how: "Put the question in, or five fake rows in the same shape, inside ChatGPT Business or Claude for Nonprofits.",
  playbook: "Client rows stay out of chat. The question goes in.",
};

const draftStrip: Result = {
  tone: "draft",
  call: "Draft only",
  why: DRAFT_WHY,
  how: "Strip the names first, then run this check again.",
  playbook: DRAFT_PLAY,
};

const goPaste: Result = {
  tone: "go",
  call: "Go ahead",
  why: GO_WHY,
  how: "Tell it to use only what you pasted.",
  playbook: GO_PLAY,
};

const stopSend: Result = {
  tone: "stop",
  call: "Stop",
  why: STOP_WHY,
  how: "Let it draft, then send it from your own mailbox.",
  playbook: "The model drafts. A person sends.",
};

const stopPay: Result = {
  tone: "stop",
  call: "Stop",
  why: STOP_WHY,
  how: "Let it draft, then confirm the payment by a call or in person, not by replying to the email.",
  playbook: "Payment changes are confirmed out of band.",
};

const draftSend: Result = {
  tone: "draft",
  call: "Draft only",
  why: DRAFT_WHY,
  how: "Read it, then send it yourself.",
  playbook: DRAFT_PLAY,
};

const stopList: Result = {
  tone: "stop",
  call: "Stop",
  why: STOP_WHY,
  how: "Copy the headers, invent five rows, and rehearse there.",
  playbook: "New automations rehearse on fake rows.",
};

const goList: Result = {
  tone: "go",
  call: "Go ahead",
  why: GO_WHY,
  how: "Run it on the blank sheet or the fake rows.",
  playbook: GO_PLAY,
};

const stopCrisis: Result = {
  tone: "stop",
  call: "Stop",
  why: STOP_WHY,
  how: "Turn your notes into a clearer summary for the coworker who owns the case, not advice for the client.",
  playbook: "Crisis judgment stays with a person.",
};

const draftTell: Result = {
  tone: "draft",
  call: "Draft only",
  why: DRAFT_WHY,
  how: "Let it draft the note, and read it before it goes out.",
  playbook: DRAFT_PLAY,
};

export const QUESTIONS: Readonly<Record<string, Question>> = {
  start: {
    id: "start",
    step: 1,
    total: 2,
    text: "What are you about to do?",
    choices: [
      { label: "Paste something into a chat.", next: "paste" },
      { label: "Send or file it.", next: "send" },
      { label: "Let a tool run on a real list.", next: "list" },
      { label: "Ask it what to tell a person.", next: "tell" },
    ],
  },
  paste: {
    id: "paste",
    step: 2,
    total: 2,
    text: "What's in the paste?",
    choices: [
      { label: "It includes real names and emails.", result: stopRows },
      { label: "It includes phones, gifts, or case notes.", result: stopRows },
      {
        label: "Only my notes, a public page, or anonymous totals.",
        result: goPaste,
      },
      {
        label: "I'm not sure a person could be recognized.",
        result: draftStrip,
      },
    ],
  },
  send: {
    id: "send",
    step: 2,
    total: 2,
    text: "What happens next?",
    choices: [
      { label: "A tool would send or file it on its own.", result: stopSend },
      {
        label: "A tool would pay or change payment details.",
        result: stopPay,
      },
      {
        label: "I will read it and send it myself, and no money is moving.",
        result: draftSend,
      },
      { label: "Money is moving, even if I send it.", result: stopPay },
    ],
  },
  list: {
    id: "list",
    step: 2,
    total: 2,
    text: "What list is it?",
    choices: [
      {
        label: "A live volunteer, donor, or client list.",
        result: stopList,
      },
      { label: "A blank sheet or fake rows.", result: goList },
    ],
  },
  tell: {
    id: "tell",
    step: 2,
    total: 2,
    text: "Who is it for?",
    choices: [
      {
        label: "Someone in crisis, or advice that would go to a client.",
        result: stopCrisis,
      },
      {
        label:
          "An ordinary email, agenda, or summary for a teammate, and I will read it first.",
        result: draftTell,
      },
    ],
  },
};

export function questionFor(id: string): Question {
  const question = QUESTIONS[id];
  if (!question) {
    throw new Error(`Missing question: ${id}`);
  }
  return question;
}

export function start(): State {
  return { questionId: "start", trail: [], result: null };
}

export function pick(state: State, index: number): State {
  if (state.result) return state;
  const choice = questionFor(state.questionId).choices[index];
  if (!choice) return state;
  if (choice.result) {
    return { ...state, result: choice.result };
  }
  if (!choice.next) return state;
  return {
    questionId: choice.next,
    trail: [...state.trail, state.questionId],
    result: null,
  };
}

export function back(state: State): State {
  if (state.result) {
    return { ...state, result: null };
  }
  if (state.trail.length === 0) return state;
  const questionId = state.trail[state.trail.length - 1];
  if (!questionId) return state;
  return {
    questionId,
    trail: state.trail.slice(0, -1),
    result: null,
  };
}

export function canBack(state: State): boolean {
  return state.result !== null || state.trail.length > 0;
}
