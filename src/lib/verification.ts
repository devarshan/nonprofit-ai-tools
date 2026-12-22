import { SITE } from "@/lib/site";

/** Monthly vendor re-read cadence published on Verify. */
export const VERIFICATION_CADENCE = {
  intervalLabel: "once a month",
  nextPassLabel: "January 2027",
  checklistPath: "/about#monthly-pass",
  method:
    "Each fresh date means MissionStack opened the company nonprofit page that day and wrote down the price, eligibility, and exclusions printed there.",
} as const;

/**
 * Prefer a capture saved during the verification pass.
 * Fall back to a Wayback lookup URL for the verification date.
 */
export function archiveUrlForProgram(input: {
  sourceUrl: string;
  verificationDate: string;
  sourceArchiveUrl?: string;
}): { href: string; kind: "captured" | "lookup" } {
  if (input.sourceArchiveUrl) {
    return { href: input.sourceArchiveUrl, kind: "captured" };
  }
  const compact = input.verificationDate.replaceAll("-", "");
  return {
    href: `https://web.archive.org/web/${compact}/${input.sourceUrl}`,
    kind: "lookup",
  };
}

/** @deprecated use archiveUrlForProgram */
export function archiveLookupUrl(sourceUrl: string, verificationDate: string): string {
  return archiveUrlForProgram({ sourceUrl, verificationDate }).href;
}

export function verificationNote(verifiedFresh: boolean, verificationDate: string): string {
  if (verifiedFresh) {
    return `Vendor page opened ${verificationDate}. MissionStack re-reads the directory ${VERIFICATION_CADENCE.intervalLabel}.`;
  }
  return `Figure still rests on ${verificationDate}. It needs the next monthly pass before it can be marked fresh.`;
}

export function boardPacketSourceLine(): string {
  return `Source: ${SITE.url}/calculator · ${SITE.parent.name}`;
}
