"use client";

import { ArrowLeft, ArrowRight, BookOpen, Check, RefreshCcw, Send, X } from "lucide-react";
import { useMemo, useState } from "react";
import { knowledgePoints, questions } from "@/lib/demo-data";
import { useAppState } from "@/lib/app-state";

const practiceQuestions = questions.filter((q) => q.setId === "set-02");
const equalAnswers = (left: string[] = [], right: string[] = []) => left.length === right.length && [...left].sort().every((value, index) => value === [...right].sort()[index]);

export default function PracticePage() {
  const { practiceAnswers, practiceSubmitted, answer, submitPractice, resetPractice, published } = useAppState();
  const [index, setIndex] = useState(0);
  const question = practiceQuestions[index];
  const selected = practiceAnswers[question.id] ?? [];
  const results = useMemo(() => practiceQuestions.map((item) => ({ question: item, correct: equalAnswers(practiceAnswers[item.id], item.correctOptionIds) })), [practiceAnswers]);
  const score = Math.round((results.filter((item) => item.correct).length / practiceQuestions.length) * 100);
  const incorrect = results.filter((item) => !item.correct);
  const answeredCount = Object.keys(practiceAnswers).filter((id) => practiceQuestions.some((item) => item.id === id)).length;
  const doSubmit = () => { submitPractice(); window.scrollTo({top:0,behavior:"smooth"}); };

  if (practiceSubmitted) return <div className="page practice-page"><section className="result-hero"><div className="result-ring"><strong>{score}</strong><span>/ 100</span></div><div><div className="eyebrow">Practice complete</div><h1>{score >= 80 ? "Strong source-grounded understanding." : "Your evidence review is ready."}</h1><p>{results.filter((item)=>item.correct).length} of 10 correct · {incorrect.length} knowledge gaps found</p></div></section>
    <section className="feedback-summary"><div><strong>{score}%</strong><span>Accuracy</span></div><div><strong>{incorrect.length}</strong><span>Error knowledge points</span></div><div><strong>{new Set(incorrect.map((item)=>item.question.knowledgePointId)).size}</strong><span>Recommended units</span></div></section>
    <div className="feedback-list">{incorrect.map(({question:item})=>{const kp=knowledgePoints.find((unit)=>unit.id===item.knowledgePointId)!;return <article className="feedback-card" key={item.id}><div className="feedback-question"><X/><div><span>{kp.code} · {kp.name}</span><h2>{item.stem}</h2><p><strong>Your answer:</strong> {item.options.filter((option)=>practiceAnswers[item.id]?.includes(option.id)).map((option)=>option.label).join(", ") || "Not answered"} · <strong>Correct:</strong> {item.options.filter((option)=>option.isCorrect).map((option)=>option.label).join(", ")}</p></div></div><div className="why-panel"><h3>Why this answer is correct</h3><p>{item.explanation}</p></div><div className="source-review"><BookOpen/><div><strong>Return to the source · p. {item.sourcePage}</strong><blockquote>“{item.sourceQuote}”</blockquote><span>Easy to confuse: {kp.confusionPoint}</span></div></div></article>})}</div>
    <section className="recommendation"><div><div className="eyebrow">Recommended next step</div><h2>Revisit {incorrect.length ? knowledgePoints.find((unit)=>unit.id===incorrect[0].question.knowledgePointId)?.name : "straight-blade foundations"}</h2><p>Review the quoted teaching passage, then repeat this set.</p></div><button className="btn btn-primary" onClick={()=>{resetPractice();setIndex(0);}}><RefreshCcw size={16}/> Practice Again</button></section></div>;

  return <div className="page practice-page"><header className="practice-header"><div><div className="eyebrow">Student practice {published ? "· Published set" : "· Demo preview"}</div><h1>Preparation Methods</h1><p>10 questions · about 8 minutes</p></div><div className="practice-score">{index+1} <span>/ 10</span></div></header><div className="progress-line"><div className="progress-fill" style={{width:`${((index+1)/10)*100}%`}} /></div>
  <section className="practice-card"><div className="practice-type">{question.type === "single" ? "Single choice" : question.type === "multiple" ? "Multiple choice · select all that apply" : "True or false"}</div><h2>{question.stem}</h2><div className="practice-options">{question.options.map((option)=>{const active=selected.includes(option.id);return <button className={active?"practice-option-active":""} onClick={()=>answer(question.id,option.id,question.type==="multiple")} key={option.id}><span>{active?<Check size={14}/>:option.label}</span>{option.text}</button>})}</div><div className="practice-nav"><button className="btn btn-secondary" disabled={index===0} onClick={()=>setIndex(index-1)}><ArrowLeft size={16}/> Previous</button>{index<practiceQuestions.length-1?<button className="btn btn-primary" disabled={selected.length===0} onClick={()=>setIndex(index+1)}>Next <ArrowRight size={16}/></button>:<button className="btn btn-primary" disabled={answeredCount<10} onClick={doSubmit}><Send size={16}/> Submit answers</button>}</div></section>
  <aside className="practice-tip"><BookOpen /><p><strong>Evidence appears after submission.</strong><br />If an answer is incorrect, SkillTrace explains why and returns you to the exact teaching passage.</p></aside>
  <div className="practice-dots">{practiceQuestions.map((item,itemIndex)=><button aria-label={`Go to question ${itemIndex+1}`} onClick={()=>setIndex(itemIndex)} key={item.id} className={`${itemIndex===index?"current":""} ${practiceAnswers[item.id]?.length?"answered":""}`}>{itemIndex+1}</button>)}</div></div>;
}
