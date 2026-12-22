"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Status = "idle" | "open" | "sent";

export function ReportOutdated({
  programName,
  programSlug,
}: {
  programName?: string;
  programSlug?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [tool, setTool] = useState(programName ?? "");
  const [url, setUrl] = useState("");
  const [seenOn, setSeenOn] = useState("");
  const [whatChanged, setWhatChanged] = useState("");
  const [email, setEmail] = useState("");

  function open() {
    setStatus("open");
    if (programName) setTool(programName);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `MissionStack outdated price: ${tool || programSlug || "unknown tool"}`,
    );
    const body = encodeURIComponent(
      [
        `Tool: ${tool}`,
        programSlug ? `Slug: ${programSlug}` : null,
        `Vendor page URL: ${url}`,
        `Date I saw it: ${seenOn}`,
        `What changed: ${whatChanged}`,
        email ? `Reply email: ${email}` : null,
        "",
        "Sent from the MissionStack report form. No GitHub account required.",
      ]
        .filter(Boolean)
        .join("\n"),
    );
    window.location.href = `mailto:${SITE.reportEmail}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <>
      <button type="button" onClick={open} className="link-quiet text-sm font-medium">
        Report outdated price
      </button>

      {status !== "idle" && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#1c1612]/40 p-4 sm:items-center">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Report an outdated price"
            className="frame max-h-[90vh] w-full max-w-lg overflow-y-auto bg-white p-5 shadow-xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="type-section">Report an outdated price</h2>
                <p className="meta mt-1">
                  No GitHub account needed. Opens a pre-filled email. You can also{" "}
                  <a href={SITE.reportIssue} className="link-quiet" rel="noopener noreferrer">
                    open a GitHub issue
                  </a>
                  .
                </p>
              </div>
              <Button type="button" variant="ghost" size="sm" onClick={() => setStatus("idle")}>
                Close
              </Button>
            </div>

            {status === "sent" ? (
              <p className="meta mt-6">
                Your mail client should open with the report. If nothing opened, use the GitHub issue link
                above instead.
              </p>
            ) : (
              <form className="mt-5 space-y-4" onSubmit={submit}>
                <Field label="Tool / program">
                  <Input required value={tool} onChange={(e) => setTool(e.target.value)} />
                </Field>
                <Field label="Vendor page URL">
                  <Input
                    required
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://"
                  />
                </Field>
                <Field label="Date you saw it">
                  <Input
                    required
                    value={seenOn}
                    onChange={(e) => setSeenOn(e.target.value)}
                    placeholder="3 December 2026"
                  />
                </Field>
                <Field label="What changed">
                  <textarea
                    required
                    rows={4}
                    value={whatChanged}
                    onChange={(e) => setWhatChanged(e.target.value)}
                    className="flex w-full rounded-lg bg-white px-3 py-2 text-sm text-[#1c1612] outline-none ring-1 ring-stone-200 focus-visible:ring-2 focus-visible:ring-[#c45c26]/35"
                  />
                </Field>
                <Field label="Your email (optional)">
                  <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </Field>
                <Button type="submit" className="w-full">
                  Open email report
                </Button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-sm">
      <span className="font-medium text-[#1c1612]">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}
