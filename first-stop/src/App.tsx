import { useEffect, useState } from "react";
import { back, canBack, pick, questionFor, start, type State, type Tone } from "./logic.ts";

function callClass(tone: Tone): string {
  switch (tone) {
    case "stop":
      return "call stop";
    case "draft":
      return "call draft";
    case "go":
      return "call go";
    default: {
      const unreachable: never = tone;
      return unreachable;
    }
  }
}

async function writeClipboard(line: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(line);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = line;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

export default function App() {
  const [state, setState] = useState<State>(start);
  const [notice, setNotice] = useState<{ line: string; label: string } | null>(null);
  const question = questionFor(state.questionId);
  const playbook = state.result?.playbook ?? null;
  const copyLabel = notice && notice.line === playbook ? notice.label : "Copy";

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (event.key === "Escape") {
        event.preventDefault();
        setState(start());
        return;
      }

      if (event.key === "Backspace") {
        event.preventDefault();
        setState((current) => back(current));
        return;
      }

      if (state.result) {
        if (event.key === "c" || event.key === "C") {
          event.preventDefault();
          void copyLine(state.result.playbook);
        }
        return;
      }

      if (/^[1-9]$/.test(event.key)) {
        const index = Number(event.key) - 1;
        if (index < question.choices.length) {
          event.preventDefault();
          setState((current) => pick(current, index));
        }
      }
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [question.choices.length, state.result]);

  async function copyLine(line: string) {
    const ok = await writeClipboard(line);
    setNotice({ line, label: ok ? "Copied" : "Not copied" });
  }

  return (
    <main className="sheet">
      <header className="mast">
        <div>
          <p className="name">First Stop</p>
          <p className="tag">Five questions. One call.</p>
        </div>
        <p className={state.result ? "progress is-hidden" : "progress"} aria-hidden={state.result !== null}>
          {question.step} of {question.total}
        </p>
      </header>

      <div className="back-row">
        <button
          type="button"
          className="text"
          onClick={() => setState((current) => back(current))}
          disabled={!canBack(state)}
        >
          Back
        </button>
      </div>

      {state.result ? (
        <section>
          <h1 className={callClass(state.result.tone)}>
            {state.result.call}
          </h1>
          <p className="why">{state.result.why}</p>
          <p className="how">{state.result.how}</p>
          <div className="play">
            <p>{state.result.playbook}</p>
            <button
              type="button"
              className="copy"
              onClick={() => {
                if (!state.result) return;
                void copyLine(state.result.playbook);
              }}
            >
              {copyLabel}
            </button>
          </div>
          <button type="button" className="text restart" onClick={() => setState(start())}>
            Start over
          </button>
        </section>
      ) : (
        <section>
          <h1 className="question">
            {question.text}
          </h1>
          <div className="answers">
            {question.choices.map((choice, index) => (
              <button
                key={choice.label}
                type="button"
                className="answer"
                onClick={() => setState((current) => pick(current, index))}
              >
                <span className="key">{index + 1}</span>
                <span>{choice.label}</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
