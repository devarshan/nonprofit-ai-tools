export function formatVerificationDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `${d} ${months[m - 1]} ${y}`;
}

export function daysSince(iso: string, today = new Date("2026-12-03")): number {
  const then = new Date(`${iso}T12:00:00`);
  return Math.floor((today.getTime() - then.getTime()) / (1000 * 60 * 60 * 24));
}

export function isVerifiedRecent(iso: string, verifiedFresh: boolean): boolean {
  return verifiedFresh && daysSince(iso) <= 30;
}
