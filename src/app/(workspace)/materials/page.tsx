"use client";

import { BookOpen, Check, FileCheck2, FileText, LoaderCircle, ScanSearch } from "lucide-react";
import { useState } from "react";
import { curriculumStandards, sourceDocuments } from "@/lib/demo-data";
import { useAppState } from "@/lib/app-state";

export default function MaterialsPage() {
  const textbook = sourceDocuments[0];
  const { materialsAnalyzed, setMaterialsAnalyzed } = useAppState();
  const [analyzing, setAnalyzing] = useState(false);
  const [step, setStep] = useState(materialsAnalyzed ? 4 : 0);
  const stages = ["Reading textbook", "Extracting concepts", "Aligning curriculum", "Creating traceable knowledge units"];
  const analyze = async () => {
    setAnalyzing(true); setStep(0);
    for (let index = 1; index <= stages.length; index++) {
      await new Promise((resolve) => window.setTimeout(resolve, 380)); setStep(index);
    }
    setMaterialsAnalyzed(true); setAnalyzing(false);
  };
  return <div className="page">
    <header className="page-header"><div><div className="eyebrow">Source grounding</div><h1>Materials & curriculum</h1><p>Original demonstration content, aligned at paragraph level. Each teaching passage stays short enough to audit.</p></div><button className="btn btn-primary" onClick={analyze} disabled={analyzing}>{analyzing ? <LoaderCircle className="animate-spin" size={17} /> : materialsAnalyzed ? <Check size={17}/> : <ScanSearch size={17} />} {analyzing ? "Analyzing…" : materialsAnalyzed ? "Analysis Complete" : "Analyze Materials"}</button></header>
    {(analyzing || materialsAnalyzed) && <section className="analysis-progress"><div className="analysis-head"><strong>{analyzing ? "Analyzing source package" : "Analysis complete"}</strong><span>{Math.round((step/stages.length)*100)}%</span></div><div className="progress-line"><div className="progress-fill" style={{width:`${(step/stages.length)*100}%`}} /></div><div className="analysis-stages">{stages.map((label,index)=><div className={index < step ? "stage-done" : index === step && analyzing ? "stage-active" : ""} key={label}>{index < step ? <Check size={14}/> : <span>{index+1}</span>} {label}</div>)}</div></section>}
    <div className="source-meta"><div><FileText /><span><strong>{textbook.title}</strong><small>8 teaching passages · pages 12–24</small></span></div><div><FileCheck2 /><span><strong>{sourceDocuments[1].title}</strong><small>5 curriculum outcomes</small></span></div></div>
    <div className="split section-gap"><section className="panel"><div className="panel-head"><h2>Teaching material · 自编示例教材</h2><span className="text-xs text-[#5e6a79]">Original demo content</span></div><div className="source-sections">{textbook.sections.map((section) => <article key={section.id}><div className="source-page">p. {section.page}</div><div><h3>{section.chapter}</h3><p>{section.text}</p><div className="keyword-row">{section.keywords.map((word) => <span key={word}>{word}</span>)}</div></div></article>)}</div></section>
    <aside className="panel curriculum-panel"><div className="panel-head"><h2>Curriculum alignment</h2><BookOpen size={18} /></div><div className="panel-body">{curriculumStandards.map((standard) => <div className="curriculum-item" key={standard.id}><span>{standard.code}</span><h3>{standard.title}</h3><p>{standard.description}</p></div>)}</div></aside></div>
  </div>;
}
