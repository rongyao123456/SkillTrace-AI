import { BookOpen, FileCheck2, FileText, ScanSearch } from "lucide-react";
import { curriculumStandards, sourceDocuments } from "@/lib/demo-data";

export default function MaterialsPage() {
  const textbook = sourceDocuments[0];
  return <div className="page">
    <header className="page-header"><div><div className="eyebrow">Source grounding</div><h1>Materials & curriculum</h1><p>Original demonstration content, aligned at paragraph level. Each teaching passage stays short enough to audit.</p></div><button className="btn btn-primary"><ScanSearch size={17} /> Analyze Materials</button></header>
    <div className="source-meta"><div><FileText /><span><strong>{textbook.title}</strong><small>8 teaching passages · pages 12–24</small></span></div><div><FileCheck2 /><span><strong>{sourceDocuments[1].title}</strong><small>5 curriculum outcomes</small></span></div></div>
    <div className="split section-gap"><section className="panel"><div className="panel-head"><h2>Teaching material · 自编示例教材</h2><span className="text-xs text-[#5e6a79]">Original demo content</span></div><div className="source-sections">{textbook.sections.map((section) => <article key={section.id}><div className="source-page">p. {section.page}</div><div><h3>{section.chapter}</h3><p>{section.text}</p><div className="keyword-row">{section.keywords.map((word) => <span key={word}>{word}</span>)}</div></div></article>)}</div></section>
    <aside className="panel curriculum-panel"><div className="panel-head"><h2>Curriculum alignment</h2><BookOpen size={18} /></div><div className="panel-body">{curriculumStandards.map((standard) => <div className="curriculum-item" key={standard.id}><span>{standard.code}</span><h3>{standard.title}</h3><p>{standard.description}</p></div>)}</div></aside></div>
  </div>;
}
