import Link from "next/link";
import { ArrowRight, BookOpen, Check, FileText, GraduationCap, Link2, ShieldCheck, Sparkles, UserCheck } from "lucide-react";
import { Logo } from "@/components/logo";

const workflow = [
  ["Materials", FileText], ["Knowledge Units", BookOpen], ["Questions", Sparkles], ["Quality Review", ShieldCheck], ["Teacher Approval", UserCheck], ["Practice", GraduationCap],
] as const;

export default function HomePage() {
  return (
    <main className="landing">
      <header className="landing-nav">
        <Logo />
        <nav><Link href="#workflow">How it works</Link><Link href="/about">About</Link><Link href="/dashboard" className="btn btn-primary">Open Workspace</Link></nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <h1>SkillTrace AI</h1>
          <p className="hero-lead">From curriculum to practice,<br />every question has a source.</p>
          <p className="hero-sub">A trustworthy question-bank agent for vocational education. Built for evidence, teacher judgment and learning feedback.</p>
          <div className="button-row"><Link href="/dashboard" className="btn btn-primary">Start Demo <ArrowRight size={16} /></Link><Link href="/materials" className="btn btn-secondary">Open Teacher Workspace</Link></div>
          <div className="hero-proof"><span><Check size={15} /> Traceable</span><span><Check size={15} /> Reviewable</span><span><Check size={15} /> Curriculum-aligned</span></div>
        </div>

        <div className="hero-trace panel" aria-label="Example evidence trace">
          <div className="panel-head"><h2>Evidence trace</h2><span className="status status-pass">Ready for approval</span></div>
          <div className="panel-body trace">
            <div className="trace-step"><div className="trace-icon"><FileText size={17} /></div><div className="trace-copy"><strong>Source material <span>p. 13</span></strong><span>Original teaching notes · Straight-blade requirements</span></div></div>
            <div className="trace-step"><div className="trace-icon"><BookOpen size={17} /></div><div className="trace-copy"><strong>Knowledge unit <span>KU-04</span></strong><span>Guide-hand safety · 直刀法的持料手要求</span></div></div>
            <div className="trace-step"><div className="trace-icon"><Sparkles size={17} /></div><div className="trace-copy"><strong>Question <span>Q-05</span></strong><span>How should the guide fingertips be positioned?</span></div></div>
            <div className="trace-step"><div className="trace-icon"><ShieldCheck size={17} /></div><div className="trace-copy"><strong>Review status</strong><span>7 quality checks passed · Evidence confirmed</span></div></div>
          </div>
        </div>
      </section>

      <section id="workflow" className="workflow-section">
        <div className="section-title"><h2>One accountable workflow</h2><p>Every output keeps its connection to the source.</p></div>
        <div className="workflow-rail">
          {workflow.map(([label, Icon], index) => <div className="workflow-item" key={label}><div className="workflow-icon"><Icon size={22} /></div><span>{label}</span>{index < workflow.length - 1 && <ArrowRight className="workflow-arrow" size={18} />}</div>)}
        </div>
      </section>

      <section className="features-section">
        <article><Link2 /><h3>Traceable</h3><p>A visible evidence trail connects every answer to the exact source page, quote, atomic knowledge unit and curriculum item.</p></article>
        <article><ShieldCheck /><h3>Reviewable</h3><p>Deterministic rules and seven AI checks block unsupported questions before they reach a teacher or student.</p></article>
        <article><BookOpen /><h3>Curriculum-aligned</h3><p>Assessment coverage stays grounded in the learning outcomes teachers are accountable for.</p></article>
      </section>

      <footer className="landing-footer"><Logo /><p>技能知源 · A Build Week education track MVP</p><Link href="/dashboard">Enter the demo <ArrowRight size={15} /></Link></footer>
    </main>
  );
}
