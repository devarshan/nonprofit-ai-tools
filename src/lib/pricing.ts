import { SITE } from "@/lib/site";
import type { PriceConfig, PriceResult } from "@/lib/types";

export function money(cents: number): string {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(Math.round(cents));
  const dollars = Math.floor(abs / 100);
  const rem = abs % 100;
  const body =
    rem === 0
      ? dollars.toLocaleString("en-US")
      : `${dollars.toLocaleString("en-US")}.${String(rem).padStart(2, "0")}`;
  return `${sign}$${body}`;
}

export function priceYear(cfg: PriceConfig): PriceResult {
  const n = cfg.seats;
  const lines: PriceResult["lines"] = [];
  const notes: string[] = [];
  const feet: string[] = [];
  let list = 0;
  let hasList = false;

  function add(label: string, detail: string, yearCents: number, listCents: number | null) {
    lines.push({ label, detail, yearCents });
    if (listCents != null) {
      list += listCents;
      hasList = true;
    }
  }

  if (cfg.workspace === "free") {
    add("Google Workspace, nonprofit edition", `${n} users, if Google approves you`, 0, null);
  } else if (cfg.workspace === "standard") {
    add("Workspace Business Standard", `${n} users at $3.50, the one-year rate`, 350 * n * 12, null);
    feet.push("Standard uses the one-year rate of $3.50. Paying monthly is $4.20.");
  } else if (cfg.workspace === "plus") {
    add("Workspace Business Plus", `${n} users at $7.40 a month, times 12`, 740 * n * 12, null);
    feet.push(
      "Plus is $7.40 a user billed monthly, which is the rate written down on 1 December 2026. A yearly commitment could cost less.",
    );
  }

  if (cfg.office === "basic") {
    add("Microsoft 365 Business Basic", "Up to 300 users, includes Copilot Chat", 0, null);
  } else if (cfg.office === "premium") {
    add("Microsoft 365 Business Premium", `${n} users at $5.50, paid yearly`, 550 * n * 12, null);
  }

  if ((cfg.workspace === "standard" || cfg.workspace === "plus") && cfg.office === "premium") {
    notes.push(
      "This total pays for Google Workspace and for Microsoft 365. A small staff usually needs one paid office suite.",
    );
  }

  if (cfg.copilot) {
    if (cfg.office === "none") {
      notes.push("Copilot at $25.50 is an add-on. It needs a Microsoft 365 plan, and none is selected.");
    } else {
      add(
        "Microsoft 365 Copilot",
        `${n} users at $25.50. Chat is already in Basic.`,
        2550 * n * 12,
        3000 * n * 12,
      );
      feet.push("Copilot's $30 is the commercial list. Microsoft's page prints $25.50.");
    }
  }

  const claudeOn = cfg.assistant === "claude" || cfg.assistant === "both";
  const chatOn = cfg.assistant === "chatgpt" || cfg.assistant === "both";

  if (claudeOn) {
    const rate = cfg.lmic ? 3 : 8;
    add(
      "Claude Team",
      `${n} seats at $${rate}. Includes Claude Code.`,
      rate * 100 * n * 12,
      20 * 100 * n * 12,
    );
    feet.push(
      cfg.lmic
        ? "Claude at $3 applies only if Anthropic lists the country. The $20 beside it is the ordinary Team annual price."
        : "Claude's $20 is the ordinary Team annual price. The nonprofit page prints $8, and $3 if the country is on their list.",
    );
  }

  if (chatOn) {
    add(
      "ChatGPT Business",
      `${n} Standard seats at $8, billed annually.`,
      8 * 100 * n * 12,
      20 * 100 * n * 12,
    );
    feet.push(
      "ChatGPT's $20 is the ordinary Business annual price. OpenAI prints $8 if you pay for the year, and $10 if you pay monthly.",
    );
  }

  if (cfg.assistant === "both") {
    notes.push("Claude and ChatGPT are both in this total. Do not put a staff on both in the same month.");
  }
  if (cfg.lmic && !claudeOn) {
    notes.push("The $3 country rate only changes Claude, and Claude is not selected.");
  }

  if (cfg.canva) {
    add(
      "Canva nonprofit team",
      n >= 50 ? "The free team stops at 50 people" : "One team, up to 50, if Canva approves you",
      0,
      null,
    );
    if (n >= 50) {
      notes.push(
        "Canva's free team stops at 50. On 1 December, seats past that were 50% off Canva's then-current price. That amount is not in this total.",
      );
    }
  }

  const yearCents = lines.reduce((sum, line) => sum + line.yearCents, 0);
  return {
    lines,
    notes,
    feet,
    yearCents,
    listCents: hasList ? list : null,
    seats: n,
  };
}

export function packetText(result: PriceResult, siteUrl = SITE.url): string {
  const parts: string[] = [];
  parts.push(`MissionStack board summary. Year total for ${result.seats} people.`);
  parts.push(`Total: ${money(result.yearCents)} before tax.`);
  parts.push("");
  parts.push("Line items:");
  result.lines.forEach((line) => {
    parts.push(`- ${line.label}: ${money(line.yearCents)}. ${line.detail}`);
  });
  if (result.yearCents === 0) {
    parts.push("");
    parts.push("Every line is $0 only if the organization is approved. Budget the time to apply.");
  }
  if (result.listCents != null) {
    parts.push("");
    parts.push(
      `Published list price, where one exists: ${money(result.listCents)}. This total is ${money(result.listCents - result.yearCents)} under that.`,
    );
  }
  if (result.notes.length) {
    parts.push("");
    parts.push("Limits:");
    result.notes.forEach((note) => parts.push(`- ${note}`));
  }
  if (result.feet.length) {
    parts.push("");
    parts.push("Sources:");
    result.feet.forEach((foot) => parts.push(`- ${foot}`));
  }
  parts.push("");
  parts.push("This is not an approval. The company can still decline the application.");
  parts.push("Taxes, implementation, and overages are not included.");
  parts.push(`Source: ${siteUrl}/calculator · ${SITE.parent.name}`);
  return parts.join("\n");
}

export const DEFAULT_PRICE_CONFIG: PriceConfig = {
  seats: 10,
  assistant: "claude",
  lmic: false,
  office: "basic",
  copilot: false,
  workspace: "free",
  canva: true,
};
