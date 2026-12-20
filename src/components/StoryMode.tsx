"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, RotateCcw, MapPinned, ChevronLeft, ChevronRight, Music2, VolumeX, Volume2, Film } from "lucide-react";
import styles from "./StoryMode.module.css";
import { ChibiSvg } from "./Chibi";
import { Building } from "./CampusArt";
import { KyrgyzCat } from "./JourneyWorld";
import type { Student } from "@/data/demo";

type Props = { student: Student; onExploreMap: () => void };
type Filter = "cinema" | "sakura" | "golden" | "aurora" | "dream";

const chapterCopy: Record<string, { place: string; title: string; copy: string; stat: string; landmark: string; scene: string; icon: string }> = {
  admission: { icon: "✦", place: "21 ИЮЛЯ 2023", title: "Всё началось с одного шага", copy: "21 июля 2023 года я зарегистрировалась в Ala-Too International University. Это была точка отсчёта: новый кампус, новая специальность и незнакомая университетская жизнь. Впереди были лекции, дедлайны, первые знакомства и вопросы о том, кем я хочу стать. Тогда я ещё не знала, что этот путь приведёт меня к GameLab, международному опыту и собственным проектам.", stat: "Поступление и начало пути в AIU", landmark: "ALA-TOO INTERNATIONAL UNIVERSITY", scene: "arrival" },
  "first-year": { icon: "⌁", place: "2023–2024 · ПЕРВЫЙ ГОД", title: "Я находила свой ритм", copy: "Первый год научил меня привыкать к новому ритму и постепенно находить своё место. Я осваивала программу Creative Industries Foundation, знакомилась с разными дисциплинами и училась соединять творческое мышление с технологиями. В моём учебном профиле отмечены A+ по Startup: From Idea to Launch, Design Thinking и History of Kyrgyzstan. Это не просто оценки, а следы усилий, любопытства и роста.", stat: "Первый академический год", landmark: "ПЕРВЫЕ ШАГИ · УЧЁБА И ОТКРЫТИЯ", scene: "study" },
  gamelab: { icon: "✧", place: "МАРТ – ИЮНЬ 2025 · GAMELAB", title: "От интереса к созданию", copy: "Весной 2025 года началась моя глава GameLab Club. Я стала участницей сообщества, где можно исследовать игровые идеи, дизайн и цифровое творчество. Мне близок путь от простого вопроса «а что, если?» до прототипа, который можно показать, проверить и улучшить. Этот опыт укрепил мой интерес к созданию интерактивных проектов.", stat: "GameLab Club · участница", landmark: "GAMELAB · CREATIVE TECHNOLOGY", scene: "creative" },
  hof: { icon: "◇", place: "2025–2026 · ГЕРМАНИЯ", title: "Мой мир стал шире", copy: "В 2025–2026 годах мой путь вышел за пределы привычного кампуса: в профиле отмечена международная академическая мобильность в Hof University, Германия. Другая образовательная среда открывает возможность сравнить подходы, встретить людей с другим опытом и посмотреть на собственные цели шире. Это важная глава не потому, что путь стал легче, а потому, что горизонт стал больше.", stat: "International Academic Mobility · Hof University", landmark: "HOF UNIVERSITY · GERMANY", scene: "global" },
  next: { icon: "✦", place: "СЛЕДУЮЩАЯ ГЛАВА", title: "История продолжается", copy: "Сегодня в моём демонстрационном профиле указаны 156 кредитов, 7-й семестр, GPA 3.24 и средний балл 82.42. Эти цифры фиксируют пройденную часть пути, но не описывают всё: проекты, сомнения, маленькие победы и людей, которые встретились по дороге. Следующая глава ещё не написана. Её создадут новые идеи, решения и возможности.", stat: "156 кредитов · 7 семестр · путь продолжается", landmark: "TO BE CONTINUED…", scene: "future" },
};

