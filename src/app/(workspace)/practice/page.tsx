import { ArrowLeft, ArrowRight, BookOpen, Send } from "lucide-react";
import { questions } from "@/lib/demo-data";

export default function PracticePage() {
  const question=questions.filter(q=>q.setId==="set-02")[0];
  return <div className="page practice-page"><header className="practice-header"><div><div className="eyebrow">Student practice</div><h1>Preparation Methods</h1><p>10 questions · about 8 minutes</p></div><div className="practice-score">1 <span>/ 10</span></div></header><div className="progress-line"><div className="progress-fill" style={{width:"10%"}} /></div>
  <section className="practice-card"><div className="practice-type">Single choice</div><h2>{question.stem}</h2><div className="practice-options">{question.options.map((option)=><button key={option.id}><span>{option.label}</span>{option.text}</button>)}</div><div className="practice-nav"><button className="btn btn-secondary" disabled><ArrowLeft size={16}/> Previous</button><button className="btn btn-primary">Next <ArrowRight size={16}/></button></div></section>
  <aside className="practice-tip"><BookOpen /><p><strong>Evidence appears after submission.</strong><br />If an answer is incorrect, SkillTrace explains why and returns you to the exact teaching passage.</p></aside>
  <button className="btn btn-secondary submit-practice"><Send size={16}/> Submit practice</button></div>;
}
