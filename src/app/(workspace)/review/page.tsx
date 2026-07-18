import { BookOpen, Check, RotateCcw, Send, X } from "lucide-react";
import { curriculumStandards, knowledgePoints, questions } from "@/lib/demo-data";
import { Status } from "@/components/status";

export default function ReviewPage() {
  const question = questions[0]; const kp=knowledgePoints[0];
  return <div className="page">
    <header className="page-header"><div><div className="eyebrow">Human-in-the-loop approval</div><h1>Teacher review</h1><p>AI recommends. Teachers edit, decide and publish.</p></div><button className="btn btn-primary"><Check size={17} /> Approve All Passed</button></header>
    <div className="review-progress"><div><strong>1 of 10</strong><span> current question</span></div><div className="progress-line"><div className="progress-fill" style={{width:"10%"}} /></div><span>0 approved · 10 pending</span></div>
    <div className="review-layout section-gap"><aside className="review-queue panel">{questions.filter((q)=>q.setId==="set-01").map((q,index)=><div key={q.id} className={index===0?"queue-item queue-active":"queue-item"}><span>{index+1}</span><div><strong>{q.type.replace("_"," ")}</strong><small>{q.stem.slice(0,34)}…</small></div><Status value={q.teacherDecision.decision} /></div>)}</aside>
    <section className="panel review-editor"><div className="panel-head"><h2>Question 01</h2><Status value={question.qualityReview.overallStatus} /></div><div className="panel-body"><label className="field-label" htmlFor="question-stem">Question stem</label><textarea id="question-stem" className="text-field" defaultValue={question.stem} rows={3} />
    <div className="edit-options">{question.options.map((option)=><label key={option.id}><span>{option.label}</span><input defaultValue={option.text} aria-label={`Option ${option.label}`} /><b>{option.isCorrect?"Correct":"Distractor"}</b></label>)}</div>
    <label className="field-label" htmlFor="explanation">Answer explanation</label><textarea id="explanation" className="text-field" defaultValue={question.explanation} rows={3} /></div><div className="review-actions"><button className="btn btn-danger"><X size={16} /> Reject</button><button className="btn btn-secondary"><RotateCcw size={16} /> Request Regeneration</button><button className="btn btn-primary"><Check size={16} /> Approve</button></div></section>
    <aside className="panel evidence-side"><div className="panel-head"><h2>Source evidence</h2><BookOpen size={18}/></div><div className="panel-body"><div className="source-callout"><span>p. {question.sourcePage}</span><blockquote>“{question.sourceQuote}”</blockquote></div><dl><dt>Knowledge unit</dt><dd>{kp.code} · {kp.name}</dd><dt>Curriculum</dt><dd>{curriculumStandards.find(s=>s.id===question.curriculumStandardId)?.code} · {curriculumStandards.find(s=>s.id===question.curriculumStandardId)?.title}</dd></dl></div></aside></div>
    <div className="publish-bar"><div><strong>Set not published</strong><span>Approve all eligible questions to unlock student practice.</span></div><button className="btn btn-primary" disabled><Send size={16}/> Publish Question Set</button></div>
  </div>;
}
