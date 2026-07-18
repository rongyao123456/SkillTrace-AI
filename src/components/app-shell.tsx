"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, CircleHelp, ClipboardCheck, FileText, GraduationCap, LayoutDashboard, Menu, ShieldCheck, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/logo";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/materials", label: "Materials", icon: FileText },
  { href: "/knowledge", label: "Knowledge Units", icon: BookOpen },
  { href: "/questions", label: "Question Set", icon: Sparkles },
  { href: "/quality", label: "AI Quality", icon: ShieldCheck },
  { href: "/review", label: "Teacher Review", icon: ClipboardCheck },
  { href: "/practice", label: "Student Practice", icon: GraduationCap },
  { href: "/about", label: "About", icon: CircleHelp },
];

export function AppShell({ children, aiMode }: { children: React.ReactNode; aiMode: "Demo Mode" | "Live AI" }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <div className="app-frame">
      <header className="mobile-topbar">
        <Logo />
        <button className="icon-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      </header>
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand"><Logo /></div>
        <nav className="sidebar-nav" aria-label="Product navigation">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className={pathname === href ? "nav-link nav-active" : "nav-link"}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
            </Link>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div className="mode-row"><span className="mode-dot" /> <span>{aiMode}</span></div>
          <p>{aiMode === "Demo Mode" ? <>Local mock AI<br />No API key required</> : <>OpenAI Responses API<br />Structured output enabled</>}</p>
        </div>
      </aside>
      {open && <button className="sidebar-scrim" onClick={() => setOpen(false)} aria-label="Close navigation" />}
      <main className="app-main">
        <div className="app-topline">
          <div className="mode-row"><span className="mode-dot" /> {aiMode}</div>
          <div className="teacher-chip">TL</div>
        </div>
        {children}
      </main>
    </div>
  );
}