function countryFlag(code: string) {
  const normalized = code.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(normalized)) return "🌍";
  return String.fromCodePoint(...[...normalized].map((letter) => 127397 + letter.charCodeAt(0)));
}

function buildChapters(student: Student) {
  const scenes = ["arrival", "study", "creative", "global", "future"];
  const icons = ["✦", "⌁", "✧", "◇", "✦"];
  return student.milestones.map((milestone, index) => {
    const copy = chapterCopy[milestone.id];
    return {
      icon: copy?.icon ?? icons[index % icons.length],
      place: copy?.place ?? milestone.date.toUpperCase(),
      year: milestone.date,
      title: copy?.title ?? milestone.title,
      copy: milestone.id === "first-year" ? (copy?.copy ?? milestone.detail) + " В моём профиле также отмечены оценки A+ по Startup: From Idea to Launch, Design Thinking и History of Kyrgyzstan." : (copy?.copy ?? milestone.detail),
      scene: copy?.scene ?? scenes[Math.min(index, scenes.length - 1)],
      stat: milestone.id === "faculty" ? "156 кредитов · GPA 3.24 · средний балл 82.42" : copy?.stat ?? milestone.description,
      landmark: copy?.landmark ?? milestone.title.toUpperCase(),
      country: student.internationalExperiences?.find((experience) => milestone.date.includes(experience.period.split("–")[0]) || milestone.id.toLowerCase().includes(experience.kind)) ?? (milestone.id === "hof" || milestone.id.toLowerCase().includes("international") ? student.internationalExperiences?.[0] : undefined),
    };
  });
}

const kyrgyzMelody = [293.66, 349.23, 392, 440, 392, 349.23, 293.66, 261.63, 293.66, 392, 440, 523.25, 440, 392, 349.23, 293.66];
const germanMelody = [293.66, 369.99, 440, 369.99, 440, 493.88, 440, 369.99, 329.63, 392, 493.88, 440, 392, 349.23, 440, 392];

