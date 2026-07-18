"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, Check, LoaderCircle, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import { questions } from "@/lib/demo-data";
import { Status } from "@/components/status";
import { useAppState } from "@/lib/app-state";

export default function QualityPage() {
  const { qualityRan, setQualityRan } = useAppState();
  const [running, setRunning] = useState(false);
  const run = () => { setRunning(true); setQualityRan(false); window.setTimeout(() => { setQualityRan(true); setRunning(false); }, 1100); };
  const reviewed = [...questions.filter((q) => q.setId === "set-01").slice(0,4), questions.find((q) => q.qualityReview.overallStatus === "rejected")!];
  const rejected = reviewed.at(-1)!;
  return <div className="page">
    <header className="page-header"><div><div className="eyebrow">Seven independent checks</div><h1>AI quality console</h1><p>Evidence comes first. A question cannot compensate for missing source support with a high score elsewhere.</p></div><button className="btn btn-primary" onClick={run} disabled={running}>{running ? <LoaderCircle className="animate-spin" size={17}/> : <ShieldCheck size={17} />} {running ? "Running 7 checks…" : qualityRan ? "Run Checks Again" : "Run All Checks"}</button></header>
    {!qualityRan && <section className="generation-stage"><ShieldCheck size={28}/><h2>{running ? "Reviewing evidence, answers and assessment quality…" : "Quality review is ready"}</h2><p>Seven structured checks will run independently. Source Evidence is a blocking gate.</p>{running && <div className="generation-bars"><i/><i/><i/></div>}</section>}
    {qualityRan && <>
    <section className="quality-summary"><div><strong>5</strong><span>Questions sampled</span></div><div><strong className="text-[#087b6b]">4</strong><span>Passed</span></div><div><strong className="text-[#c33b3b]">1</strong><span>Blocked</span></div><div className="quality-rule"><AlertTriangle /><p><strong>Publishing guard active</strong><br />Unsupported evidence is a hard failure.</p></div></section>
    <section className="panel section-gap table-wrap"><table className="data-table quality-table"><thead><tr><th>Question</th><th>Source Evidence</th><th>Answer</th><th>Ambiguity</th><th>Duplicate</th><th>Distractors</th><th>Alignment</th><th>Format</th><th>Overall</th></tr></thead><tbody>{reviewed.map((question) => <tr key={question.id} className={question.qualityReview.overallStatus === "rejected" ? "rejected-row" : ""}><td><strong>{question.id.toUpperCase()}</strong><br /><span>{question.stem.slice(0,48)}…</span></td>{question.qualityReview.dimensions.map((result) => <td key={result.dimension}>{result.status === "passed" ? <Check className="check-pass" /> : result.status === "rejected" ? <X className="check-reject" /> : <AlertTriangle className="check-warn" />}</td>)}<td><Status value={question.qualityReview.overallStatus} /></td></tr>)}</tbody></table></section>
    <section className="blocked-explanation"><div className="blocked-icon"><X /></div><div><div className="eyebrow">Question blocked · {rejected.id.toUpperCase()}</div><h2>{rejected.stem}</h2><blockquote>“{rejected.qualityReview.blockingReason}”</blockquote><p>The claimed 4°C answer does not appear in the linked teaching material. The publishing guard moves this item to Rejected so it cannot enter the approved bank.</p></div><div className="block-route"><span>Generated</span><i /><span className="bad">Rejected</span><i /><span className="muted">Cannot publish</span></div></section>
    <div className="flow-next"><ShieldCheck /><div><strong>Quality gate complete</strong><span>Passed questions can move to teacher judgment; the unsupported item stays blocked.</span></div><Link href="/review" className="btn btn-primary">Teacher review <ArrowRight size={16} /></Link></div></>}
  </div>;
}
