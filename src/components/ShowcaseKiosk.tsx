"use client";

import { useEffect, useMemo, useState } from "react";
import { Award, ChevronLeft, ChevronRight, GraduationCap, Pause, Play, Sparkles, Trophy, X } from "lucide-react";
import { students } from "@/data/demo";
import { ChibiSvg } from "@/components/Chibi";

const outcomes = [
  "Curiosity · courage · a new academic direction",
  "Learning habits · academic foundations · independence",
  "Creative teamwork · game design · prototyping",
  "Adaptability · global perspective · confidence",
  "Portfolio building · professional direction · future goals",
  "Degree completion · final portfolio · the next step",
];
const icons = ["🎓", "📚", "🎮", "✈️", "🚀", "🌟"];

export default function ShowcaseKiosk({ onExit }: { onExit: () => void }) {
  const student = students[0];
  const milestones = student.milestones;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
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
        return value + 2;
      });
    }, 140);
    return () => window.clearInterval(timer);
  }, [playing, milestones.length]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onExit();
      if (event.key === "ArrowRight") change(1);
      if (event.key === "ArrowLeft") change(-1);
      if (event.key === " ") { event.preventDefault(); setPlaying(value => !value); }
    };
    function change(delta: number) {
      setActive(index => (index + delta + milestones.length) % milestones.length);
      setProgress(0);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onExit, milestones.length]);

  const change = (index: number) => {
    setActive((index + milestones.length) % milestones.length);
    setProgress(0);
  };

  return (
    <main className="commission-kiosk" aria-label="AIU student journey public display">
      <style jsx global>{`
        .commission-kiosk{min-height:100svh;width:100%;padding:clamp(16px,2.4vw,36px);display:grid;grid-template-rows:auto minmax(210px,.85fr) auto auto;gap:clamp(14px,1.8vh,22px);overflow-x:hidden;background:radial-gradient(ellipse at 82% 18%,#f4dfc4 0,transparent 30%),radial-gradient(ellipse at 10% 85%,#dcebe0 0,transparent 32%),linear-gradient(135deg,#f8f2e7,#fffaf2 55%,#f2eee3);color:#294d60;font-family:Nunito,Quicksand,sans-serif}
        .commission-kiosk *{box-sizing:border-box}
        .ck-top{display:flex;align-items:center;justify-content:space-between;gap:16px;min-width:0}
        .ck-brand{display:flex;align-items:center;gap:12px;font-weight:1000;letter-spacing:.13em;color:#31556a}
        .ck-brand-mark{width:42px;height:42px;display:grid;place-items:center;border-radius:14px;background:#a85c4d;color:#fff8ed;font-family:Georgia,serif;font-size:17px;box-shadow:0 5px 14px #9a5a4630}
        .ck-topline{font-size:clamp(8px,.75vw,11px);letter-spacing:.17em;font-weight:900;color:#9a7661}
        .ck-exit,.ck-control{display:grid;place-items:center;width:38px;height:38px;border:1px solid #d9c9b1;border-radius:50%;background:#fffaf2;color:#536d68;cursor:pointer}
        .ck-hero{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(230px,.9fr);gap:clamp(16px,3vw,42px);align-items:center;min-height:0;padding:clamp(18px,2.6vw,36px);border:1px solid #e6d8c3;border-radius:26px;background:#fffaf0d9;box-shadow:0 14px 40px #5b514018}
        .ck-eyebrow{display:flex;align-items:center;gap:8px;color:#a45e4e;font-size:10px;font-weight:1000;letter-spacing:.15em}
        .ck-hero h1{margin:12px 0 9px;font:500 clamp(29px,3.2vw,48px)/1.05 Georgia,serif;letter-spacing:-.03em;color:#294d60}
        .ck-hero h1 em{color:#a65d4d;font-style:italic}
        .ck-intro{max-width:620px;margin:0;color:#77766d;font-size:clamp(11px,.95vw,14px);line-height:1.6}
        .ck-profile{display:flex;align-items:center;gap:11px;margin-top:18px}
        .ck-avatar{width:42px;height:42px;display:grid;place-items:center;border-radius:14px;background:#f0e2d0;font-size:21px}
        .ck-profile b,.ck-profile small{display:block}
        .ck-profile b{font-size:14px;color:#31556a}
        .ck-profile small{margin-top:3px;font-size:9px;color:#8a8174}
        .ck-stats{display:flex;flex-wrap:wrap;gap:clamp(15px,2.4vw,34px);margin-top:18px}
        .ck-stat b,.ck-stat small{display:block}
        .ck-stat b{font:600 clamp(20px,2vw,27px) Georgia,serif;color:#a65d4d}
        .ck-stat small{margin-top:2px;color:#81796d;font-size:9px}
        .ck-demo-note{display:block;margin-top:11px;color:#928a7d;font-size:8px;line-height:1.4}
        .ck-art{position:relative;display:grid;place-items:center;min-height:190px;height:100%;overflow:hidden;border-radius:22px;background:linear-gradient(160deg,#d9e8dc,#f3e5cd 68%,#f5d9c9)}
        .ck-art:before,.ck-art:after{content:"";position:absolute;bottom:-20%;width:80%;height:72%;border-radius:50% 50% 0 0;background:#9ebc99;opacity:.5}
        .ck-art:before{left:-18%;transform:rotate(-13deg)}.ck-art:after{right:-20%;background:#d6b38d;transform:rotate(12deg)}
        .ck-sun{position:absolute;right:13%;top:12%;width:44px;height:44px;border-radius:50%;background:#f5cf7d;box-shadow:0 0 0 12px #f5cf7d35}
        .ck-figure{position:absolute;z-index:2;bottom:2%;height:88%;width:42%;display:grid;place-items:end center;animation:ck-float 3.8s ease-in-out infinite}
        .ck-figure .cb{height:100%;width:100%;filter:drop-shadow(0 10px 7px #43524b40)}
        .ck-seal{position:absolute;z-index:3;left:8%;bottom:9%;padding:8px 11px;border:1px solid #c7a77b;border-radius:12px;background:#fff8e9df;color:#a45d4e;font:700 12px Georgia,serif;text-align:center;letter-spacing:.08em}
        .ck-seal small{display:block;margin-top:3px;font:800 7px Nunito,sans-serif;color:#667e70}
        .ck-timeline{padding:0 2px}
        .ck-section-head{display:flex;align-items:end;justify-content:space-between;gap:14px}
        .ck-section-head small{font-size:9px;font-weight:1000;letter-spacing:.16em;color:#a45e4e}
        .ck-section-head h2{margin:4px 0 0;font:500 clamp(19px,2vw,27px) Georgia,serif;color:#294d60}
        .ck-controls{display:flex;gap:7px;flex-shrink:0}
        .ck-control{width:34px;height:34px}
        .ck-track{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px;margin-top:15px}
        .ck-stop{min-width:0;min-height:112px;padding:12px 11px;text-align:left;border:1px solid #e1d4c0;border-radius:15px;background:#fffaf2;color:#6c716a;cursor:pointer;display:flex;flex-direction:column;align-items:flex-start;gap:5px;transition:border-color .2s,transform .2s,box-shadow .2s}
        .ck-stop:hover{transform:translateY(-2px);box-shadow:0 7px 16px #544b3212}
        .ck-stop.active{border-color:#ad6755;background:#f8eee2;box-shadow:inset 0 0 0 1px #ad675533}
        .ck-stop-dot{width:25px;height:25px;display:grid;place-items:center;border-radius:9px;background:#eee3d2;color:#a45d4e;font-size:13px}
        .ck-stop small{font-size:8px;font-weight:900;letter-spacing:.08em;color:#a45d4e}
        .ck-stop b{font:600 clamp(11px,.95vw,14px) Georgia,serif;color:#31556a;line-height:1.2}
        .ck-stop span:last-child{font-size:9px;line-height:1.35;color:#858177}
        .ck-detail{display:grid;grid-template-columns:42px minmax(0,1fr) minmax(180px,.6fr);align-items:center;gap:13px;margin-top:11px;padding:12px 15px;border:1px solid #e2d5c2;border-radius:16px;background:#fffaf0d9}
        .ck-detail-icon{width:40px;height:40px;display:grid;place-items:center;border-radius:12px;background:#f0e2d0;font-size:22px}
        .ck-detail small{font-size:8px;font-weight:1000;letter-spacing:.12em;color:#a45d4e}
        .ck-detail h3{margin:3px 0;font:600 17px Georgia,serif;color:#294d60}
        .ck-detail p{margin:0;font-size:10px;line-height:1.45;color:#77766d}
        .ck-outcome{padding-left:14px;border-left:1px solid #dfd3c2}
        .ck-outcome b,.ck-outcome span{display:block}
        .ck-outcome b{font-size:8px;letter-spacing:.12em;color:#a45d4e}
        .ck-outcome span{margin-top:4px;font-size:10px;line-height:1.4;color:#536e65}
        .ck-progress{height:3px;margin-top:9px;border-radius:9px;background:#e4dacb;overflow:hidden}
        .ck-progress span{display:block;height:100%;background:#a65d4d;transition:width .15s linear}
        .ck-footer{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-top:3px}
        .ck-foot-group{display:flex;align-items:center;gap:9px;min-width:0}
        .ck-foot-group>svg{flex-shrink:0;color:#a65d4d}
        .ck-foot-group b,.ck-foot-group small{display:block}
        .ck-foot-group b{font:600 12px Georgia,serif;color:#31556a}
        .ck-foot-group small{max-width:520px;margin-top:3px;font-size:8px;line-height:1.35;color:#858177}
        .ck-public{flex-shrink:0;padding:8px 11px;border:1px solid #e0d3bf;border-radius:99px;color:#7a7569;font-size:8px;font-weight:900;letter-spacing:.1em;white-space:nowrap}
        @keyframes ck-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        @media(max-width:900px){.commission-kiosk{grid-template-rows:auto auto auto auto}.ck-hero{grid-template-columns:1fr .75fr}.ck-track{grid-template-columns:repeat(3,minmax(0,1fr))}.ck-stop{min-height:100px}}
        @media(max-width:600px){.commission-kiosk{padding:12px;gap:13px}.ck-topline{display:none}.ck-hero{grid-template-columns:1fr;padding:15px}.ck-art{min-height:155px;grid-row:1}.ck-hero h1{font-size:30px}.ck-track{grid-template-columns:repeat(2,minmax(0,1fr))}.ck-detail{grid-template-columns:36px minmax(0,1fr);padding:10px}.ck-detail-icon{width:34px;height:34px}.ck-outcome{grid-column:2;padding:8px 0 0;border-left:0;border-top:1px solid #dfd3c2}.ck-footer{align-items:flex-start;flex-direction:column}.ck-public{align-self:flex-start}}
        @media(prefers-reduced-motion:reduce){.ck-figure{animation:none!important}.ck-progress span{transition:none!important}}
      `}</style>

      <header className="ck-top">
        <div className="ck-brand"><span className="ck-brand-mark">AIU</span><span>STUDENT JOURNEY</span></div>
        <span className="ck-topline">ONE CAMPUS · MANY CHAPTERS · ONE STORY</span>
        <button className="ck-exit" onClick={onExit} aria-label="Exit showcase"><X size={17}/></button>
      </header>

      <section className="ck-hero">
        <div>
          <div className="ck-eyebrow"><Sparkles size={14}/> A STUDENT STORY, FROM DAY ONE TO GRADUATION</div>
          <h1>Every student has<br/><em>a story worth showing.</em></h1>
          <p className="ck-intro">Follow one student's journey through learning, creative projects, campus life and international experience. Each chapter shows what happened and what it helped build.</p>
          <div className="ck-profile"><div className="ck-avatar">🎓</div><div><b>{student.name.split(" ")[0]}</b><small>{student.program} · {student.faculty}</small></div></div>
          <div className="ck-stats">
            <div className="ck-stat"><b>{student.credits}</b><small>credits earned*</small></div>
            <div className="ck-stat"><b>{student.badges.length}</b><small>achievements*</small></div>
            <div className="ck-stat"><b>{student.progress}%</b><small>journey progress*</small></div>
          </div>
          <small className="ck-demo-note">Illustrative demonstration profile. Values are not connected to AIU live systems; public use requires the student's consent.</small>
        </div>
        <div className="ck-art" aria-hidden="true">
          <div className="ck-sun"/>
          <div className="ck-figure"><ChibiSvg style="girl"/></div>
          <div className="ck-seal">БИЛИМ<small>KNOWLEDGE</small></div>
        </div>
      </section>

      <section className="ck-timeline">
        <div className="ck-section-head">
          <div><small>THE STORY SO FAR</small><h2>From the first year to what comes next</h2></div>
          <div className="ck-controls">
            <button className="ck-control" onClick={() => setPlaying(value => !value)} aria-label={playing ? "Pause story" : "Play story"}>{playing ? <Pause size={15}/> : <Play size={15}/>}</button>
            <button className="ck-control" onClick={() => change(active - 1)} aria-label="Previous milestone"><ChevronLeft size={16}/></button>
            <button className="ck-control" onClick={() => change(active + 1)} aria-label="Next milestone"><ChevronRight size={16}/></button>
          </div>
        </div>
        <div className="ck-track" role="tablist" aria-label="Student journey milestones">
          {milestones.map((item, index) => <button key={item.id} role="tab" aria-selected={active === index} className={active === index ? "ck-stop active" : "ck-stop"} onClick={() => change(index)}>
            <span className="ck-stop-dot">{icons[index] ?? "✦"}</span><small>{item.date}</small><b>{item.title}</b><span>{item.short}</span>
          </button>)}
        </div>
        <div className="ck-detail">
          <div className="ck-detail-icon">{icons[active] ?? "✦"}</div>
          <div><small>CHAPTER {String(active + 1).padStart(2,"0")} · {current.date}{current.status === "locked" ? " · FUTURE GOAL" : ""}</small><h3>{current.title}</h3><p>{current.detail}</p></div>
          <div className="ck-outcome"><b>WHAT THIS CHAPTER BUILT</b><span>{outcomes[active] ?? "New experiences · skills · confidence"}</span></div>
        </div>
        <div className="ck-progress"><span style={{width: progress + "%"}}/></div>
      </section>

      <footer className="ck-footer">
        <div className="ck-foot-group"><Trophy size={21}/><span><b>Achievements collected</b><small>{earned.join(" · ")}</small></span></div>
        <div className="ck-foot-group"><GraduationCap size={22}/><span><b>The next chapter is yours</b><small>Explore your interests, build something meaningful, leave your mark.</small></span></div>
        <span className="ck-public"><Award size={13} style={{display:"inline",verticalAlign:"middle",marginRight:5}}/> PUBLIC DISPLAY DEMO</span>
      </footer>
    </main>
  );
}
