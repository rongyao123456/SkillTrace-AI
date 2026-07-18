"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, LoaderCircle, Sparkles } from "lucide-react";
import { useState } from "react";
import { curriculumStandards, knowledgePoints, questions } from "@/lib/demo-data";
import { Status } from "@/components/status";
import { useAppState } from "@/lib/app-state";

export default function QuestionsPage() {
  const items = questions.filter((q) => q.setId === "set-01");
  const { generated, setGenerated } = useAppState();
  const [generating, setGenerating] = useState(false);
  const generate = () => { setGenerating(true); window.setTimeout(() => { setGenerated(true); setGenerating(false); }, 1100); };
  return <div className="page">
    <header className="page-header"><div><div className="eyebrow">10-question blueprint · 5 / 3 / 2</div><h1>{generated ? "Generated question set" : "Question set generator"}</h1><p>Straight-blade Foundations · 5 single choice, 3 multiple choice and 2 true/false.</p></div>{generated ? <Link href="/quality" className="btn btn-primary"><CheckCircle2 size={17} /> Run AI Quality Review</Link> : <button className="btn btn-primary" onClick={generate} disabled={generating}>{generating ? <LoaderCircle className="animate-spin" size={17}/> : <Sparkles size={17}/>} {generating ? "Generating structured set…" : "Generate Question Set"}</button>}</header>
    {!generated && <section className="generation-stage"><Sparkles size={28}/><h2>{generating ? "Grounding every draft in source evidence…" : "Ready to generate 10 traceable questions"}</h2><p>The blueprint is fixed before generation: 5 single choice · 3 multiple choice · 2 true/false.</p>{generating && <div className="generation-bars"><i/><i/><i/></div>}</section>}
    {generated && <><div className="question-list">{items.map((question,index) => { const kp=knowledgePoints.find((x)=>x.id===question.knowledgePointId)!; return <article className="question-card" key={question.id}><div className="question-index">{String(index+1).padStart(2,"0")}</div><div className="question-main"><div className="question-top"><span>{question.type.replace("_"," ")} · {question.difficulty}</span><Status value={question.qualityReview.overallStatus} /></div><h2>{question.stem}</h2><div className="option-grid">{question.options.map((option)=><div key={option.id} className={option.isCorrect ? "option correct-option" : "option"}><span>{option.label}</span>{option.text}</div>)}</div><div className="answer-line"><strong>Answer</strong> {question.options.filter((o)=>o.isCorrect).map((o)=>o.label).join(", ")} <i /> <strong>Why</strong> {question.explanation}</div></div><aside className="question-evidence"><BookOpen size={17} /><strong>Source evidence · p. {question.sourcePage}</strong><p>“{question.sourceQuote}”</p><span>{kp.code} · {curriculumStandards.find((s)=>s.id===question.curriculumStandardId)?.code}</span></aside></article>})}</div>
    <div className="flow-next"><Sparkles /><div><strong>Question blueprint complete</strong><span>All 10 questions include a source page, quote, knowledge unit and curriculum item.</span></div><Link href="/quality" className="btn btn-primary">Quality console <ArrowRight size={16} /></Link></div></>}
  </div>;
}
