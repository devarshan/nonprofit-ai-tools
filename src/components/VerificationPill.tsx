import { Badge } from "@/components/ui/badge";
import { formatVerificationDate, isVerifiedRecent } from "@/lib/format";

export function VerificationPill({
  date,
  verifiedFresh,
}: {
  date: string;
  verifiedFresh: boolean;
}) {
  const recent = isVerifiedRecent(date, verifiedFresh);
  if (recent) {
    return <Badge variant="verified">Read {formatVerificationDate(date)}</Badge>;
  }
  return <Badge variant="catch">Re-check · {formatVerificationDate(date)}</Badge>;
}
