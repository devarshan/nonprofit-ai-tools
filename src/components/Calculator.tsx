"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { Copy, Download, Printer } from "lucide-react";
import type { PriceConfig } from "@/lib/types";
import { STACK_PRESETS } from "@/data/presets";
import { DEFAULT_PRICE_CONFIG, money, packetText, priceYear } from "@/lib/pricing";
import { Button } from "@/components/ui/button";
import { CatchCallout } from "@/components/CatchCallout";
import { cn } from "@/lib/utils";

const SEATS = [2, 5, 10, 25, 50] as const;

export function Calculator() {
  const searchParams = useSearchParams();
  const presetId = searchParams.get("preset") ?? undefined;
  const [cfg, setCfg] = useState<PriceConfig>(DEFAULT_PRICE_CONFIG);

  useEffect(() => {
    if (presetId) applyPreset(presetId);
  }, [presetId]);

  const [copied, setCopied] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);
  const printId = useId();
  const reduced = useReducedMotion();
  const result = useMemo(() => priceYear(cfg), [cfg]);
  const savings = result.listCents != null ? result.listCents - result.yearCents : null;

  function patch(partial: Partial<PriceConfig>) {
    setCfg((prev) => ({ ...prev, ...partial }));
  }

  function applyPreset(id: string) {
    const preset = STACK_PRESETS.find((p) => p.id === id);
    if (!preset) return;
    const { id: _i, label: _l, description: _d, ...rest } = preset;
    setCfg(rest);
  }

  async function copyBoard() {
    try {
      await navigator.clipboard.writeText(packetText(result));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function exportMarkdown() {
    const blob = new Blob([packetText(result)], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `missionstack-board-summary-${result.seats}-people.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function printPacket() {
    const prev = document.title;
    document.title = `MissionStack board summary · ${result.seats} people`;
    window.print();
    document.title = prev;
  }

  return (
    <div className="flex flex-col gap-12 lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:gap-14 lg:gap-x-16">
      <div className="no-print space-y-8">
        <section>
          <h2 className="type-section">Starter stacks</h2>
          <ul className="list-divider mt-4">
            {STACK_PRESETS.map((preset) => (
              <li key={preset.id}>
                <button
                  type="button"
                  onClick={() => applyPreset(preset.id)}
                  className="block w-full py-3.5 text-left"
                >
                  <span className="block text-sm font-medium text-ink">{preset.label}</span>
                  <span className="meta mt-1 block text-xs">{preset.description}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <fieldset className="space-y-8 border-0 p-0">
          <ChoiceGroup label="People">
            {SEATS.map((n) => (
              <Choice key={n} active={cfg.seats === n} onClick={() => patch({ seats: n })}>
                {n}
              </Choice>
            ))}
          </ChoiceGroup>

          <div>
            <ChoiceGroup label="Paid assistant">
              {(
                [
                  ["none", "None"],
                  ["claude", "Claude"],
                  ["chatgpt", "ChatGPT"],
                  ["both", "Both"],
                ] as const
              ).map(([value, label]) => (
                <Choice
                  key={value}
                  active={cfg.assistant === value}
                  onClick={() => patch({ assistant: value })}
                >
                  {label}
                </Choice>
              ))}
            </ChoiceGroup>
            <label className="meta mt-3 flex items-start gap-2">
              <input
                type="checkbox"
                className="mt-1 accent-[#c45c26]"
                checked={cfg.lmic}
                onChange={(e) => patch({ lmic: e.target.checked })}
              />
              Claude at $3 a seat. Only if Anthropic lists your country.
            </label>
          </div>

          <div>
            <ChoiceGroup label="Microsoft 365">
              {(
                [
                  ["none", "None"],
                  ["basic", "Basic grant"],
                  ["premium", "Premium"],
                ] as const
              ).map(([value, label]) => (
                <Choice
                  key={value}
                  active={cfg.office === value}
                  onClick={() => patch({ office: value })}
                >
                  {label}
                </Choice>
              ))}
            </ChoiceGroup>
            <label className="meta mt-3 flex items-start gap-2">
              <input
                type="checkbox"
                className="mt-1 accent-[#c45c26]"
                checked={cfg.copilot}
                onChange={(e) => patch({ copilot: e.target.checked })}
              />
              Copilot add-on, $25.50 a user
            </label>
          </div>

          <ChoiceGroup label="Google Workspace">
            {(
              [
                ["free", "Free edition"],
                ["standard", "Standard"],
                ["plus", "Plus"],
              ] as const
            ).map(([value, label]) => (
              <Choice
                key={value}
                active={cfg.workspace === value}
                onClick={() => patch({ workspace: value })}
              >
                {label}
              </Choice>
            ))}
          </ChoiceGroup>

          <label className="meta flex items-start gap-2">
            <input
              type="checkbox"
              className="mt-1 accent-[#c45c26]"
              checked={cfg.canva}
              onChange={(e) => patch({ canva: e.target.checked })}
            />
            Canva nonprofit team, one group of 50
          </label>
        </fieldset>
      </div>

      <motion.div
        ref={printRef}
        id={printId}
        className="panel-side h-fit border-t border-stone-200/70 pt-8 lg:pt-2"
        aria-live="polite"
      >
        <motion.div>
          <p className="eyebrow">Estimated year total</p>
          <AnimatePresence mode="wait">
            <motion.p
              key={result.yearCents}
              initial={reduced ? false : { opacity: 0, y: 4 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.28 }}
              className="price mt-2 text-4xl"
            >
              {money(result.yearCents)}
            </motion.p>
          </AnimatePresence>
          <p className="meta mt-1">
            Before tax · {result.seats} people · only if approved
          </p>
        </motion.div>

        <div className="space-y-5 pt-6">
          {savings != null && savings > 0 && (
            <p className="text-sm text-pine">
              About {money(savings)} under published commercial list prices where those exist.
            </p>
          )}

          <ul className="space-y-3 border-t border-stone-200/80 pt-4">
            {result.lines.map((line) => (
              <li key={line.label} className="flex items-start justify-between gap-3 text-sm">
                <span>
                  <span className="block font-medium text-ink">{line.label}</span>
                  <span className="meta block text-xs">{line.detail}</span>
                </span>
                <span className="shrink-0 font-mono tabular-nums text-ink">{money(line.yearCents)}</span>
              </li>
            ))}
          </ul>

          {result.notes.length > 0 && <CatchCallout items={result.notes} pulseOnce={false} />}

          {result.feet.length > 0 && (
            <div className="border-t border-stone-200/80 pt-4">
              <p className="eyebrow">How rates were read</p>
              <ul className="meta mt-2 space-y-1 text-xs">
                {result.feet.map((foot) => (
                  <li key={foot}>{foot}</li>
                ))}
              </ul>
            </div>
          )}

          <p className="meta text-xs">
            Taxes, implementation, and overages are not included. Goodstack, Microsoft, TechSoup, or the vendor
            can still say no.
          </p>

          <p className="print-only meta mt-4 text-xs">
            MissionStack board summary · BuildwithDEV · missionstack.buildwithdev.com/calculator
          </p>

          <div className="no-print flex flex-col gap-2">
            <Button type="button" onClick={copyBoard}>
              <Copy className="h-4 w-4" aria-hidden />
              {copied ? "Copied" : "Copy for the board"}
            </Button>
            <Button type="button" variant="outline" onClick={exportMarkdown}>
              <Download className="h-4 w-4" aria-hidden />
              Export board-ready summary
            </Button>
            <Button type="button" variant="outline" onClick={printPacket}>
              <Printer className="h-4 w-4" aria-hidden />
              Print for the board
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ChoiceGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="type-section text-base">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Choice({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn("choice", active ? "choice-on" : "choice-off")}
    >
      {children}
    </button>
  );
}
