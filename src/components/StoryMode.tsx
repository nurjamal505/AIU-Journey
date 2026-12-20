"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Pause, Play, RotateCcw, MapPinned, ChevronLeft, ChevronRight, Music2, VolumeX, Volume2, Film, BookOpen, Laptop, Palette, Plane, Sparkles, Flower2 } from "lucide-react";
import styles from "./StoryMode.module.css";
import { ChibiSvg } from "./Chibi";
import { Building } from "./CampusArt";
import { campusPlaces, type Student } from "@/data/demo";

type Props = { student: Student; onExploreMap: () => void };
type Filter = "cinema" | "sakura" | "golden" | "aurora" | "dream";

const chapterCopy: Record<string, { place: string; title: string; copy: string; stat: string; landmark: string; scene: string; icon: string }> = {
  admission: { icon: "✦", place: "21 ИЮЛЯ 2023", title: "Всё началось с одного шага", copy: "21 июля 2023 года я зарегистрировалась в Ala-Too International University. Это была точка отсчёта: новый кампус, новая специальность и незнакомая университетская жизнь. Впереди были лекции, дедлайны, первые учебные задачи и вопросы о том, кем я хочу стать. Тогда я ещё не знала, что этот путь приведёт меня к GameLab и международному академическому опыту.", stat: "Поступление и начало пути в AIU", landmark: "ALA-TOO INTERNATIONAL UNIVERSITY", scene: "arrival" },
  "first-year": { icon: "⌁", place: "2023–2024 · ПЕРВЫЙ ГОД", title: "Я находила свой ритм", copy: "Первый год научил меня привыкать к новому ритму и постепенно находить своё место. Я осваивала программу Creative Industries Foundation, знакомилась с разными дисциплинами и училась соединять творческое мышление с технологиями. В моём учебном профиле отмечены A+ по Startup: From Idea to Launch, Design Thinking и History of Kyrgyzstan. Это не просто оценки, а следы усилий, любопытства и роста.", stat: "Первый академический год", landmark: "ПЕРВЫЕ ШАГИ · УЧЁБА И ОТКРЫТИЯ", scene: "study" },
  gamelab: { icon: "✧", place: "МАРТ – ИЮНЬ 2025 · GAMELAB", title: "От интереса к созданию", copy: "Весной 2025 года началась моя глава GameLab Club. Я стала участницей сообщества, где можно исследовать игровые идеи, дизайн и цифровое творчество. Мне близок путь от простого вопроса «а что, если?» до прототипа, который можно показать, проверить и улучшить. Этот опыт укрепил мой интерес к созданию интерактивных проектов.", stat: "GameLab Club · участница", landmark: "GAMELAB · CREATIVE TECHNOLOGY", scene: "creative" },
  hof: { icon: "◇", place: "2025–2026 · ГЕРМАНИЯ", title: "Мой мир стал шире", copy: "В 2025–2026 годах мой путь вышел за пределы привычного кампуса: в профиле отмечена международная академическая мобильность в Hof University, Германия. Другая образовательная среда открывает возможность сравнить подходы, увидеть новые способы организации учёбы и посмотреть на собственные цели шире. Это важная глава не потому, что путь стал легче, а потому, что горизонт стал больше.", stat: "International Academic Mobility · Hof University", landmark: "HOF UNIVERSITY · GERMANY", scene: "global" },
  next: { icon: "✦", place: "СЛЕДУЮЩАЯ ГЛАВА", title: "История продолжается", copy: "Сегодня в моём демонстрационном профиле указаны 156 кредитов, 7-й семестр, GPA 3.24 и средний балл 82.42. Эти цифры фиксируют пройденную часть пути, но не измеряют часы работы, попытки, решения и постепенное изменение профессиональных интересов. Следующая глава ещё не написана. Её создадут новые идеи, решения и возможности.", stat: "156 кредитов · 7 семестр · путь продолжается", landmark: "TO BE CONTINUED…", scene: "future" },
};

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
      copy: copy?.copy ?? milestone.detail,
      scene: copy?.scene ?? scenes[Math.min(index, scenes.length - 1)],
      stat: milestone.id === "faculty" ? "156 кредитов · GPA 3.24 · средний балл 82.42" : copy?.stat ?? milestone.description,
      landmark: copy?.landmark ?? milestone.title.toUpperCase(),
      country: student.internationalExperiences?.find((experience) => milestone.date.includes(experience.period.split("–")[0]) || milestone.id.toLowerCase().includes(experience.kind)) ?? (milestone.id === "hof" || milestone.id.toLowerCase().includes("international") ? student.internationalExperiences?.[0] : undefined),
    };
  });
}

