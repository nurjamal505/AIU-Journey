"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Volume2, VolumeX, X, Cat, Flower2, Heart, Sparkles } from "lucide-react";
import { campusPlaces, students } from "@/data/demo";

type Place = typeof campusPlaces[number];
type Point = { x: number; y: number };
type Decoration = { id: number; emoji: string; x: number; y: number };
type CatFriend = { id: string; name: string; x: number; y: number; outfit: string; fur: string; pattern: string; line: string };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const friends: CatFriend[] = [
  { id: "ak-moor", name: "Ak-Moor", x: 18, y: 78, outfit: "white kalpak", fur: "#eee7d9", pattern: "cream-tabby", line: "Салам! Кош келиңиз! I am Ak-Moor. Welcome to our little campus! 🐾" },
  { id: "bai-barys", name: "Bai-Barys", x: 82, y: 78, outfit: "blue chapan", fur: "#858b91", pattern: "silver-tabby", line: "Билим — түгөнбөгөн байлык! Knowledge is your superpower. ✨" },
  { id: "kymyz", name: "Kymyz", x: 63, y: 89, outfit: "red velvet vest", fur: "#f0a45f", pattern: "ginger-tabby", line: "Take a break, досум! A little rest is part of the adventure. 🌷" },
];

function KyrgyzCat({ outfit, fur, pattern }: { outfit: string; fur: string; pattern: string }) {
  const blue = outfit === "blue chapan";
  const red = outfit === "red velvet vest";
  return <svg viewBox="0 0 100 116" role="img" aria-label={"Cute cat wearing " + outfit} className="ky-cat-svg">
    <ellipse cx="50" cy="108" rx="29" ry="5" fill="#66558b" opacity=".15"/>
    <path d="M22 48 L18 13 Q17 5 26 13 L40 27 Q50 23 60 27 L75 12 Q84 5 82 17 L78 50" fill={fur} stroke="#8b718b" strokeWidth="3" strokeLinejoin="round"/>
    <ellipse cx="50" cy="53" rx="34" ry="34" fill={fur} stroke="#675a58" strokeWidth="3"/><path d={pattern === "ginger-tabby" ? "M31 31 Q38 40 33 48 M44 23 Q50 34 46 42 M61 25 Q57 36 64 44 M69 39 Q62 46 70 52 M25 49 Q34 54 31 62" : pattern === "silver-tabby" ? "M29 30 Q38 40 34 49 M43 22 Q50 34 46 43 M61 24 Q57 36 64 45 M71 39 Q62 48 70 55 M24 48 Q33 54 29 63" : "M34 27 Q40 36 35 43 M48 22 Q54 33 49 41 M65 29 Q59 37 65 44"} fill="none" stroke={pattern === "ginger-tabby" ? "#a65e35" : pattern === "silver-tabby" ? "#555d65" : "#b6a58f"} strokeWidth="4" strokeLinecap="round" opacity=".85"/>
    <path d="M31 54 Q35 49 40 54 M60 54 Q65 49 69 54" fill="none" stroke="#57465f" strokeWidth="3" strokeLinecap="round"/>
    <path d="M47 64 Q50 68 53 64" fill="none" stroke="#d98ca6" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M50 61 L47 59 L53 59 Z" fill="#dc8ca6"/>
    <path d="M19 86 Q20 73 34 72 L66 72 Q80 73 81 86 L78 108 L22 108 Z" fill={blue ? "#3975a7" : red ? "#b94757" : "#e7c8a0"} stroke="#80678a" strokeWidth="3"/>
    <path d="M37 75 L50 90 L63 75" fill="#fff4e9" stroke="#80678a" strokeWidth="2"/>
    <path d="M50 90 L50 107 M29 91 L71 91 M29 99 L71 99" stroke={blue ? "#f6d47c" : "#f7d98e"} strokeWidth="2.5" strokeDasharray="3 3"/>
    <path d="M25 79 Q50 87 75 79" fill="none" stroke="#f7d98e" strokeWidth="3"/>
    {blue ? <><path d="M31 24 L50 4 L69 24 L63 32 L37 32 Z" fill="#fff" stroke="#54789d" strokeWidth="3"/><path d="M38 23 L50 10 L62 23" fill="none" stroke="#d6a94f" strokeWidth="3"/><path d="M39 30 L61 30" stroke="#d6a94f" strokeWidth="3"/></> : <><path d="M29 28 L50 5 L71 28 L65 35 L35 35 Z" fill={red ? "#b84b58" : "#f8f4e8"} stroke={red ? "#8c3747" : "#9a8790"} strokeWidth="3"/><path d="M38 26 L50 12 L62 26" fill="none" stroke="#d8ae58" strokeWidth="3"/><path d="M39 33 L61 33" stroke="#d8ae58" strokeWidth="3"/></>}
    <path d="M16 60 Q3 55 9 43 M84 60 Q97 55 91 43" fill="none" stroke="#8b718b" strokeWidth="3" strokeLinecap="round"/>
    <path d="M40 60 L24 58 M40 65 L24 68 M60 60 L76 58 M60 65 L76 68" stroke="#b28b93" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="35" cy="62" r="4" fill="#f2a2b7" opacity=".7"/><circle cx="65" cy="62" r="4" fill="#f2a2b7" opacity=".7"/>
  </svg>;
}

