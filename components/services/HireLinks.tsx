import Link from "next/link";
import { HIRE_PATH } from "@/lib/hire";

export function HireLinks() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-y border-rule py-4">
      <Link href={HIRE_PATH} className="studio-link">Hire a 3D visualiser</Link>
      <p className="text-sm text-ink-muted">See pricing, revisions and what to send for your first render.</p>
    </div>
  );
}