const kyrgyzMelody = [293.66, 349.23, 392, 440, 523.25, 440, 392, 349.23, 293.66, 261.63, 329.63, 392, 440, 392, 349.23, 293.66];
const germanMelody = [293.66, 369.99, 440, 493.88, 523.25, 493.88, 440, 369.99, 329.63, 392, 440, 493.88, 587.33, 523.25, 440, 392];

export default function StoryMode({ student, onExploreMap }: Props) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [finished, setFinished] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.65);
  const [filter, setFilter] = useState<Filter>("cinema");
  const audioRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const chapters = useMemo(() => buildChapters(student), [student]);
  const current = chapters[Math.min(active, Math.max(0, chapters.length - 1))] ?? { icon: "✦", place: "МОЯ ИСТОРИЯ", year: "2023–2026", title: "Мой путь в Ala-Too", copy: "История студента начинается с первого шага и складывается из учебных открытий, проектов и встреч.", scene: "arrival", stat: "Ala-Too International University", landmark: "ALA-TOO INTERNATIONAL UNIVERSITY", country: undefined };
  const progress = useMemo(() => ((active + 1) / chapters.length) * 100, [active, chapters.length]);
  const sceneTargetIds: Record<string, string> = { arrival: "main", study: "library", creative: "gamelab", global: "international", future: "main" };
  const focusBuilding = sceneTargetIds[current.scene] ?? "main";
  const focusPlace = campusPlaces.find((place) => place.id === focusBuilding);
  const walkTo = focusPlace?.x ?? 50;
  const previousScene = chapters[Math.max(0, active - 1)]?.scene ?? "arrival";
  const previousPlaceId = sceneTargetIds[previousScene] ?? "main";
  const previousPlace = campusPlaces.find((place) => place.id === previousPlaceId);
  const walkFrom = active === 0 ? 8 : previousPlace?.x ?? 8;
  const walkFromY = active === 0 ? 78 : Math.min(88, (previousPlace?.y ?? 65) + 13);
  const walkToY = Math.min(88, (focusPlace?.y ?? 65) + 13);
  const buildingStyle = (id: string) => {
    const place = campusPlaces.find((item) => item.id === id);
    return { left: `${place?.x ?? 50}%`, top: `${place?.y ?? 50}%` };
  };

  useEffect(() => {
    if (!playing || finished) return;
    const timer = window.setTimeout(() => {
      if (active === chapters.length - 1) { setPlaying(false); setFinished(true); }
      else setActive((value) => Math.min(value + 1, chapters.length - 1));
    }, 11800);
    return () => window.clearTimeout(timer);
  }, [active, playing, finished]);

  useEffect(() => {
    if (!audioRef.current) return;
    const ctx = audioRef.current;
    const master = masterGainRef.current ?? ctx.createGain();
    if (!masterGainRef.current) {
      master.gain.value = 0;
      master.connect(ctx.destination);
      masterGainRef.current = master;
    }
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(musicOn && !muted ? volume : 0, ctx.currentTime, 0.42);
    if (!musicOn || muted || !playing) return;
    const isGerman = current.scene === "global" && current.country?.countryCode === "DE";
    const motif = isGerman ? germanMelody : kyrgyzMelody;
    if (ctx.state === "suspended") void ctx.resume();
    let beat = 0;
    const chords = isGerman
      ? [[146.83, 185, 220], [164.81, 207.65, 246.94], [130.81, 164.81, 196], [146.83, 185, 220]]
      : [[146.83, 196, 220], [130.81, 174.61, 196], [110, 146.83, 174.61], [130.81, 174.61, 196]];
    const pluck = (hz: number, start: number, level: number, decay: number, wave: OscillatorType = "triangle") => {
      const osc = ctx.createOscillator(), gain = ctx.createGain(), tone = ctx.createBiquadFilter();
      osc.type = wave;
      osc.frequency.setValueAtTime(hz, start);
      tone.type = "lowpass";
      tone.frequency.setValueAtTime(isGerman ? 3600 : 2900, start);
      tone.Q.setValueAtTime(0.65, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, volume * level), start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + decay);
      osc.connect(tone); tone.connect(gain); gain.connect(master);
      osc.start(start); osc.stop(start + decay + 0.03);
    };
    const timer = window.setInterval(() => {
      if (ctx.state !== "running") return;
      const now = ctx.currentTime;
      const step = beat++;
      const frequency = motif[step % motif.length];
      pluck(frequency, now, isGerman ? 0.018 : 0.021, isGerman ? 0.52 : 0.42);
      pluck(frequency * 2, now + 0.012, 0.0045, 0.22, "sine");
      if (step % 4 === 0) {
        const chord = chords[Math.floor(step / 4) % chords.length];
        chord.forEach((hz, i) => pluck(hz, now + i * 0.018, isGerman ? 0.004 : 0.0035, 1.35, "sine"));
        pluck(chord[0] / 2, now, 0.012, 1.1, "sine");
      }
      if (isGerman && step % 3 === 0) pluck(frequency * 1.5, now + 0.08, 0.004, 0.42, "sine");
    }, isGerman ? 390 : 360);
    return () => window.clearInterval(timer);
  }, [musicOn, muted, playing, volume, current.scene, current.country?.countryCode]);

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
          <div className={styles.scene + " " + styles[current.scene] + " " + styles["filter" + filter] + (!playing ? " " + styles.paused : "")}>
            <div className={styles.campusMapShot} aria-hidden="true" style={{ transform: "scale(1.16)", transformOrigin: `${focusPlace?.x ?? 50}% ${focusPlace?.y ?? 50}%` }}>
              <img src="/aiu-campus-ground.svg" alt="" />
              <div className={`${styles.mapBuilding} ${styles.mapMain} ${focusBuilding === "main" ? styles.mapBuildingFocus : ""}`} style={buildingStyle("main")}><Building kind="main"/><small>ALA-TOO · MAIN BLOCK</small></div>
              <div className={`${styles.mapBuilding} ${styles.mapLibrary} ${focusBuilding === "library" ? styles.mapBuildingFocus : ""}`} style={buildingStyle("library")}><Building kind="library"/><small>LIBRARY</small></div>
              <div className={`${styles.mapBuilding} ${styles.mapFaculty} `} style={buildingStyle("faculty")}><Building kind="faculty"/><small>FACULTY</small></div>
              <div className={`${styles.mapBuilding} ${styles.mapGameLab} ${focusBuilding === "gamelab" ? styles.mapBuildingFocus : ""}`} style={buildingStyle("gamelab")}><Building kind="gamelab"/><small>GAMELAB</small></div>
              <div className={`${styles.mapBuilding} ${styles.mapInternational} ${focusBuilding === "international" ? styles.mapBuildingFocus : ""}`} style={buildingStyle("international")}><Building kind="international"/><small>INTERNATIONAL OFFICE</small></div>
            </div>
            <div className={styles.skyGlow}/><div className={styles.sun}/><div className={styles.mountains}/>
            <div className={styles.cloud + " " + styles.cloudOne}/><div className={styles.cloud + " " + styles.cloudTwo}/>
            <div className={styles.distantCampus}><i/><i/><i/></div>
            
            <div className={styles.windows}/>
            <div className={styles.ground}><span/><span/><span/></div>
            <div className={styles.lamp + " " + styles.lampOne}/><div className={styles.lamp + " " + styles.lampTwo}/>
            <div className={styles.tree + " " + styles.treeOne} aria-hidden="true"/><div className={styles.tree + " " + styles.treeTwo} aria-hidden="true"/>
            <div className={styles.locationDecor} aria-hidden="true"><span/><span/><span/><span/></div>
            {current.scene === "global" && <div className={styles.germanyBackdrop} aria-hidden="true"><div className={styles.germanAlps}/><div className={styles.germanCampus}><div className={styles.germanRoof}/><div className={styles.germanTower}/><div className={styles.germanWindows}/><div className={styles.germanDoor}/></div><div className={styles.germanPath}/></div>}
             {current.scene !== "global" && <div className={styles.cultureSet + " " + styles.cultureKyrgyz} aria-hidden="true">
              <div className={styles.cultureHouse}><i/><b/></div>
              <span className={styles.cultureSymbol}>{current.scene === "global" ? "ZITHER" : "KOMUZ"}</span>
              <span className={`${styles.cultureFlag} ${current.scene === "global" ? styles.flagGermany : styles.flagKyrgyz}` } aria-label={current.scene === "global" ? "German flag" : "Kyrgyzstan flag"} />
              <small>{current.scene === "global" ? "BAVARIA · GERMANY" : "KYRGYZSTAN · HERITAGE"}</small>
            </div>}
            <div className={styles.filmPetals} aria-hidden="true"><span/><span/><span/><span/><span/></div>
            <div className={styles.sceneProps} aria-hidden="true">{current.scene === "study" ? <><span className={styles.bookStack}><BookOpen/></span><span className={styles.deskProp}><Flower2/></span><span className={styles.laptopProp}><Laptop/></span></> : current.scene === "creative" ? <><span className={styles.bookStack}><Sparkles/></span><span className={styles.deskProp}><Palette/></span><span className={styles.laptopProp}><Laptop/></span></> : current.scene === "global" ? <><span className={styles.bookStack}><BookOpen/></span><span className={styles.deskProp}><Plane/></span><span className={styles.laptopProp}><Sparkles/></span></> : current.scene === "future" ? <><span className={styles.bookStack}><Sparkles/></span><span className={styles.deskProp}><Flower2/></span><span className={styles.laptopProp}><BookOpen/></span></> : <><span className={styles.bookStack}><Flower2/></span><span className={styles.deskProp}><BookOpen/></span><span className={styles.laptopProp}><Sparkles/></span></>}</div>
            
            {current.country && <div className={styles.countryCard}><span className={`${styles.flagBadge} ${current.country.countryCode === "DE" ? styles.flagGermany : styles.flagKyrgyz}` } aria-label={`${current.country.countryName} flag`} /><div><b>{current.country.countryName}</b><small>{current.country.kind === "dual-degree" ? "DUAL DEGREE" : "ACADEMIC EXCHANGE"} · {current.country.institution}</small></div></div>}
            <div className={styles.sceneLocation}><span>LOCATION</span><b>{current.scene === "arrival" ? "AIU · MAIN CAMPUS" : current.scene === "study" ? "UNIVERSITY LIBRARY" : current.scene === "creative" ? "GAMELAB · CREATIVE STUDIO" : current.scene === "global" ? (current.country?.institution ?? "INTERNATIONAL CAMPUS") : "THE NEXT CHAPTER"}</b></div>
            <div className={styles.walker} key={active} style={{ "--walk-from": `${walkFrom}%`, "--walk-to": `${walkTo}%`, "--walk-from-y": `${walkFromY}%`, "--walk-to-y": `${walkToY}%` } as CSSProperties}><span><ChibiSvg style={student.characterStyle ?? "girl"} look={{ hair: "#17131c", hairHi: "#66576d", eyes: "#171322", top: "#536f9c", bottom: "#a66f91", accent: "#f1bfd0" }}/></span><small>{student.name.split(" ")[0]}</small></div>
            <div className={styles.filmGrain}/><div className={styles.vignette}/>
            <div className={styles.sceneCaption} key={active}><small>{current.year} · {current.place}</small><b>{current.title}</b><span>{current.copy}</span></div>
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
              <button onClick={toggleMusic} className={musicOn ? styles.soundActive : ""} aria-label={musicOn ? "Pause music" : "Play music"}><Music2 size={15}/><span>{musicOn ? (current.scene === "global" ? "GERMAN WALTZ" : "KOMUZ & ORCHESTRA") : "MUSIC OFF"}</span></button>
              <button onClick={() => setMuted((value) => !value)} aria-label={muted ? "Unmute music" : "Mute music"}>{muted ? <VolumeX size={16}/> : <Volume2 size={16}/>}</button>
              <input className={styles.volumeSlider} type="range" min="0" max="1" step="0.05" value={volume} onChange={(event) => setVolume(Number(event.target.value))} aria-label="Music volume"/>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.chapter}>
        <div className={styles.chapterCopy}><span className={styles.kicker}>ГЛАВА {String(active + 1).padStart(2, "0")} · {current.year}</span><h2>{current.icon} {current.title}</h2><p>{current.copy}</p><strong>{current.stat}</strong></div>

      </section>

      <section className={styles.timeline}>
        <div className={styles.timelineHead}><div><span className={styles.kicker}>YOUR TIMELINE</span><h3>Мой путь: от первого дня до новых горизонтов</h3></div><div className={styles.filters}><span>VISUAL MOOD</span><button className={filter === "cinema" ? styles.filterActive : ""} onClick={() => setFilter("cinema")}>CINEMA</button><button className={filter === "sakura" ? styles.filterActive : ""} onClick={() => setFilter("sakura")}>SAKURA</button><button className={filter === "golden" ? styles.filterActive : ""} onClick={() => setFilter("golden")}>GOLDEN</button><button className={filter === "aurora" ? styles.filterActive : ""} onClick={() => setFilter("aurora")}>AURORA</button><button className={filter === "dream" ? styles.filterActive : ""} onClick={() => setFilter("dream")}>DREAM</button></div></div>
        <div className={styles.steps}>{chapters.map((chapter, index) => <button key={chapter.scene} className={index === active ? styles.activeStep : index < active ? styles.doneStep : ""} onClick={() => { setActive(index); setPlaying(false); setFinished(false); }}><span>{chapter.icon}</span><b>{chapter.year}</b><small>{chapter.place}</small></button>)}</div>
      </section>

      <footer className={styles.footer}>
        <div><b>YOUR STORY CAN ALWAYS BE REVISITED.</b><small>Explore the campus map or replay this journey at any time.</small></div>
        <div className={styles.footerActions}><button className={styles.secondary} onClick={replay}><RotateCcw size={17}/> Watch again</button><button className={styles.primary} onClick={onExploreMap}><MapPinned size={17}/> Explore campus map</button></div>
      </footer>
      <p className={styles.disclaimer}>ЛИЧНАЯ ДЕМО-ИСТОРИЯ · Даты и достижения взяты из демонстрационного профиля Nurjamal. Музыка создана специально для фильма: комузный мотив для глав AIU и оригинальный немецкий вальсовый мотив для главы Hof. Культурные сцены художественные. Музыкальные темы оригинальные и вдохновлены традиционными инструментами и ритмами. Это не подключение к официальной системе AIU.</p>
    </main>
  );
}
