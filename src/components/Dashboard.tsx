"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { Activity, ArrowUpRight, Award, BookOpen, CalendarDays, ChevronDown, GraduationCap, LockKeyhole, MapPin, Sparkles, Trophy } from "lucide-react";
import { students } from "@/data/demo";

const JourneyScene = dynamic(() => import("@/components/JourneyScene"), { ssr: false, loading: () => <div className="scene-loading">Preparing your 3D journey…</div> });

export default function Dashboard() {
  const [studentId, setStudentId] = useState(students[0].id);
  const student = useMemo(() => students.find((s) => s.id === studentId) ?? students[0], [studentId]);
  const [selectedId, setSelectedId] = useState(student.milestones.find((m) => m.status === "current")?.id ?? student.milestones[0].id);
  const selected = student.milestones.find((m) => m.id === selectedId) ?? student.milestones[0];

  function changeStudent(id: string) {
    setStudentId(id);
    const next = students.find((s) => s.id === id) ?? students[0];
    setSelectedId(next.milestones.find((m) => m.status === "current")?.id ?? next.milestones[0].id);
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">AJ</div><div><strong>AIU Journey</strong><span>STUDENT EXPERIENCE</span></div></div>
        <div className="side-label">WORKSPACE</div>
        <a className="nav-item active"><Activity size={17}/> Overview</a>
        <a className="nav-item"><MapPin size={17}/> My journey</a>
        <a className="nav-item"><Trophy size={17}/> Achievements</a>
        <a className="nav-item"><BookOpen size={17}/> Academics</a>
        <div className="sidebar-bottom"><div className="mini-campus"><GraduationCap size={21}/><span>Every milestone<br/>moves you forward.</span></div><div className="version">MVP PREVIEW · 0.1.0</div></div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div><div className="eyebrow">MONDAY, NOVEMBER 23, 2026</div><h1>Your student journey</h1></div>
          <div className="profile-select-wrap">
            <div className="avatar-small">{student.initials}</div>
            <div className="profile-select"><select value={student.id} onChange={(e) => changeStudent(e.target.value)} aria-label="Choose demo student">{students.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select><span>DEMO PROFILE</span></div>
            <ChevronDown size={15} className="select-chevron"/>
          </div>
        </header>

        <section className="welcome-row">
          <div><div className="eyebrow mint">YOUR STORY, YOUR PROGRESS</div><h2>Welcome back, {student.name.split(" ")[0]} <span>✦</span></h2><p>{student.program} · {student.faculty}</p></div>
          <div className="semester-pill"><CalendarDays size={15}/> Semester {student.semester}</div>
        </section>

        <section className="stats-grid">
          <div className="stat-card"><div className="stat-top"><span>Current GPA</span><BookOpen size={17}/></div><div className="stat-value">{student.gpa.toFixed(2)}<small>/ 4.00</small></div><div className="stat-foot"><span className="positive">●</span> Academic performance</div></div>
          <div className="stat-card"><div className="stat-top"><span>Journey progress</span><Activity size={17}/></div><div className="stat-value">{student.progress}<small>%</small></div><div className="progress-track"><div style={{ width: `${student.progress}%` }}/></div><div className="stat-foot">Across your academic journey</div></div>
          <div className="stat-card"><div className="stat-top"><span>Credits earned</span><GraduationCap size={17}/></div><div className="stat-value">{student.credits}<small> credits</small></div><div className="stat-foot">Academic credits completed</div></div>
          <div className="stat-card"><div className="stat-top"><span>Achievements</span><Award size={17}/></div><div className="stat-value">{student.badges.length}<small> badges</small></div><div className="stat-foot">Milestones worth celebrating</div></div>
        </section>

        <section className="journey-heading"><div><div className="eyebrow">EXPLORE YOUR STORY</div><h3>My 3D journey</h3></div><div className="live-tag"><span/> INTERACTIVE PREVIEW</div></section>
        <section className="journey-layout">
          <div className="scene-card"><JourneyScene milestones={student.milestones} selectedId={selectedId} onSelect={setSelectedId}/><div className="scene-legend"><span><i className="dot done"/> Completed</span><span><i className="dot current"/> In progress</span><span><i className="dot locked"/> Locked</span></div></div>
          <div className="milestone-panel">
            <div className="panel-label"><MapPin size={15}/> SELECTED MILESTONE</div>
            <div className="milestone-icon"><Sparkles size={22}/></div>
            <h4>{selected.title}</h4><p className="milestone-short">{selected.short}</p>
            <div className={`status-chip ${selected.status}`}>{selected.status === "completed" ? "✓ Completed" : selected.status === "current" ? "◉ In progress" : <><LockKeyhole size={12}/> Locked</>}</div>
            <div className="panel-divider"/>
            <div className="detail-label">ABOUT THIS STAGE</div><p className="detail-text">{selected.detail}</p>
            <div className="detail-row"><span>Date</span><strong>{selected.date}</strong></div>
            <div className="detail-row"><span>Journey stage</span><strong>{student.milestones.findIndex((m) => m.id === selected.id) + 1} of {student.milestones.length}</strong></div>
            <button className="next-button" onClick={() => { const i = student.milestones.findIndex((m) => m.id === selected.id); setSelectedId(student.milestones[(i + 1) % student.milestones.length].id); }}>Explore next stage <ArrowUpRight size={16}/></button>
          </div>
        </section>

        <section className="bottom-grid">
          <div className="bottom-card"><div className="bottom-title"><div><div className="eyebrow">COLLECTED ALONG THE WAY</div><h3>Your achievements</h3></div><Award size={19}/></div><div className="badge-list">{student.badges.map((b, i) => <div className="achievement" key={b}><div className={`badge-icon badge-${i % 3}`}><Trophy size={17}/></div><div><strong>{b}</strong><span>Achievement unlocked</span></div></div>)}</div></div>
          <div className="bottom-card quote-card"><div className="eyebrow">A LITTLE REMINDER</div><div className="quote-mark">“</div><h3>Every great journey begins with a single step.</h3><p>Your progress is made of small moments. Keep going.</p><div className="quote-foot">AIU JOURNEY <span>✦</span></div></div>
        </section>
        <footer>AIU JOURNEY · ACADEMIC PROTOTYPE <span>Fictional demo data · Not connected to university records</span></footer>
      </section>
    </main>
  );
}
