"use client";

import { useEffect, useMemo, useState } from "react";
import { Award, ChevronLeft, ChevronRight, GraduationCap, Pause, Play, Sparkles, Trophy, X } from "lucide-react";
import { students } from "@/data/demo";
import { ChibiSvg } from "@/components/Chibi";

export default function ShowcaseKiosk({ onExit }: { onExit: () => void }) {
  const student = students[0];
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const milestones = student.milestones;
  const current = milestones[active];
  const earned = useMemo(() => student.badges.slice(0, 4), [student.badges]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setProgress(value => {
        if (value >= 100) {
          setActive(index => (index + 1) % milestones.length);
          return 0;
        }
        return value + 5;
      });
    }, 350);
    return () => window.clearInterval(timer);
  }, [playing, milestones.length]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onExit();
      if (event.key === "ArrowRight") { setActive(index => (index + 1) % milestones.length); setProgress(0); }
      if (event.key === "ArrowLeft") { setActive(index => (index - 1 + milestones.length) % milestones.length); setProgress(0); }
      if (event.key === " ") { event.preventDefault(); setPlaying(value => !value); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onExit, milestones.length]);

  const change = (index: number) => { setActive((index + milestones.length) % milestones.length); setProgress(0); };

  return (
    <main className="showcase-kiosk" aria-label="AIU student journey public display">
      <div className="kiosk-topline"><span className="kiosk-mark">AIU <i>✦</i></span><span>STUDENT JOURNEY · INTERACTIVE SHOWCASE</span><button onClick={onExit} aria-label="Exit showcase"><X/></button></div>
      <section className="kiosk-hero">
        <div className="kiosk-copy">
          <span className="kiosk-eyebrow"><Sparkles size={15}/> ONE CAMPUS. MANY CHAPTERS.</span>
          <h1>Every student has<br/><em>a story worth showing.</em></h1>
          <p>Meet {student.name.split(" ")[0]} and follow a journey from the first day at AIU to new skills, opportunities and the next big step.</p>
          <div className="kiosk-profile"><div className="kiosk-avatar">🎓</div><div><b>{student.name.split(" ")[0]}</b><small>{student.program} · {student.faculty}</small></div><span>STUDENT STORY</span></div>
          <div className="kiosk-metrics">
            <div><b>{student.credits}</b><small>credits earned*</small></div>
            <div><b>{student.badges.length}</b><small>achievements*</small></div>
            <div><b>{student.progress}%</b><small>journey progress*</small></div>
          </div>
          <small className="kiosk-footnote">*Illustrative demo profile values. Not connected to live AIU student systems.</small>
        </div>
        <div className="kiosk-visual" aria-hidden="true">
          <div className="kiosk-sun">☀</div><div className="kiosk-mountain mountain-a"/><div className="kiosk-mountain mountain-b"/>
          <div className="kiosk-path"/>
          <div className="kiosk-figure"><ChibiSvg style="girl"/></div>
          <span className="kiosk-sticker sticker-one">✦</span><span className="kiosk-sticker sticker-two">♡</span>
          <div className="kiosk-seal">БИЛИМ<br/><small>KNOWLEDGE</small></div>
        </div>
      </section>
      <section className="kiosk-timeline">
        <div className="kiosk-section-head"><div><span>THE STORY SO FAR</span><h2>From first year to what comes next</h2></div><div className="kiosk-controls"><button onClick={() => setPlaying(value => !value)} aria-label={playing ? "Pause story" : "Play story"}>{playing ? <Pause/> : <Play/>}</button><button onClick={() => change(active - 1)} aria-label="Previous milestone"><ChevronLeft/></button><button onClick={() => change(active + 1)} aria-label="Next milestone"><ChevronRight/></button></div></div>
        <div className="kiosk-track" role="tablist" aria-label="Student journey milestones">
          {milestones.map((item, index) => <button key={item.id} role="tab" aria-selected={active === index} className={active === index ? "kiosk-stop active" : "kiosk-stop"} onClick={() => change(index)}>
            <span className="kiosk-stop-dot">{index === 0 ? "✧" : index === milestones.length - 1 ? "→" : "✦"}</span><small>{item.date}</small><b>{item.title}</b><span>{item.short}</span>
          </button>)}
        </div>
        <div className="kiosk-detail">
          <div className="kiosk-detail-icon">{["🎓","📚","🎮","✈️","🚀"][active] ?? "✦"}</div>
          <div className="kiosk-detail-copy"><small>CHAPTER {String(active + 1).padStart(2,"0")} · {current.date}{current.status === "locked" ? " · FUTURE GOAL" : ""}</small><h3>{current.title}</h3><p>{current.detail}</p></div>
          <div className="kiosk-outcome"><b>WHAT THIS CHAPTER BUILT</b><span>{active === 0 ? "A new beginning · curiosity · courage" : active === 1 ? "Learning habits · academic foundations · independence" : active === 2 ? "Creative teamwork · game design · prototyping" : active === 3 ? "Adaptability · global perspective · confidence" : active === 4 ? "Portfolio · professional direction · future goals" : "Degree completion · final portfolio · next step"}</span></div>
        </div>
        <div className="kiosk-progress"><span style={{width: progress + "%"}}/></div>
      </section>
      <footer className="kiosk-footer"><div><Trophy/><span><b>Achievements collected</b><small>{earned.join(" · ")}</small></span></div><div><GraduationCap/><span><b>The next chapter is yours</b><small>Explore your interests, build something meaningful, leave your mark.</small></span></div><div className="kiosk-demo-label"><Award/> PUBLIC DISPLAY DEMO</div></footer>
    </main>
  );
}
