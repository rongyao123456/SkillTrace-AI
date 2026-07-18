"use client";

import Link from "next/link";
import { BookOpen, Check, RotateCcw, Send, X } from "lucide-react";
import { useState } from "react";
import { curriculumStandards, knowledgePoints, questions } from "@/lib/demo-data";
import { Status } from "@/components/status";
import { useAppState } from "@/lib/app-state";

const setQuestions = questions.filter((q) => q.setId === "set-01");

export default function ReviewPage() {
  const { decisions, edits, decide, approveAllPassed, updateQuestion, published, publish } = useAppState();
  const [selectedId, setSelectedId] = useState(setQuestions[0].id);
  const question = setQuestions.find((q) => q.id === selectedId)!;
  const kp = knowledgePoints.find((item) => item.id === question.knowledgePointId)!;
  const edit = edits[question.id] ?? { stem: question.stem, optionTexts: question.options.map((option) => option.text), explanation: question.explanation };
  const approvedCount = Object.values(decisions).filter((value) => value === "approved").length;
  const canPublish = setQuestions.every((item) => decisions[item.id] === "approved");
  const currentIndex = setQuestions.findIndex((item) => item.id === selectedId);
  const saveField = (field: "stem" | "explanation", value: string) => updateQuestion(question.id, { ...edit, [field]: value });
  const saveOption = (index: number, value: string) => updateQuestion(question.id, { ...edit, optionTexts: edit.optionTexts.map((text, optionIndex) => optionIndex === index ? value : text) });
  const selectNext = () => setSelectedId(setQuestions[Math.min(currentIndex + 1, setQuestions.length - 1)].id);
  const act = (decision: "approved" | "regenerate" | "rejected") => { decide(question.id, decision); if (currentIndex < setQuestions.length - 1) window.setTimeout(selectNext, 160); };
  const curriculum = curriculumStandards.find((s) => s.id === question.curriculumStandardId);

  return <div className="page">
    <header className="page-header"><div><div className="eyebrow">Human-in-the-loop approval</div><h1>Teacher review</h1><p>AI recommends. Teachers edit, decide and publish.</p></div><button className="btn btn-primary" onClick={approveAllPassed}><Check size={17} /> Approve All Passed</button></header>
    <div className="review-progress"><div><strong>{currentIndex + 1} of 10</strong><span> current question</span></div><div className="progress-line"><div className="progress-fill" style={{width:`${((currentIndex+1)/10)*100}%`}} /></div><span>{approvedCount} approved · {10-approvedCount} remaining</span></div>
    <div className="review-layout section-gap"><aside className="review-queue panel">{setQuestions.map((item,index)=><button key={item.id} onClick={()=>setSelectedId(item.id)} className={item.id===selectedId?"queue-item queue-active":"queue-item"}><span>{index+1}</span><div><strong>{item.type.replace("_"," ")}</strong><small>{(edits[item.id]?.stem ?? item.stem).slice(0,34)}…</small></div><Status value={decisions[item.id]} /></button>)}</aside>
    <section className="panel review-editor"><div className="panel-head"><h2>Question {String(currentIndex+1).padStart(2,"0")}</h2><Status value={question.qualityReview.overallStatus} /></div><div className="panel-body"><label className="field-label" htmlFor="question-stem">Question stem</label><textarea id="question-stem" className="text-field" value={edit.stem} onChange={(event)=>saveField("stem",event.target.value)} rows={3} />
    <div className="edit-options">{question.options.map((option,index)=><label key={option.id}><span>{option.label}</span><input value={edit.optionTexts[index]} onChange={(event)=>saveOption(index,event.target.value)} aria-label={`Option ${option.label}`} /><b>{option.isCorrect?"Correct":"Distractor"}</b></label>)}</div>
    <label className="field-label" htmlFor="explanation">Answer explanation</label><textarea id="explanation" className="text-field" value={edit.explanation} onChange={(event)=>saveField("explanation",event.target.value)} rows={3} /></div><div className="review-actions"><button className="btn btn-danger" onClick={()=>act("rejected")}><X size={16} /> Reject</button><button className="btn btn-secondary" onClick={()=>act("regenerate")}><RotateCcw size={16} /> Request Regeneration</button><button className="btn btn-primary" onClick={()=>act("approved")}><Check size={16} /> Approve</button></div></section>
    <aside className="panel evidence-side"><div className="panel-head"><h2>Source evidence</h2><BookOpen size={18}/></div><div className="panel-body"><div className="source-callout"><span>p. {question.sourcePage}</span><blockquote>“{question.sourceQuote}”</blockquote></div><dl><dt>Knowledge unit</dt><dd>{kp.code} · {kp.name}</dd><dt>Curriculum</dt><dd>{curriculum?.code} · {curriculum?.title}</dd></dl></div></aside></div>
    <div className="publish-bar"><div><strong>{published ? "Question set published" : "Set not published"}</strong><span>{published ? "Student practice is now available." : canPublish ? "All questions are approved. Ready to publish." : "Approve all eligible questions to unlock student practice."}</span></div>{published ? <Link href="/practice" className="btn btn-primary">Open Student Practice</Link> : <button className="btn btn-primary" disabled={!canPublish} onClick={publish}><Send size={16}/> Publish Question Set</button>}</div>
  </div>;
}
