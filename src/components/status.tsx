import type { ReviewStatus } from "@/lib/types";

const labels: Record<string, string> = {
  passed: "Passed", needs_attention: "Needs Attention", rejected: "Rejected", draft: "Draft",
  approved: "Approved", pending: "Pending", regenerate: "Regeneration", published: "Published",
};

export function Status({ value }: { value: ReviewStatus | string }) {
  const tone = value === "passed" || value === "approved" || value === "published"
    ? "status-pass" : value === "rejected" ? "status-reject" : "status-warn";
  return <span className={`status ${tone}`}>{labels[value] ?? value}</span>;
}
