"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Volume2, VolumeX, X } from "lucide-react";
import { campusPlaces, memories, students } from "@/data/demo";

type Place = typeof campusPlaces[number];
type Point = { x: number; y: number };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export default function JourneyWorld({ avatar, onExit }: { avatar: string; onExit: () => void }) {
  const [position, setPosition] = useState<Point>({ x: 48, y: 73 });
  const [destination, setDestination] = useState<Place | null>(null);
  const [activePlace, setActivePlace] = useState<Place | null>(null);
  const [toast, setToast] = useState("Welcome to your little AIU world! Use WASD or arrow keys to explore ✨");
  const [soundOn, setSoundOn] = useState(false);
  const [walking, setWalking] = useState(false);
  const [sparkle, setSparkle] = useState(0);
  const audioRef = useRef<AudioContext | null>(null);
  const moveTimer = useRef<number | null>(null);
  const student = students[0];

  const playChime = useCallback((kind: "step" | "discover" = "step") => {
    if (!soundOn) return;
    try {
      const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = audioRef.current ?? new AudioContextClass();
      audioRef.current = ctx;
      if (ctx.state === "suspended") void ctx.resume();
      const now = ctx.currentTime;
      const notes = kind === "discover" ? [659.25, 783.99, 987.77] : [523.25];
      notes.forEach((frequency, index) => {
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, now + index * 0.09);
        gain.gain.exponentialRampToValueAtTime(kind === "discover" ? 0.075 : 0.025, now + index * 0.09 + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.09 + 0.22);
        oscillator.connect(gain);
        gain.connect(ctx.destination);
        oscillator.start(now + index * 0.09);
        oscillator.stop(now + index * 0.09 + 0.24);
      });
    } catch {
      setToast("Sound is unavailable in this browser. The adventure still works ♡");
    }
  }, [soundOn]);

  const discover = useCallback((point: Point) => {
    const place = campusPlaces.find((item) => Math.hypot(item.x - point.x, item.y - point.y) < 9);
    if (!place) return;
    setActivePlace(place);
    setDestination(null);
    setToast(`You discovered ${place.name}! ${place.note} ✨`);
    setSparkle((value) => value + 1);
    playChime("discover");
  }, [playChime]);

  const move = useCallback((dx: number, dy: number) => {
    setPosition((current) => {
      const next = { x: clamp(current.x + dx, 5, 95), y: clamp(current.y + dy, 14, 88) };
      const place = campusPlaces.find((item) => Math.hypot(item.x - next.x, item.y - next.y) < 9);
      if (place) {
        setActivePlace(place);
        setToast(`You arrived at ${place.name}! ${place.note}`);
        setSparkle((value) => value + 1);
        playChime("discover");
      }
      return next;
    });
    setWalking(true);
    playChime("step");
    if (moveTimer.current) window.clearTimeout(moveTimer.current);
    moveTimer.current = window.setTimeout(() => setWalking(false), 180);
  }, [playChime]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      const directions: Record<string, Point> = {
        arrowup: { x: 0, y: -3.4 }, w: { x: 0, y: -3.4 },
        arrowdown: { x: 0, y: 3.4 }, s: { x: 0, y: 3.4 },
        arrowleft: { x: -3.4, y: 0 }, a: { x: -3.4, y: 0 },
        arrowright: { x: 3.4, y: 0 }, d: { x: 3.4, y: 0 },
      };
      const direction = directions[key];
      if (direction) {
        event.preventDefault();
        move(direction.x, direction.y);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (moveTimer.current) window.clearTimeout(moveTimer.current);
    };
  }, [move]);

  function walkToPlace(place: Place) {
    setDestination(place);
    const next = { x: clamp(place.x - 5, 5, 95), y: clamp(place.y + 11, 14, 88) };
    setPosition(next);
    setWalking(true);
    window.setTimeout(() => {
      setWalking(false);
      setActivePlace(place);
      setDestination(null);
      setToast(`Adventure unlocked: ${place.name} ♡ ${place.note}`);
      setSparkle((value) => value + 1);
      playChime("discover");
    }, 520);
  }

  function handleMapClick(event: React.MouseEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const point = {
      x: clamp(((event.clientX - bounds.left) / bounds.width) * 100, 5, 95),
      y: clamp(((event.clientY - bounds.top) / bounds.height) * 100, 14, 88),
    };
    setPosition(point);
    setWalking(true);
    window.setTimeout(() => {
      setWalking(false);
      discover(point);
    }, 420);
  }

  return (
    <main className="journey-world">
      <div className="world-sky"><span className="world-sun">☀️</span><span className="world-cloud cloud-a">☁️</span><span className="world-cloud cloud-b">☁️</span><span className="world-cloud cloud-c">☁️</span></div>
      <header className="world-topbar">
        <button className="world-back" onClick={onExit}><X size={17}/> Back to story</button>
        <div className="world-brand"><span>🌸</span><div><b>AIU DREAMLAND</b><small>YOUR CAMPUS ADVENTURE</small></div></div>
        <div className="world-actions"><span className="world-xp">✨ {780 + sparkle * 25} XP</span><button className="world-sound" onClick={() => { setSoundOn((value) => !value); if (!soundOn) setToast("Sound effects enabled ♫"); }} aria-label={soundOn ? "Mute sound effects" : "Enable sound effects"}>{soundOn ? <Volume2 size={18}/> : <VolumeX size={18}/>}</button></div>
      </header>
      <section className="world-scene" onClick={handleMapClick} aria-label="Interactive campus map. Click a place to walk there.">
        <div className="world-hills hill-back"/><div className="world-hills hill-front"/>
        <div className="world-river"/>
        <div className="world-path path-one"/><div className="world-path path-two"/>
        <div className="world-garden garden-one">🌷　🌼　🌷</div><div className="world-garden garden-two">🌸　🌿　🌸</div>
        <div className="world-trees tree-line-one">🌳　🌲　🌳　🌸　🌳　🌲</div><div className="world-trees tree-line-two">🌲　🌳　🌸　🌳　🌲</div>
        {campusPlaces.map((place) => (
          <button key={place.id} className={activePlace?.id === place.id ? "world-building discovered" : "world-building"} style={{ left: place.x + "%", top: place.y + "%" }} onClick={(event) => { event.stopPropagation(); walkToPlace(place); }}>
            <span className="building-roof">{place.emoji}</span><b>{place.name}</b><small>EXPLORE ♡</small>
          </button>
        ))}
        <div className={walking ? "world-player walking" : "world-player"} style={{ left: position.x + "%", top: position.y + "%" }} onClick={(event) => event.stopPropagation()}>
          <span className="player-shadow"/>
          <div className="player-sprite">{avatar ? <img src={avatar} alt={student.name} /> : <span className="player-emoji">👩🏻‍🎓</span>}<i>♡</i></div>
          <b>{student.name.split(" ")[0]}</b>
          <small>YOU ARE HERE</small>
        </div>
        <div className="world-floating world-float-one">✧</div><div className="world-floating world-float-two">♡</div><div className="world-floating world-float-three">✦</div>
        <div className="world-map-label">AIU CAMPUS · STORY MODE</div>
      </section>
      <footer className="world-bottom">
        <div className="world-toast"><span>🐾</span><p>{toast}</p></div>
        <div className="world-controls"><span>MOVE</span><button onClick={() => move(0,-4)} aria-label="Move up"><ArrowUp/></button><div><button onClick={() => move(-4,0)} aria-label="Move left"><ArrowLeft/></button><button onClick={() => move(0,4)} aria-label="Move down"><ArrowDown/></button><button onClick={() => move(4,0)} aria-label="Move right"><ArrowRight/></button></div><small>WASD / ARROWS</small></div>
        <div className="world-discoveries"><span>YOUR DISCOVERIES</span><b>🌟 {sparkle} / {campusPlaces.length}</b><small>{activePlace ? activePlace.name : "Find a place to explore"}</small></div>
      </footer>
      {activePlace && <aside className="world-place-pop"><button onClick={() => setActivePlace(null)} aria-label="Close place details">×</button><span>{activePlace.emoji}</span><div><b>{activePlace.name}</b><p>{activePlace.note}</p></div><small>LOCATION DISCOVERED ✨</small></aside>}
    </main>
  );
}
