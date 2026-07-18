"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { useState } from "react";
import { curriculumStandards, knowledgePoints } from "@/lib/demo-data";
import { Status } from "@/components/status";

export default function KnowledgePage() {
  const [selectedId, setSelectedId] = useState(knowledgePoints[0].id);
  const selected = knowledgePoints.find((item)=>item.id===selectedId)!;
  return <div className="page">
    <header className="page-header"><div><div className="eyebrow">Atomic knowledge layer</div><h1>Knowledge units</h1><p>One unit, one assessable idea. Each keeps its exact source quote and curriculum link.</p></div><Link href="/questions" className="btn btn-primary"><Sparkles size={17} /> Generate Question Set</Link></header>
    <div className="split"><section className="panel table-wrap"><table className="data-table"><thead><tr><th>ID</th><th>Knowledge unit</th><th>Chapter</th><th>Page</th><th>Curriculum</th><th>Status</th></tr></thead><tbody>{knowledgePoints.map((kp) => <tr key={kp.id} className={kp.id === selectedId ? "selected-row" : ""}><td><strong>{kp.code}</strong></td><td><button className="knowledge-select" onClick={()=>setSelectedId(kp.id)}><strong>{kp.name}</strong><span>{kp.nameZh}</span></button></td><td>{kp.chapter}</td><td>p. {kp.page}</td><td>{curriculumStandards.find((s) => s.id === kp.curriculumStandardId)?.code}</td><td><Status value={kp.reviewStatus} /></td></tr>)}</tbody></table></section>
    <aside className="panel sticky-detail"><div className="panel-head"><h2>{selected.code} detail</h2><Status value={selected.reviewStatus} /></div><div className="panel-body detail-stack"><div><label>Knowledge unit</label><h3>{selected.name}</h3><p>{selected.nameZh}</p></div><div className="evidence-quote"><BookOpen size={18} /><blockquote>“{selected.sourceQuote}”</blockquote><span>{selected.chapter} · p. {selected.page}</span></div><div><label>Curriculum</label><p>{curriculumStandards.find((s) => s.id === selected.curriculumStandardId)?.code} · {curriculumStandards.find((s) => s.id === selected.curriculumStandardId)?.title}</p></div><div><label>Easy to confuse</label><p>{selected.confusionPoint}</p></div><Link href="/questions" className="btn btn-primary">Generate 10 questions <ArrowRight size={15} /></Link></div></aside></div>
  </div>;
}
