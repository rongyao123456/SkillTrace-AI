import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2 text-[19px] font-semibold tracking-[-0.035em] text-[var(--ink)]" aria-label="SkillTrace AI home">
      <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-[var(--ink)] text-sm font-bold text-white">S</span>
      {!compact && <span>SkillTrace <span className="text-[var(--accent)]">AI</span></span>}
    </Link>
  );
}
