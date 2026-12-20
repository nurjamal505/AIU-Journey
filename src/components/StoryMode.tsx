"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, RotateCcw, MapPinned, ChevronLeft, ChevronRight, Music2, VolumeX, Volume2, Sparkles, Film } from "lucide-react";
import styles from "./StoryMode.module.css";
import { ChibiSvg } from "./Chibi";
import type { Student } from "@/data/demo";

type Props = { student: Student; onExploreMap: () => void };
type Filter = "cinema" | "sakura" | "golden";

const chapters = [
  { icon: "✦", place: "THE FIRST DAY", year: "2023", title: "A new chapter begins", copy: "The campus comes into view. A first step, a thousand possibilities, and a story that is only beginning.", scene: "arrival", stat: "The beginning of your AIU journey", landmark: "ALA-TOO INTERNATIONAL UNIVERSITY" },
  { icon: "⌁", place: "LEARNING & DISCOVERY", year: "2023–2024", title: "Finding your own rhythm", copy: "Lecture notes fill with ideas. New faces become familiar. Every small discovery starts to shape the person you are becoming.", scene: "study", stat: "Learning · projects · new connections", landmark: "LIBRARY & ACADEMIC LIFE" },
  { icon: "✧", place: "GAMELAB", year: "2025", title: "Ideas become something real", copy: "A sketch becomes a prototype. Experiments become skills. You find the joy of making something that did not exist before.", scene: "creative", stat: "GameLab Club · creative technology", landmark: "GAME LAB & CREATIVE WORK" },
  { icon: "◇", place: "BEYOND THE CAMPUS", year: "2025–2026", title: "A bigger world opens up", copy: "A new academic environment brings fresh perspectives. The journey reaches beyond familiar streets and familiar routines.", scene: "global", stat: "International academic mobility · Hof University", landmark: "A NEW PLACE. A NEW PERSPECTIVE." },
  { icon: "✦", place: "THE NEXT CHAPTER", year: "2026–2027", title: "Your story is still unfolding", copy: "The next page is not written yet. Your projects, choices and discoveries will decide what comes next.", scene: "future", stat: "The next milestone is yours to create", landmark: "TO BE CONTINUED…" },
];

const melody = [293.66, 349.23, 392, 440, 523.25, 440, 392, 349.23, 293.66, 392, 440, 523.25, 587.33, 523.25, 440, 392];

