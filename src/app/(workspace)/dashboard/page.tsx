import Link from "next/link";
import { ArrowRight, BookOpen, FileText, ShieldAlert, Sparkles } from "lucide-react";
import { demoProject, knowledgePoints, questions, sourceDocuments } from "@/lib/demo-data";
import { Status } from "@/components/status";

export default function DashboardPage() {
  const metrics = [
    ["Materials", sourceDocuments.length, "Analyzed source files", FileText],
    ["Knowledge points", knowledgePoints.length, "Atomic, traceable units", BookOpen],
    ["Questions", questions.length, "Across all draft sets", Sparkles],
    ["Pending review", questions.filter((q) => q.teacherDecision.decision === "pending").length, "Teacher action required", ShieldAlert],
  ] as const;
  return <div className="page">
    <header className="page-header"><div><div className="eyebrow">Teacher workspace</div><h1>Good morning, Teacher Li.</h1><p>One demonstration project is ready. Review its source trail from material to practice.</p></div><Link href="/materials" className="btn btn-primary">Open demo project <ArrowRight size={16} /></Link></header>
    <section className="metric-rail">{metrics.map(([label,value,note,Icon]) => <div className="metric" key={label}><div className="metric-label">{label}</div><div className="flex items-end justify-between"><div className="metric-value">{value}</div><Icon size={24} strokeWidth={1.5} className="text-[#087b6b]" /></div><div className="metric-note">{note}</div></div>)}</section>
    <section className="panel section-gap"><div className="panel-head"><h2>Recent projects</h2><span className="text-xs text-[#5e6a79]">Updated today</span></div><div className="project-row"><div className="project-mark">中</div><div className="project-copy"><h3>{demoProject.name}</h3><p>{demoProject.nameZh} · 2 sources · 10 knowledge units</p></div><Status value="passed" /><Link className="btn btn-secondary" href="/materials">View project <ArrowRight size={15} /></Link></div></section>
    <section className="dashboard-trace section-gap"><div><div className="eyebrow">Every question has a source</div><h2>Evidence is not a footnote.<br />It is the workflow.</h2></div><div className="trace-mini"><span>p. 13</span><i /><span>KU-04</span><i /><span>Q-05</span><i /><span className="trace-ok">Passed</span></div></section>
  </div>;
}