export default function StoryMode({ student, onExploreMap }: Props) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [finished, setFinished] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [muted, setMuted] = useState(false);
  const [filter, setFilter] = useState<Filter>("cinema");
  const audioRef = useRef<AudioContext | null>(null);
  const noteRef = useRef(0);
  const chapters = useMemo(() => buildChapters(student), [student]);
  const current = chapters[Math.min(active, Math.max(0, chapters.length - 1))] ?? { icon: "✦", place: "МОЯ ИСТОРИЯ", year: "2023–2026", title: "Мой путь в Ala-Too", copy: "История студента начинается с первого шага и складывается из учебных открытий, проектов и встреч.", scene: "arrival", stat: "Ala-Too International University", landmark: "ALA-TOO INTERNATIONAL UNIVERSITY", country: undefined };
  const progress = useMemo(() => ((active + 1) / chapters.length) * 100, [active, chapters.length]);
  const focusBuilding = current.scene === "arrival" ? "main" : current.scene === "study" ? "library" : current.scene === "creative" ? "gamelab" : current.scene === "global" ? "international" : "faculty";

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
    const isGerman = current.scene === "global" && current.country?.countryCode === "DE";
    const motif = isGerman ? germanMelody : kyrgyzMelody;
    if (ctx.state === "suspended") void ctx.resume();
    const timer = window.setInterval(() => {
      if (ctx.state !== "running") return;
      const now = ctx.currentTime;
      const frequency = motif[noteRef.current++ % motif.length];
      const playNote = (hz: number, start: number, volume: number, decay: number, overtone = false) => {
        const osc = ctx.createOscillator(), gain = ctx.createGain(), filterNode = ctx.createBiquadFilter();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(overtone ? hz * 2 : hz, start);
        filterNode.type = "lowpass";
        filterNode.frequency.setValueAtTime(isGerman ? 3200 : 2600, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(volume, start + (isGerman ? 0.018 : 0.012));
        gain.gain.exponentialRampToValueAtTime(0.0001, start + decay);
        osc.connect(filterNode); filterNode.connect(gain); gain.connect(ctx.destination);
        osc.start(start); osc.stop(start + decay + 0.025);
      };
      playNote(frequency, now, isGerman ? 0.012 : 0.016, isGerman ? 0.62 : 0.34);
      if (isGerman) {
        const beat = noteRef.current % 3;
        if (beat === 1) playNote(frequency / 2, now + 0.025, 0.008, 0.82);
        if (beat === 2) playNote(frequency * 1.25, now + 0.04, 0.004, 0.58, true);
      } else if (noteRef.current % 4 === 0) {
        playNote(frequency / 2, now + 0.035, 0.006, 0.48, true);
      }
    }, isGerman ? 500 : 430);
    return () => window.clearInterval(timer);
  }, [musicOn, muted, current.scene, current.country?.countryCode]);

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
        <div className={styles.student}><span className={styles.avatar}><ChibiSvg style={student.characterStyle ?? "girl"} look={{ hair: "#17131c", hairHi: "#66576d", eyes: "#171322", top: "#536f9c", bottom: "#a66f91", accent: "#f1bfd0" }}/></span><span><b>{student.name}</b><small>{student.program}</small></span></div>
      </header>

      <section className={styles.intro}>
        <span className={styles.kicker}><Film size={13}/> YOUR CINEMATIC STUDENT STORY · ALA-TOO</span>
        <h1>История {student.name.split(" ")[0]}<br/><em>в Ala-Too</em></h1>
        <p>Каждая глава меняет место, атмосферу и детали. История собирается из личных событий и международного опыта студента.</p>
      </section>

      <section className={styles.film} aria-live="polite">
        <div className={styles.frame}>
          <div className={styles.scene + " " + styles[current.scene] + " " + styles["filter" + filter]} key={active}>
            <div className={styles.campusMapShot} aria-hidden="true">
              <img src="/aiu-campus-ground.svg" alt="" />
              <div className={`${styles.mapBuilding} ${styles.mapMain} ${focusBuilding === "main" ? styles.mapBuildingFocus : ""}`}><Building kind="main"/><small>ALA-TOO · MAIN BLOCK</small></div>
              <div className={`${styles.mapBuilding} ${styles.mapLibrary} ${focusBuilding === "library" ? styles.mapBuildingFocus : ""}`}><Building kind="library"/><small>LIBRARY</small></div>
              <div className={`${styles.mapBuilding} ${styles.mapFaculty} ${focusBuilding === "faculty" ? styles.mapBuildingFocus : ""}`}><Building kind="faculty"/><small>FACULTY</small></div>
              <div className={`${styles.mapBuilding} ${styles.mapGameLab} ${focusBuilding === "gamelab" ? styles.mapBuildingFocus : ""}`}><Building kind="gamelab"/><small>GAMELAB</small></div>
              <div className={`${styles.mapBuilding} ${styles.mapInternational} ${focusBuilding === "international" ? styles.mapBuildingFocus : ""}`}><Building kind="international"/><small>INTERNATIONAL OFFICE</small></div>
            </div>
            <div className={styles.skyGlow}/><div className={styles.sun}/><div className={styles.mountains}/>
            <div className={styles.cloud + " " + styles.cloudOne}/><div className={styles.cloud + " " + styles.cloudTwo}/>
            <div className={styles.distantCampus}><i/><i/><i/></div>
            <div className={styles.sceneArchitecture} aria-hidden="true"><div className={styles.archWing}/><div className={styles.archTower}/><div className={styles.archWindows}/></div><div className={styles.building}><span>{current.landmark}</span><i/><b/></div>
            <div className={styles.windows}/>
            <div className={styles.ground}><span/><span/><span/></div>
            <div className={styles.lamp + " " + styles.lampOne}/><div className={styles.lamp + " " + styles.lampTwo}/>
            <div className={styles.tree + " " + styles.treeOne}>✿</div><div className={styles.tree + " " + styles.treeTwo}>✿</div>
            <div className={styles.locationDecor} aria-hidden="true"><span>✦</span><span>🌸</span><span>🕊️</span><span>✧</span></div>
            <div className={styles.cultureSet + " " + (current.scene === "global" ? styles.cultureGermany : styles.cultureKyrgyz)} aria-hidden="true">
              <div className={styles.cultureHouse}><i/><b/></div>
              <span className={styles.cultureSymbol}>{current.scene === "global" ? "🌼" : "🪕"}</span>
              <span className={styles.cultureFlag}>{current.scene === "global" ? "🇩🇪" : "🇰🇬"}</span>
              <small>{current.scene === "global" ? "BAVARIA · GERMANY" : "KYRGYZSTAN · HERITAGE"}</small>
            </div>
            <div className={`${styles.campusCat} ${styles.campusCatAkMoor}`} aria-label="AIU campus cat Ak-Moor"><KyrgyzCat outfit="white kalpak" fur="#f2eee5" pattern="calico"/><small>AK-MOOR</small></div>
            <div className={`${styles.campusCat} ${styles.campusCatBaiBarys}`} aria-label="AIU campus cat Bai-Barys"><KyrgyzCat outfit="blue chapan" fur="#777d84" pattern="silver-tabby"/><small>BAI-BARYS</small></div>
            <div className={`${styles.campusCat} ${styles.campusCatKymyz}`} aria-label="AIU campus cat Kymyz"><KyrgyzCat outfit="red velvet vest" fur="#d88943" pattern="ginger-tabby"/><small>KYMYZ</small></div>
            <div className={styles.filmPetals} aria-hidden="true"><span>✿</span><span>✦</span><span>❀</span><span>✧</span><span>✿</span></div>
            <div className={styles.sceneProps} aria-hidden="true">{current.scene === "study" ? <><span className={styles.bookStack}>📚</span><span className={styles.deskProp}>🪴</span><span className={styles.laptopProp}>💻</span></> : current.scene === "creative" ? <><span className={styles.bookStack}>🎮</span><span className={styles.deskProp}>🎨</span><span className={styles.laptopProp}>🖥️</span></> : current.scene === "global" ? <><span className={styles.bookStack}>🧳</span><span className={styles.deskProp}>✈️</span><span className={styles.laptopProp}>🌍</span></> : current.scene === "future" ? <><span className={styles.bookStack}>✨</span><span className={styles.deskProp}>🌙</span><span className={styles.laptopProp}>🌠</span></> : <><span className={styles.bookStack}>🌷</span><span className={styles.deskProp}>🕊️</span><span className={styles.laptopProp}>🎓</span></>}</div>
            {(current.scene === "creative" || current.scene === "global") && <div className={styles.companion} key={"friend-" + active}><span><ChibiSvg style={student.characterStyle === "boy" ? "girl" : "boy"} look={{ hair: student.characterStyle === "boy" ? "#211923" : "#302431", hairHi: "#827084", eyes: "#26364e", top: "#8a648f", bottom: "#394c68", accent: "#e8c17b" }}/></span><small>{current.scene === "global" ? "NEW FRIENDS" : "GAMELAB TEAM"}</small></div>}
            {current.country && <div className={styles.countryCard}><span>{countryFlag(current.country.countryCode)}</span><div><b>{current.country.countryName}</b><small>{current.country.kind === "dual-degree" ? "DUAL DEGREE" : "ACADEMIC EXCHANGE"} · {current.country.institution}</small></div></div>}
            <div className={styles.sceneLocation}><span>LOCATION</span><b>{current.scene === "arrival" ? "AIU · MAIN CAMPUS" : current.scene === "study" ? "UNIVERSITY LIBRARY" : current.scene === "creative" ? "GAMELAB · CREATIVE STUDIO" : current.scene === "global" ? (current.country?.institution ?? "INTERNATIONAL CAMPUS") : "THE NEXT CHAPTER"}</b></div>
            <div className={styles.walker} key={active}><span><ChibiSvg style={student.characterStyle ?? "girl"} look={{ hair: "#17131c", hairHi: "#66576d", eyes: "#171322", top: "#536f9c", bottom: "#a66f91", accent: "#f1bfd0" }}/></span><small>{student.name.split(" ")[0]}</small></div>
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
            <div className={styles.playState}>{finished ? "КОНЕЦ ЭТОЙ ГЛАВЫ · ДАЛЬШЕ БОЛЬШЕ" : playing ? "МОЯ ИСТОРИЯ · ВОСПРОИЗВЕДЕНИЕ" : "ПАУЗА · МОЖНО ПРОДОЛЖИТЬ"}</div>
            <div className={styles.soundControls}>
              <button onClick={toggleMusic} className={musicOn ? styles.soundActive : ""} aria-label={musicOn ? "Pause music" : "Play music"}><Music2 size={15}/><span>{musicOn ? (current.scene === "global" ? "GERMAN WALTZ" : "KYRGYZ KOMUZ") : "MUSIC OFF"}</span></button>
              <button onClick={() => setMuted((value) => !value)} aria-label={muted ? "Unmute music" : "Mute music"}>{muted ? <VolumeX size={16}/> : <Volume2 size={16}/>}</button>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.chapter}>
        <div className={styles.chapterCopy}><span className={styles.kicker}>ГЛАВА {String(active + 1).padStart(2, "0")} · {current.year}</span><h2>{current.icon} {current.title}</h2><p>{current.copy}</p><strong>{current.stat}</strong></div>
        <div className={styles.stats}>
          <div><b>{student.milestones.filter((item) => item.status === "completed").length}</b><small>COMPLETED MILESTONES</small></div>
          <div><b>{student.badges.length}</b><small>RECORDED HIGHLIGHTS</small></div>
          <div><b>{student.credits}</b><small>DEMO CREDITS</small></div>
        </div>
      </section>

      <section className={styles.timeline}>
        <div className={styles.timelineHead}><div><span className={styles.kicker}>YOUR TIMELINE</span><h3>Мой путь: от первого дня до новых горизонтов</h3></div><div className={styles.filters}><span>VISUAL MOOD</span><button className={filter === "cinema" ? styles.filterActive : ""} onClick={() => setFilter("cinema")}>CINEMA</button><button className={filter === "sakura" ? styles.filterActive : ""} onClick={() => setFilter("sakura")}>SAKURA</button><button className={filter === "golden" ? styles.filterActive : ""} onClick={() => setFilter("golden")}>GOLDEN</button><button className={filter === "aurora" ? styles.filterActive : ""} onClick={() => setFilter("aurora")}>AURORA</button><button className={filter === "dream" ? styles.filterActive : ""} onClick={() => setFilter("dream")}>DREAM</button></div></div>
        <div className={styles.steps}>{chapters.map((chapter, index) => <button key={chapter.scene} className={index === active ? styles.activeStep : index < active ? styles.doneStep : ""} onClick={() => { setActive(index); setPlaying(false); setFinished(false); }}><span>{chapter.icon}</span><b>{chapter.year}</b><small>{chapter.place}</small></button>)}</div>
      </section>

      <footer className={styles.footer}>
        <div><b>YOUR STORY CAN ALWAYS BE REVISITED.</b><small>Explore the campus map or replay this journey at any time.</small></div>
        <div className={styles.footerActions}><button className={styles.secondary} onClick={replay}><RotateCcw size={17}/> Watch again</button><button className={styles.primary} onClick={onExploreMap}><MapPinned size={17}/> Explore campus map</button></div>
      </footer>
      <p className={styles.disclaimer}>ЛИЧНАЯ ДЕМО-ИСТОРИЯ · Даты и достижения взяты из демонстрационного профиля Nurjamal. Музыка создана специально для фильма: комузный мотив для глав AIU и оригинальный немецкий вальсовый мотив для главы Hof. Культурные сцены художественные. Это не подключение к официальной системе AIU.</p>
    </main>
  );
}