export default function StoryMode({ student, onExploreMap }: Props) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [finished, setFinished] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [muted, setMuted] = useState(false);
  const [filter, setFilter] = useState<Filter>("cinema");
  const audioRef = useRef<AudioContext | null>(null);
  const noteRef = useRef(0);
  const current = chapters[active];
  const progress = useMemo(() => ((active + 1) / chapters.length) * 100, [active]);

  useEffect(() => {
    if (!playing || finished) return;
    const timer = window.setTimeout(() => {
      if (active === chapters.length - 1) { setPlaying(false); setFinished(true); }
      else setActive((value) => Math.min(value + 1, chapters.length - 1));
    }, 9800);
    return () => window.clearTimeout(timer);
  }, [active, playing, finished]);

  useEffect(() => {
    if (!musicOn || muted || !audioRef.current) return;
    const ctx = audioRef.current;
    if (ctx.state === "suspended") void ctx.resume();
    const timer = window.setInterval(() => {
      if (ctx.state !== "running") return;
      const now = ctx.currentTime;
      const frequency = melody[noteRef.current++ % melody.length];
      const playNote = (hz: number, start: number, volume: number, decay: number) => {
        const osc = ctx.createOscillator(), gain = ctx.createGain(), filterNode = ctx.createBiquadFilter();
        osc.type = "triangle"; osc.frequency.setValueAtTime(hz, start);
        filterNode.type = "lowpass"; filterNode.frequency.setValueAtTime(2100, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(volume, start + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + decay);
        osc.connect(filterNode); filterNode.connect(gain); gain.connect(ctx.destination);
        osc.start(start); osc.stop(start + decay + 0.02);
      };
      playNote(frequency, now, 0.018, 0.7);
      if (noteRef.current % 4 === 0) playNote(frequency / 2, now + 0.04, 0.008, 1.05);
    }, 480);
    return () => window.clearInterval(timer);
  }, [musicOn, muted]);

  useEffect(() => () => { if (audioRef.current && audioRef.current.state !== "closed") void audioRef.current.close(); }, []);

  function toggleMusic() {
    if (!audioRef.current) {
      const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;
      audioRef.current = new AudioContextClass();
    }
    setMusicOn((value) => !value);
    setMuted(false);
  }
  function next() {
    if (active === chapters.length - 1) { setPlaying(false); setFinished(true); return; }
    setActive((value) => Math.min(value + 1, chapters.length - 1)); setPlaying(true); setFinished(false);
  }
  function previous() { setActive((value) => Math.max(value - 1, 0)); setPlaying(false); setFinished(false); }
  function replay() { setActive(0); setFinished(false); setPlaying(true); }

  return (
    <main className={styles.screen}>
      <header className={styles.top}>
        <div className={styles.brand}><span className={styles.brandMark}>A</span><span><b>ALA-TOO JOURNEY</b><small>AN INTERACTIVE STUDENT FILM</small></span></div>
        <div className={styles.student}><span className={styles.avatar}><ChibiSvg style="girl" look={{ hair: "#17131c", hairHi: "#66576d", eyes: "#171322", top: "#536f9c", bottom: "#a66f91", accent: "#f1bfd0" }}/></span><span><b>{student.name}</b><small>{student.program}</small></span></div>
      </header>

      <section className={styles.intro}>
        <span className={styles.kicker}><Film size={13}/> A STUDENT'S STORY · ALA-TOO</span>
        <h1>Every journey leaves<br/><em>a little light behind.</em></h1>
        <p>A cinematic look back at the places, people and moments that shape a university life.</p>
      </section>

      <section className={styles.film} aria-live="polite">
        <div className={styles.frame}>
          <div className={styles.scene + " " + styles[current.scene] + " " + styles["filter" + filter]}>
            <div className={styles.skyGlow}/><div className={styles.sun}/><div className={styles.mountains}/>
            <div className={styles.cloud + " " + styles.cloudOne}/><div className={styles.cloud + " " + styles.cloudTwo}/>
            <div className={styles.distantCampus}><i/><i/><i/></div>
            <div className={styles.building}><span>{current.landmark}</span><i/><b/></div>
            <div className={styles.windows}/>
            <div className={styles.ground}><span/><span/><span/></div>
            <div className={styles.lamp + " " + styles.lampOne}/><div className={styles.lamp + " " + styles.lampTwo}/>
            <div className={styles.tree + " " + styles.treeOne}>✿</div><div className={styles.tree + " " + styles.treeTwo}>✿</div>
            <div className={styles.walker} key={active}><span><ChibiSvg style="girl" look={{ hair: "#17131c", hairHi: "#66576d", eyes: "#171322", top: "#536f9c", bottom: "#a66f91", accent: "#f1bfd0" }}/></span><small>{student.name.split(" ")[0]}</small></div>
            <div className={styles.filmGrain}/><div className={styles.vignette}/>
            <div className={styles.sceneCaption}><small>{current.year} · {current.place}</small><b>{current.title}</b><span>{current.copy}</span></div>
            <div className={styles.chapterCount}>{String(active + 1).padStart(2, "0")} <i/> {String(chapters.length).padStart(2, "0")}</div>
            <div className={styles.landmarkTag}>{current.landmark}</div>
          </div>
        </div>
        <div className={styles.filmControls}>
          <div className={styles.progressTrack}><span style={{ width: progress + "%" }}/></div>
          <div className={styles.controlRow}>
            <div className={styles.controlButtons}>
              <button onClick={previous} aria-label="Previous chapter" disabled={active === 0}><ChevronLeft/></button>
              <button className={styles.play} onClick={() => { if (finished) replay(); else setPlaying((value) => !value); }} aria-label={playing ? "Pause story" : "Play story"}>{playing ? <Pause/> : finished ? <RotateCcw/> : <Play/>}</button>
              <button onClick={next} aria-label="Next chapter"><ChevronRight/></button>
            </div>
            <div className={styles.playState}>{finished ? "THE END · FOR NOW" : playing ? "PLAYING YOUR STORY" : "PAUSED · TAKE YOUR TIME"}</div>
            <div className={styles.soundControls}>
              <button onClick={toggleMusic} className={musicOn ? styles.soundActive : ""} aria-label={musicOn ? "Pause music" : "Play music"}><Music2 size={15}/><span>{musicOn ? "MUSIC ON" : "MUSIC OFF"}</span></button>
              <button onClick={() => setMuted((value) => !value)} aria-label={muted ? "Unmute music" : "Mute music"}>{muted ? <VolumeX size={16}/> : <Volume2 size={16}/>}</button>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.chapter}>
        <div className={styles.chapterCopy}><span className={styles.kicker}>CHAPTER {String(active + 1).padStart(2, "0")}</span><h2>{current.icon} {current.title}</h2><p>{current.copy}</p><strong>{current.stat}</strong></div>
        <div className={styles.stats}>
          <div><b>{student.milestones.filter((item) => item.status === "completed").length}</b><small>COMPLETED MILESTONES</small></div>
          <div><b>{student.badges.length}</b><small>RECORDED HIGHLIGHTS</small></div>
          <div><b>{student.credits}</b><small>DEMO CREDITS</small></div>
        </div>
      </section>

      <section className={styles.timeline}>
        <div className={styles.timelineHead}><div><span className={styles.kicker}>YOUR TIMELINE</span><h3>Five chapters. One growing story.</h3></div><div className={styles.filters}><span>VISUAL MOOD</span><button className={filter === "cinema" ? styles.filterActive : ""} onClick={() => setFilter("cinema")}>CINEMA</button><button className={filter === "sakura" ? styles.filterActive : ""} onClick={() => setFilter("sakura")}>SAKURA</button><button className={filter === "golden" ? styles.filterActive : ""} onClick={() => setFilter("golden")}>GOLDEN</button></div></div>
        <div className={styles.steps}>{chapters.map((chapter, index) => <button key={chapter.scene} className={index === active ? styles.activeStep : index < active ? styles.doneStep : ""} onClick={() => { setActive(index); setPlaying(false); setFinished(false); }}><span>{chapter.icon}</span><b>{chapter.year}</b><small>{chapter.place}</small></button>)}</div>
      </section>

      <footer className={styles.footer}>
        <div><b>YOUR STORY CAN ALWAYS BE REVISITED.</b><small>Explore the campus map or replay this journey at any time.</small></div>
        <div className={styles.footerActions}><button className={styles.secondary} onClick={replay}><RotateCcw size={17}/> Watch again</button><button className={styles.primary} onClick={onExploreMap}><MapPinned size={17}/> Explore campus map</button></div>
      </footer>
      <p className={styles.disclaimer}>DEMO STORY · Illustrative scenes and sample student data. Not connected to official AIU student systems.</p>
    </main>
  );
}
