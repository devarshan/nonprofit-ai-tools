import assert from "node:assert/strict";
import { test } from "node:test";
import { QUESTIONS, back, canBack, pick, questionFor, start, type Result } from "./logic.ts";

const CALLS = new Set(["Stop", "Draft only", "Go ahead"]);

function resultsFrom(questionId: string, depth: number, found: Result[]): void {
  const question = questionFor(questionId);
  assert.ok(depth <= 5, `${questionId} is past five questions`);
  assert.equal(question.step, depth);
  assert.ok(question.total >= depth && question.total <= 5);
  assert.ok(question.choices.length >= 2 && question.choices.length <= 9);
  for (const choice of question.choices) {
    const destinations = Number(Boolean(choice.next)) + Number(Boolean(choice.result));
    assert.equal(destinations, 1, choice.label);
    if (choice.result) {
      found.push(choice.result);
      assert.ok(CALLS.has(choice.result.call));
    } else if (choice.next) {
      resultsFrom(choice.next, depth + 1, found);
    }
  }
}

test("every path is at most five questions and ends in one of three calls", () => {
  const found: Result[] = [];
  resultsFrom("start", 1, found);
  const calls = new Set(found.map((result) => result.call));
  assert.deepEqual([...calls].sort(), ["Draft only", "Go ahead", "Stop"]);
});

test("paste with real names and emails ends on Stop", () => {
  let state = start();
  assert.equal(questionFor(state.questionId).text, "What are you about to do?");
  assert.equal(questionFor(state.questionId).choices[0]?.label, "Paste something into a chat.");
  state = pick(state, 0);
  assert.equal(state.questionId, "paste");
  assert.equal(questionFor(state.questionId).step, 2);
  assert.equal(questionFor(state.questionId).total, 2);
  assert.equal(
    questionFor(state.questionId).choices[0]?.label,
    "It includes real names and emails.",
  );
  state = pick(state, 0);
  assert.equal(state.result?.call, "Stop");
  assert.equal(state.result?.why, "Don't put that in the tool.");
  assert.equal(state.result?.playbook, "Client rows stay out of chat. The question goes in.");
  assert.match(state.result?.how ?? "", /five fake rows/);
});

test("phones, gifts, and case notes are the same stop", () => {
  const state = pick(pick(start(), 0), 1);
  assert.equal(state.result?.call, "Stop");
  assert.equal(state.result?.playbook, "Client rows stay out of chat. The question goes in.");
});

test("own notes can go ahead, and uncertainty stays a draft", () => {
  const safe = pick(pick(start(), 0), 2);
  assert.equal(safe.result?.call, "Go ahead");
  assert.equal(safe.result?.why, "Use the work account.");
  assert.equal(
    safe.result?.playbook,
    "Work stays in the team account. Tell it to use only what you pasted.",
  );

  const unsure = pick(pick(start(), 0), 3);
  assert.equal(unsure.result?.call, "Draft only");
  assert.equal(unsure.result?.why, "Let it draft. You finish it.");
  assert.match(unsure.result?.how ?? "", /Strip the names/);
  assert.equal(
    unsure.result?.playbook,
    "Unattended work stops at a draft. Names, numbers, and promises get a human check.",
  );
});

test("sending, filing, and payment changes", () => {
  const unattended = pick(pick(start(), 1), 0);
  assert.equal(unattended.result?.playbook, "The model drafts. A person sends.");

  const toolPays = pick(pick(start(), 1), 1);
  assert.equal(toolPays.result?.playbook, "Payment changes are confirmed out of band.");

  const selfSend = pick(pick(start(), 1), 2);
  assert.equal(selfSend.result?.call, "Draft only");

  const moneyMoves = pick(pick(start(), 1), 3);
  assert.equal(moneyMoves.result?.call, "Stop");
  assert.equal(moneyMoves.result?.playbook, "Payment changes are confirmed out of band.");
});

test("a live list stops, a blank sheet can go", () => {
  const live = pick(pick(start(), 2), 0);
  assert.equal(live.result?.call, "Stop");
  assert.equal(live.result?.playbook, "New automations rehearse on fake rows.");

  const fake = pick(pick(start(), 2), 1);
  assert.equal(fake.result?.call, "Go ahead");
});

test("crisis stops, an ordinary note is a draft", () => {
  const crisis = pick(pick(start(), 3), 0);
  assert.equal(crisis.result?.call, "Stop");
  assert.equal(crisis.result?.playbook, "Crisis judgment stays with a person.");

  const ordinary = pick(pick(start(), 3), 1);
  assert.equal(ordinary.result?.call, "Draft only");
});

test("back returns to the question, then to the start", () => {
  const answered = pick(pick(start(), 0), 0);
  assert.equal(canBack(answered), true);
  const previous = back(answered);
  assert.equal(previous.result, null);
  assert.equal(previous.questionId, "paste");
  const beginning = back(previous);
  assert.equal(beginning.questionId, "start");
  assert.equal(canBack(beginning), false);
  assert.equal(back(beginning), beginning);
});

test("a bad key does nothing, and a result ignores another pick", () => {
  const begun = start();
  assert.equal(pick(begun, 9), begun);
  const done = pick(pick(begun, 0), 0);
  assert.equal(pick(done, 0), done);
});

test("the first screen is only the opening question", () => {
  assert.equal(QUESTIONS.start?.choices.length, 4);
  assert.deepEqual(
    QUESTIONS.start?.choices.map((choice) => choice.label),
    [
      "Paste something into a chat.",
      "Send or file it.",
      "Let a tool run on a real list.",
      "Ask it what to tell a person.",
    ],
  );
});
