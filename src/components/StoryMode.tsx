"use client";

import { useEffect, useMemo, useState } from "react";
import { Pause, Play, RotateCcw, MapPinned, ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./StoryMode.module.css";
import { ChibiSvg } from "./Chibi";
import type { Student } from "@/data/demo";

type Props = {
  student: Student;
  onExploreMap: () => void;
};

const chapters = [
  { icon: "🎓", place: "THE FIRST DAY", year: "2023", title: "A new chapter begins", copy: "A student steps onto the Ala-Too campus. New faces, new classrooms and a future that has not been written yet.", scene: "arrival", stat: "Admission · 21 July 2023" },
  { icon: "📚", place: "LEARNING & DISCOVERY", year: "2023–2024", title: "Finding your own rhythm", copy: "Lectures turn into questions. Questions turn into projects. The university starts to feel less like a place and more like a community.", scene: "study", stat: "First academic year" },
  { icon: "🎮", place: "GAMELAB", year: "2025", title: "Ideas become something real", copy: "You find a creative crew, experiment with game ideas and learn how to turn imagination into a working prototype.", scene: "creative", stat: "GameLab Club member · Mar–Jun 2025" },
  { icon: "✈️", place: "BEYOND THE CAMPUS", year: "2025–2026", title: "A bigger world opens up", copy: "Your learning journey crosses borders. An international academic mobility experience brings a new place and a new perspective.", scene: "global", stat: "Hof University · Germany" },
  { icon: "✨", place: "THE NEXT CHAPTER", year: "2026–2027", title: "Your story is still unfolding", copy: "Every project, friendship and challenge adds another page. The next milestone is yours to create.", scene: "future", stat: "More experiences loading…" },
];

export default function StoryMode({ student, onExploreMap }: Props) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [finished, setFinished] = useState(false);
  const current = chapters[active];
  const progress = useMemo(() => ((active + 1) / chapters.length) * 100, [active]);

  useEffect(() => {
    if (!playing || finished) return;
    const timer = window.setTimeout(() => {
      if (active === chapters.length - 1) {
        setPlaying(false);
        setFinished(true);
      } else {
        setActive((value) => Math.min(value + 1, chapters.length - 1));
      }
    }, 7200);
    return () => window.clearTimeout(timer);
  }, [active, playing, finished]);

  function next() {
    if (active === chapters.length - 1) {
      setPlaying(false);
      setFinished(true);
      return;
    }
    setActive((value) => Math.min(value + 1, chapters.length - 1));
    setPlaying(true);
    setFinished(false);
  }

  function previous() {
    setActive((value) => Math.max(value - 1, 0));
    setPlaying(false);
    setFinished(false);
  }

  function replay() {
    setActive(0);
    setFinished(false);
    setPlaying(true);
  }

  return (
    <main className={styles.screen}>
      <header className={styles.top}>
        <div className={styles.brand}><span className={styles.brandMark}>A</span><span><b>ALA-TOO JOURNEY</b><small>AN INTERACTIVE STUDENT STORY</small></span></div>
        <div className={styles.student}><span className={styles.avatar}>👩🏻‍🎓</span><span><b>{student.name}</b><small>{student.program}</small></span></div>
      </header>

      <section className={styles.intro}>
        <span className={styles.kicker}>ONE CAMPUS. MANY CHAPTERS.</span>
        <h1>Your years at <em>Ala-Too</em>,<br/>one story at a time.</h1>
        <p>Watch the journey unfold. Then explore the places and milestones behind it.</p>
      </section>

      <section className={styles.film} aria-live="polite">
        <div className={styles.scene + " " + styles[current.scene]}>
          <div className={styles.sun}/><div className={styles.mountains}/><div className={styles.building}><span>ALA-TOO<br/>INTERNATIONAL<br/>UNIVERSITY</span><i/></div>
          <div className={styles.path}/>
          <div className={styles.sceneDetails}><span>✦</span><span>🌳</span><span>🌸</span><span>🌳</span></div>
          <div className={styles.walker} key={active}><span><ChibiSvg style="girl" /></span><small>{student.name.split(" ")[0]}</small></div>
          <div className={styles.sceneCaption}><small>{current.year} · {current.place}</small><b>{current.title}</b></div>
          <div className={styles.chapterCount}>{String(active + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}</div>
        </div>
        <div className={styles.filmControls}>
          <div className={styles.progressTrack}><span style={{ width: progress + "%" }}/></div>
          <div className={styles.controlRow}>
            <div className={styles.controlButtons}>
              <button onClick={previous} aria-label="Previous chapter" disabled={active === 0}><ChevronLeft/></button>
              <button className={styles.play} onClick={() => { if (finished) replay(); else setPlaying((value) => !value); }} aria-label={playing ? "Pause story" : "Play story"}>{playing ? <Pause/> : finished ? <RotateCcw/> : <Play/>}</button>
              <button onClick={next} aria-label="Next chapter"><ChevronRight/></button>
            </div>
            <div className={styles.playState}>{finished ? "STORY COMPLETE" : playing ? "NOW PLAYING · AUTO STORY" : "PAUSED · YOUR PACE"}</div>
            <button className={styles.sound} onClick={() => setMuted((value) => !value)} aria-label={muted ? "Enable sound" : "Mute sound"}>{muted ? <VolumeX/> : <Volume2/>}</button>
          </div>
        </div>
      </section>

      <section className={styles.chapter}>
        <div className={styles.chapterCopy}><span className={styles.kicker}>CHAPTER {String(active + 1).padStart(2, "0")}</span><h2>{current.icon} {current.title}</h2><p>{current.copy}</p><strong>{current.stat}</strong></div>
        <div className={styles.stats}>
          <div><b>{student.milestones.filter((item) => item.status === "completed").length}</b><small>COMPLETED CHAPTERS</small></div>
          <div><b>{student.badges.length}</b><small>RECORDED HIGHLIGHTS</small></div>
          <div><b>{student.credits}</b><small>DEMO CREDITS</small></div>
        </div>
      </section>

      <section className={styles.timeline}>
        <div className={styles.timelineHead}><div><span className={styles.kicker}>YOUR TIMELINE</span><h3>Every step leaves a trace.</h3></div><span>{active + 1} of {chapters.length}</span></div>
        <div className={styles.steps}>{chapters.map((chapter, index) => <button key={chapter.scene} className={index === active ? styles.activeStep : index < active ? styles.doneStep : ""} onClick={() => { setActive(index); setPlaying(false); setFinished(false); }}><span>{chapter.icon}</span><b>{chapter.year}</b><small>{chapter.place}</small></button>)}</div>
      </section>

      <footer className={styles.footer}>
        <div><b>THE STORY DOESN'T END HERE.</b><small>Explore the campus map or replay this journey at any time.</small></div>
        <div className={styles.footerActions}><button className={styles.secondary} onClick={replay}><RotateCcw size={17}/> Watch again</button><button className={styles.primary} onClick={onExploreMap}><MapPinned size={17}/> Explore campus map</button></div>
      </footer>
      <p className={styles.disclaimer}>DEMO STORY · Illustrative scenes and sample student data. Not connected to official AIU student systems.</p>
    </main>
  );
}
