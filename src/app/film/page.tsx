"use client";

import { useEffect, useRef, useState } from "react";
import { students } from "@/data/demo";
import { ChibiSvg } from "@/components/Chibi";
import styles from "./film.module.css";

const student = students[0];
const chapters = [
  { id: "admission", title: "The beginning", date: "21 July 2023", place: "Bishkek · AIU", scene: "campus", copy: "Every big journey starts with one brave step. Registration at AIU opened a new chapter: new people, unfamiliar halls and a future still waiting to be written.", fact: "First day at Ala-Too International University", mark: "🎓" },
  { id: "first-year", title: "Finding my rhythm", date: "2023–2024", place: "Bishkek · Campus life", scene: "campus", copy: "New subjects, first projects and the rhythm of university life. Little by little, a place full of unfamiliar faces began to feel like a community.", fact: "Academic foundations and new friendships", mark: "📚" },
  { id: "gamelab", title: "GameLab era", date: "March–June 2025", place: "Bishkek · GameLab", scene: "lab", copy: "Creativity meets technology. Designing, prototyping and testing ideas made learning feel like building a world of my own.", fact: "GameLab Club member", mark: "🎮" },
  { id: "hof", title: "A little world tour", date: "2025–2026", place: "Hof · Bavaria, Germany", scene: "germany", copy: "A new country and a different academic environment brought fresh perspectives. The experience at Hof University became a memorable chapter in my student journey.", fact: "International Academic Mobility · Hof University", mark: "✈️" },
  { id: "next", title: "The next chapter", date: "2026–2027", place: "New horizons", scene: "future", copy: "The story is still being written. New projects, skills and experiences are ahead — each one another step toward the person I want to become.", fact: "156 credits · semester 7 · GPA 3.24", mark: "✨" },
  { id: "graduation", title: "A goal still ahead", date: "2027 · planned", place: "The future", scene: "future", copy: "Graduation is a goal, not a completed milestone yet. The final chapter will be filled with the work, growth and memories still to come.", fact: "Future milestone · planned", mark: "🌟" },
];

export default function FilmPage() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [music, setMusic] = useState(false);
  const audioRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const chapter = chapters[active];

  useEffect(() => {
    if (!playing) return;
    timerRef.current = window.setInterval(() => setActive((n) => (n + 1) % chapters.length), 8500);
    return () => { if (timerRef.current !== null) window.clearInterval(timerRef.current); };
  }, [playing]);

  useEffect(() => () => { if (audioRef.current && audioRef.current.state !== "closed") void audioRef.current.close(); }, []);

  function toggleMusic() {
    if (music) {
      if (audioRef.current && audioRef.current.state !== "closed") void audioRef.current.close();
      audioRef.current = null; setMusic(false); return;
    }
    const Ctx = window.AudioContext;
    if (!Ctx) return;
    const ctx = new Ctx(); audioRef.current = ctx;
    const notes = active === 3 ? [392, 493.88, 587.33, 659.25] : [261.63, 329.63, 392, 523.25];
    notes.forEach((hz, i) => {
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = i === 0 ? "triangle" : "sine";
      osc.frequency.value = hz;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.025, ctx.currentTime + 0.18 + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.8);
      osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + 1.9);
    });
    setMusic(true);
  }

  function go(index: number) { setActive((index + chapters.length) % chapters.length); setPlaying(false); }

  return (
    <main className={styles.screen}>
      <header className={styles.header}>
        <a className={styles.brand} href="/" target="_top"><span className={styles.seal}>A</span><span><b>AIU JOURNEY</b><small>CINEMATIC STUDENT STORY</small></span></a>
        <div className={styles.student}><b>{student.name}</b><small>{student.program}</small></div>
        <a className={styles.back} href="/">Back to journey ↗</a>
      </header>

      <section className={styles.stage} data-scene={chapter.scene} aria-label="Cinematic student journey">
        <div className={styles.sky}><span className={styles.sun}>☀</span><span className={styles.cloud}>☁</span><span className={styles.cloud2}>☁</span></div>
        <div className={styles.hills}><i/><i/><i/></div>
        <div className={styles.landmark}>
          {chapter.scene === "germany" ? <div className={styles.hof}><b>HOF</b><span>UNIVERSITY</span><small>BAVARIA · GERMANY</small></div> : chapter.scene === "lab" ? <div className={styles.lab}><span>GAME</span><b>LAB</b><small>CREATE · PLAY · REPEAT</small></div> : chapter.scene === "future" ? <div className={styles.future}>✧　🌍　✧</div> : <div className={styles.campus}><b>ALA-TOO</b><span>INTERNATIONAL UNIVERSITY</span><small>BISHKEK · KYRGYZSTAN</small></div>}
        </div>
        <div className={styles.character}><ChibiSvg style="girl" /></div>
        <div className={styles.sceneLabel}>{chapter.place}</div>
        <div className={styles.caption}>
          <small>CHAPTER {active + 1} / {chapters.length} · {chapter.date}</small>
          <h1>{chapter.title}</h1>
          <p>{chapter.copy}</p>
          <strong>{chapter.mark} {chapter.fact}</strong>
        </div>
      </section>

      <section className={styles.controls}>
        <div className={styles.progress} aria-label="Film progress">{chapters.map((item, i) => <button key={item.id} aria-label={item.title} onClick={() => go(i)} className={i === active ? styles.current : i < active ? styles.done : ""}><i/></button>)}</div>
        <div className={styles.controlRow}>
          <div className={styles.transport}>
            <button onClick={() => go(active - 1)} aria-label="Previous chapter">‹</button>
            <button className={styles.play} onClick={() => setPlaying((v) => !v)}>{playing ? "Ⅱ Pause" : "▶ Play"}</button>
            <button onClick={() => go(active + 1)} aria-label="Next chapter">›</button>
          </div>
          <button className={styles.music} onClick={toggleMusic}>{music ? "♫ Music on" : "♪ Original-style score"}</button>
        </div>
      </section>

      <section className={styles.timeline}>
        <div><small>THE STORY SO FAR</small><h2>From the first day to new horizons</h2></div>
        <div className={styles.chapters}>{chapters.map((item, i) => <button key={item.id} onClick={() => go(i)} className={i === active ? styles.selected : ""}><span>{item.mark}</span><small>{item.date}</small><b>{item.title}</b></button>)}</div>
      </section>
      <footer className={styles.footer}>Personal student-story prototype · Academic figures are demo profile data · Graduation is planned, not completed.</footer>
    </main>
  );
}