function ChibiAvatar({ avatar, style }: { avatar: string; style: "girl" | "boy" }) {
  return <div className={"chibi-avatar " + style} aria-label={style === "girl" ? "Female chibi avatar" : "Male chibi avatar"}>
    <div className="chibi-hair-back" />
    <div className="chibi-head">
      {avatar ? <img src={avatar} alt="Your avatar portrait" /> : <span className="chibi-face-fallback"><i className="face-eye eye-left"/><i className="face-eye eye-right"/><i className="face-mouth"/><i className="face-nose"/></span>}
      <span className="chibi-bangs" />
      <span className="chibi-blush blush-left" /><span className="chibi-blush blush-right" />
    </div>
    <span className="chibi-arm arm-left"/><span className="chibi-arm arm-right"/>
    <div className="chibi-neck" />
    <div className="chibi-body"><span className="chibi-collar">✦</span><span className="chibi-bow">♡</span></div>
    <span className="chibi-leg leg-left"/><span className="chibi-leg leg-right"/>
    <span className="chibi-sock sock-left"/><span className="chibi-sock sock-right"/>
    <span className="chibi-shoe shoe-left" /><span className="chibi-shoe shoe-right" />
    <span className="chibi-spark">✧</span>
  </div>;
}

export default function JourneyWorld({ avatar, onExit }: { avatar: string; onExit: () => void }) {
  const [position, setPosition] = useState<Point>({ x: 50, y: 79 });
  const [activePlace, setActivePlace] = useState<Place | null>(null);
  const [storyPlace, setStoryPlace] = useState<Place | null>(null);
  const homePosition = { x: 50, y: 79 };
  const [toast, setToast] = useState("Welcome to your little AIU world! Walk around and say hi to the cats ✨");
  const [soundOn, setSoundOn] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [walking, setWalking] = useState(false);
  const [avatarStyle, setAvatarStyle] = useState<"girl" | "boy">("girl");
  const [sparkle, setSparkle] = useState(0);
  const [activeCat, setActiveCat] = useState<CatFriend | null>(null);
  const [selectedDecor, setSelectedDecor] = useState<string | null>(null);
  const [decorations, setDecorations] = useState<Decoration[]>([]);
  const [showDecor, setShowDecor] = useState(false);
  const [catTreats, setCatTreats] = useState<string[]>([]);
  const audioRef = useRef<AudioContext | null>(null);
  const moveTimer = useRef<number | null>(null);
  const musicTimer = useRef<number | null>(null);
  const student = students[0];

  useEffect(() => {
    const savedStyle = window.localStorage.getItem("aiu-journey-avatar-style");
    if (savedStyle === "girl" || savedStyle === "boy") setAvatarStyle(savedStyle);
  }, []);

  useEffect(() => {
    if (!musicOn) { if (musicTimer.current) window.clearInterval(musicTimer.current); musicTimer.current = null; return; }
    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = audioRef.current ?? new AudioContextClass();
    audioRef.current = ctx;
    if (ctx.state === "suspended") void ctx.resume();
    const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46];
    let index = 0;
    const playNote = () => {
      const osc = ctx.createOscillator(); const gain = ctx.createGain();
      osc.type = "sine"; osc.frequency.value = notes[index++ % notes.length];
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.018, ctx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.48);
      osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + 0.5);
    };
    playNote(); musicTimer.current = window.setInterval(playNote, 620);
    return () => { if (musicTimer.current) window.clearInterval(musicTimer.current); musicTimer.current = null; };
  }, [musicOn]);

  function changeAvatarStyle(style: "girl" | "boy") {
    setAvatarStyle(style);
    window.localStorage.setItem("aiu-journey-avatar-style", style);
    setToast(style === "girl" ? "Your chibi heroine is ready! ♡" : "Your chibi hero is ready! ✨");
  }

  const playSound = useCallback((kind: "step" | "discover" | "cat" | "place" = "step") => {
    if (!soundOn) return;
    try {
      const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = audioRef.current ?? new AudioContextClass();
      audioRef.current = ctx;
      if (ctx.state === "suspended") void ctx.resume();
      const now = ctx.currentTime;
      const patterns: Record<typeof kind, number[]> = {
        step: [392], discover: [659.25, 783.99, 987.77, 1174.66],
        cat: [880, 1174.66, 1046.5, 783.99], place: [523.25, 659.25, 783.99],
      };
      patterns[kind].forEach((frequency, index) => {
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();
        const duration = kind === "step" ? 0.09 : 0.28;
        oscillator.type = kind === "cat" ? "triangle" : "sine";
        oscillator.frequency.setValueAtTime(frequency, now + index * (kind === "step" ? 0 : 0.075));
        if (kind === "cat") oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.72, now + index * 0.075 + 0.16);
        gain.gain.setValueAtTime(0.0001, now + index * 0.075);
        gain.gain.exponentialRampToValueAtTime(kind === "step" ? 0.012 : 0.045, now + index * 0.075 + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.075 + duration);
        oscillator.connect(gain); gain.connect(ctx.destination);
        oscillator.start(now + index * 0.075); oscillator.stop(now + index * 0.075 + duration);
      });
    } catch { setToast("Sound is unavailable in this browser. The adventure still works ♡"); }
  }, [soundOn]);

  const move = useCallback((dx: number, dy: number) => {
    const next = { x: clamp(position.x + dx, 5, 95), y: clamp(position.y + dy, 14, 88) };
    setPosition(next);
    setWalking(true);
    playSound("step");
    if (moveTimer.current) window.clearTimeout(moveTimer.current);
    moveTimer.current = window.setTimeout(() => setWalking(false), 220);
    const place = campusPlaces.find((item) => Math.hypot(item.x - next.x, item.y - next.y) < 8);
    if (place && activePlace?.id !== place.id) {
      setActivePlace(place); setToast("You discovered " + place.name + "! " + place.note);
      setSparkle(value => value + 1); playSound("discover");
    }
    const cat = friends.find((item) => Math.hypot(item.x - next.x, item.y - next.y) < 8);
    if (cat && activeCat?.id !== cat.id) meetCat(cat);
  }, [position, activePlace, activeCat, playSound]);

  function meetCat(cat: CatFriend) {
    setActiveCat(cat); setToast(cat.line); setSparkle(value => value + 10); playSound("cat");
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const directions: Record<string, Point> = {
        arrowup: { x: 0, y: -3.2 }, w: { x: 0, y: -3.2 },
        arrowdown: { x: 0, y: 3.2 }, s: { x: 0, y: 3.2 },
        arrowleft: { x: -3.2, y: 0 }, a: { x: -3.2, y: 0 },
        arrowright: { x: 3.2, y: 0 }, d: { x: 3.2, y: 0 },
      };
      const direction = directions[event.key.toLowerCase()];
      if (direction) { event.preventDefault(); move(direction.x, direction.y); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => { window.removeEventListener("keydown", onKeyDown); if (moveTimer.current) window.clearTimeout(moveTimer.current); };
  }, [move]);

  function walkToPlace(place: Place) {
    const next = { x: clamp(place.x, 5, 95), y: clamp(place.y + 12, 14, 88) };
    setStoryPlace(null); setPosition(next); setWalking(true);
    window.setTimeout(() => {
      setWalking(false); setActivePlace(place); setStoryPlace(place);
      setToast("You arrived at " + place.name + ". Your story is waiting here ✨");
      setSparkle(value => value + 1); playSound("discover");
    }, 520);
  }

  function returnToPath() {
    setStoryPlace(null); setPosition(homePosition); setWalking(true);
    window.setTimeout(() => setWalking(false), 420);
    setToast("Back at the central path. Choose your next chapter ♡");
    setActivePlace(null);
  }

  function handleMapClick(event: React.MouseEvent<HTMLDivElement>) {
    if (selectedDecor) {
      const bounds = event.currentTarget.getBoundingClientRect();
      const item = { id: Date.now(), emoji: selectedDecor, x: clamp(((event.clientX - bounds.left) / bounds.width) * 100, 4, 96), y: clamp(((event.clientY - bounds.top) / bounds.height) * 100, 12, 88) };
      setDecorations(current => [...current, item]); setSelectedDecor(null);
      setToast("A new little decoration! You made this corner yours ♡"); playSound("place");
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    const point = { x: clamp(((event.clientX - bounds.left) / bounds.width) * 100, 5, 95), y: clamp(((event.clientY - bounds.top) / bounds.height) * 100, 14, 88) };
    setPosition(point); setWalking(true);
    window.setTimeout(() => setWalking(false), 300);
    const cat = friends.find(item => Math.hypot(item.x - point.x, item.y - point.y) < 10);
    if (cat) meetCat(cat);
    else {
      const place = campusPlaces.find(item => Math.hypot(item.x - point.x, item.y - point.y) < 10);
      if (place) { setActivePlace(place); setToast(place.note); setSparkle(value => value + 1); playSound("discover"); }
    }
  }

  return (
    <main className="journey-world">
      <div className="world-sky"><span className="world-sun">☀️</span><span className="world-cloud cloud-a">☁️</span><span className="world-cloud cloud-b">☁️</span><span className="world-cloud cloud-c">☁️</span></div>
      <header className="world-topbar">
        <button className="world-back" onClick={onExit}><X size={17}/> Back to story</button>
        <div className="world-brand"><span className="aiu-seal"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="#173d72" stroke="#d8b35d" strokeWidth="2"/><circle cx="32" cy="32" r="22" fill="#fff8e8"/><circle cx="43" cy="18" r="6" fill="#e4a63c"/><path d="M12 43L27 22l9 13 7-9 10 17Z" fill="#315d91"/><path d="M12 44H52" stroke="#bd4b4c" strokeWidth="3"/></svg></span><div><b>ALA-TOO JOURNEY</b><small>INTERNATIONAL UNIVERSITY · 1996</small></div></div>
        <div className="world-actions"><div className="avatar-style-switch" role="group" aria-label="Choose chibi avatar"><button className={avatarStyle === "girl" ? "selected" : ""} onClick={() => changeAvatarStyle("girl")} aria-pressed={avatarStyle === "girl"}>♀</button><button className={avatarStyle === "boy" ? "selected" : ""} onClick={() => changeAvatarStyle("boy")} aria-pressed={avatarStyle === "boy"}>♂</button></div><span className="world-xp">✨ {780 + sparkle * 25} XP</span><button className="world-sound" onClick={() => { setSoundOn(value => !value); setToast(soundOn ? "Sound effects off ♡" : "Meows and game sounds on! ♫"); }} aria-label={soundOn ? "Mute sound effects" : "Enable sound effects"}>{soundOn ? <Volume2 size={18}/> : <VolumeX size={18}/>}</button><button className="world-sound music-toggle" onClick={() => { setMusicOn(value => !value); setToast(musicOn ? "Campus melody paused" : "Campus melody playing ♫"); }} aria-label={musicOn ? "Pause music" : "Play music"}>{musicOn ? "♫" : "♪"}</button></div>
      </header>
      <section className={selectedDecor ? "world-scene placing-decor" : "world-scene"} onClick={handleMapClick} aria-label="Interactive campus map. Click a place to walk there.">
        <div className="anime-campus-backdrop" aria-hidden="true">
          <div className="anime-campus-title"><span className="campus-seal"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" fill="#173d72" stroke="#d8b35d" strokeWidth="2"/><circle cx="32" cy="32" r="22" fill="#fff8e8"/><circle cx="43" cy="18" r="6" fill="#e4a63c"/><path d="M12 43L27 22l9 13 7-9 10 17Z" fill="#315d91"/><path d="M12 44H52" stroke="#bd4b4c" strokeWidth="3"/></svg></span> ALA-TOO INTERNATIONAL UNIVERSITY <small>BISHKEK · KYRGYZSTAN</small></div>
          <div className="anime-campus-sun">☀</div>
          <div className="anime-campus-path"/>
          <div className="anime-campus-garden garden-left">🌷　🌼　🌿　🌷</div>
          <div className="anime-campus-garden garden-right">🌸　🌿　🌼　🌸</div><div className="tech-props tech-left"><span>💻</span><b>CODE LAB</b><small>0101 · CREATE</small></div><div className="tech-props tech-right"><span>🎧</span><b>IT STUDENT ZONE</b><small>BUILD · DEBUG · REPEAT</small></div><div className="campus-laptop">💻<small>AIU DEV CLUB</small></div>
        </div>
        {decorations.map(item => <button key={item.id} className="world-decoration" style={{left:item.x+"%",top:item.y+"%"}} onClick={event => {event.stopPropagation();setDecorations(current=>current.filter(d=>d.id!==item.id));setToast("Decoration picked up!");}} title="Pick up decoration">{item.emoji}</button>)}
        {campusPlaces.map((place, index) => <button key={place.id} type="button" className={"campus-hotspot " + (activePlace?.id === place.id ? "selected" : "")} style={{ left: place.x + "%", top: place.y + "%" }} onClick={event => { event.stopPropagation(); walkToPlace(place); }} aria-label={"Enter " + place.name}><span className="hotspot-dot">{index + 1}</span><b>{place.name}</b></button>)}
        {friends.map(cat => <button key={cat.id} className="world-cat-friend" style={{left:cat.x+"%",top:cat.y+"%"}} onClick={event=>{event.stopPropagation();meetCat(cat);}}><KyrgyzCat outfit={cat.outfit} fur={cat.fur} pattern={cat.pattern}/><b>{cat.name}</b><small>MEOW · САЛАМ!</small></button>)}
        <div className={walking ? "world-player walking" : "world-player"} style={{ left: position.x + "%", top: position.y + "%" }} onClick={event => event.stopPropagation()}><span className="player-shadow"/><div className="player-sprite"><ChibiAvatar avatar={avatar} style={avatarStyle} /></div><b>{student.name.split(" ")[0]}</b><small>YOU ARE HERE</small></div>
        <div className="world-floating world-float-one">✧</div><div className="world-floating world-float-two">♡</div><div className="world-floating world-float-three">✦</div>
        <div className="world-map-label">ALA-TOO INTERNATIONAL UNIVERSITY · STORY MODE · DEMO MAP</div>
      </section>
      <footer className="world-bottom">
        <div className="world-toast"><span>🐾</span><p>{toast}</p></div>
        <div className="world-controls"><span>MOVE</span><button onClick={() => move(0,-4)} aria-label="Move up"><ArrowUp/></button><div><button onClick={() => move(-4,0)} aria-label="Move left"><ArrowLeft/></button><button onClick={() => move(0,4)} aria-label="Move down"><ArrowDown/></button><button onClick={() => move(4,0)} aria-label="Move right"><ArrowRight/></button></div><small>WASD / ARROWS</small></div>
        <div className="world-discoveries"><span>YOUR DISCOVERIES</span><b>🌟 {sparkle} / {campusPlaces.length + friends.length}</b><small>{activeCat ? "Cat friend: "+activeCat.name : activePlace ? activePlace.name : "Find a place or a cat!"}</small></div>
      </footer>
      <div className="world-toybox"><button className={showDecor ? "toybox-toggle active" : "toybox-toggle"} onClick={()=>setShowDecor(value=>!value)}><Flower2 size={16}/> Decorate campus <span>＋</span></button>{showDecor && <div className="toybox-items"><b>Choose a decoration, then tap the map</b>{["🌸","🌷","🍓","🧋","🎀","⭐","🪴","🧸","💌","🐾"].map(item=><button key={item} className={selectedDecor===item?"chosen":""} onClick={()=>setSelectedDecor(value=>value===item?null:item)}>{item}</button>)}<button className="toybox-done" onClick={()=>setSelectedDecor(null)}>Done</button></div>}</div>
      {storyPlace && <section className="world-story-overlay" role="dialog" aria-modal="true" aria-labelledby="world-story-title" onClick={event => event.stopPropagation()}><div className="world-story-card"><div className={"world-story-art room-scene room-"+storyPlace.id}>
        <div className="room-ceiling-light">✧</div><div className="room-window"><span>☀</span><i>☁</i><b>AIU CAMPUS</b></div>
        <div className="room-wall-clock">◷</div><div className="room-poster"><b>{({main:"WELCOME TO AIU",faculty:"ENGINEERING • CODE • CREATE",library:"READ • LEARN • DISCOVER",gamelab:"GAME DESIGN LAB",student:"STUDENT COMMUNITY",garden:"TAKE A BREATH",international:"GLOBAL OPPORTUNITIES",cafeteria:"CAFÉ • FRIENDS • BREAK",arts:"SKETCH • DESIGN • MAKE",auditorium:"IDEAS ON STAGE","student-services":"HERE TO HELP",sports:"MOVE • PLAY • RESET",residence:"YOUR CAMPUS HOME"} as Record<string,string>)[storyPlace.id] || storyPlace.name.toUpperCase()}</b><span>✦　✧　✦</span></div>
        <div className="room-bookshelf"><i>📚</i><i>📗</i><i>📘</i><i>📙</i><i>📕</i></div>
        <div className="room-desk"><div className="room-monitor"><span>AIU</span><i>01<br/>CODE<br/>LAB</i></div><div className="room-keyboard">▤ ▤ ▤ ▤ ▤</div><div className="room-mug">☕</div></div>
        <div className="room-chair">♧</div><div className="room-plant">🪴</div><div className="room-rug"/>
        <div className="room-door"><span>ROOM {String(campusPlaces.findIndex(place => place.id === storyPlace.id)+1).padStart(2,"0")}</span></div>
        <div className="room-character room-player-avatar"><ChibiAvatar avatar={avatar} style={avatarStyle}/><b>{student.name.split(" ")[0]}</b></div>
        <div className="room-entry-label"><b>{storyPlace.emoji} {storyPlace.name}</b><small>YOU ENTERED THE ROOM</small></div>
      </div><div className="world-story-copy"><small>AIU JOURNEY · {({main:"2023 · THE BEGINNING",faculty:"2024 · IT & CREATIVE STUDIES",library:"2023–2026 · STUDY YEARS",gamelab:"2025 · GAMELAB CLUB",student:"2025 · CAMPUS LIFE",garden:"2026 · LITTLE BREAKS",international:"2025–2026 · HOF, GERMANY",cafeteria:"2023–2026 · EVERYDAY MOMENTS",arts:"2024 · DESIGN & IDEAS",auditorium:"2025 · CAMPUS EVENTS","student-services":"2023–2026 · STUDENT SUPPORT",sports:"2024–2026 · BALANCE",residence:"2023 · NEW CHAPTER"} as Record<string,string>)[storyPlace.id] || "YOUR AIU STORY"} · ROOM {String(campusPlaces.findIndex(place => place.id === storyPlace.id) + 1).padStart(2,"0")}</small><h2 id="world-story-title">{storyPlace.name}</h2><p>{storyPlace.story || storyPlace.note}</p><div className="world-story-actions"><button onClick={returnToPath}>↩ Back outside to campus</button><div className="room-hop"><button onClick={() => { const i=campusPlaces.findIndex(p=>p.id===storyPlace.id); setStoryPlace(campusPlaces[(i-1+campusPlaces.length)%campusPlaces.length]); }} aria-label="Previous room">←</button><button onClick={() => { const i=campusPlaces.findIndex(p=>p.id===storyPlace.id); setStoryPlace(campusPlaces[(i+1)%campusPlaces.length]); }} aria-label="Next room">Next room →</button></div></div></div><button className="world-story-close" onClick={returnToPath} aria-label="Return to campus path">×</button></div></section>}
      {activePlace && !storyPlace && <aside className="world-place-pop"><button onClick={() => setActivePlace(null)} aria-label="Close place details">×</button><span>{activePlace.emoji}</span><div><b>{activePlace.name}</b><p>{activePlace.note}</p></div><small>LOCATION DISCOVERED ✨</small></aside>}
      {activeCat && <aside className="world-cat-pop"><button onClick={()=>setActiveCat(null)} aria-label="Close cat greeting">×</button><div className="cat-pop-art"><KyrgyzCat outfit={activeCat.outfit} fur={activeCat.fur} pattern={activeCat.pattern}/></div><div><b>{activeCat.name} says meow!</b><p>{activeCat.line}</p><button className="cat-treat" onClick={()=>{setCatTreats(current=>current.includes(activeCat.id)?current:[...current,activeCat.id]);setToast(activeCat.name+" loved the little treat! Рахмат!");setSparkle(value=>value+15);playSound("cat");}}>🍓 Give a treat {catTreats.includes(activeCat.id)?"♥":"+"}</button></div><small>{activeCat.outfit.toUpperCase()} · KYRGYZ CAT FRIEND</small></aside>}
    </main>
  );
}
