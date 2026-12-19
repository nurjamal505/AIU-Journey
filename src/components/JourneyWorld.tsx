"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Volume2, VolumeX, X, Cat, Flower2, Heart, Sparkles } from "lucide-react";
import { campusPlaces, students } from "@/data/demo";
import { ChibiSvg } from "./Chibi";
import { Building, Prop, PROPS, Roads, SceneDefs } from "./CampusArt";

type Place = typeof campusPlaces[number];
type Point = { x: number; y: number };
type Decoration = { id: number; emoji: string; x: number; y: number };
type CatFriend = { id: string; name: string; x: number; y: number; outfit: string; fur: string; pattern: string; line: string };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const friends: CatFriend[] = [
  { id: "ak-moor", name: "Ak-Moor", x: 23, y: 59, outfit: "white kalpak", fur: "#f2eee5", pattern: "calico", line: "Салам! Кош келиңиз! I am Ak-Moor. Welcome to our little campus! 🐾" },
  { id: "bai-barys", name: "Bai-Barys", x: 77, y: 59, outfit: "blue chapan", fur: "#777d84", pattern: "silver-tabby", line: "Билим — түгөнбөгөн байлык! Knowledge is your superpower. ✨" },
  { id: "kymyz", name: "Kymyz", x: 50, y: 59, outfit: "red velvet vest", fur: "#d88943", pattern: "ginger-tabby", line: "Take a break, досум! A little rest is part of the adventure. 🌷" },
];

function KyrgyzCat({ outfit, fur, pattern }: { outfit: string; fur: string; pattern: string }) {
  const uid = useId().replace(/:/g, "");
  const furGradient = "catFur-" + uid, clothGradient = "catCloth-" + uid, eyeGradient = "catEye-" + uid;
  const blue = outfit === "blue chapan", red = outfit === "red velvet vest";
  const stripe = pattern === "ginger-tabby" ? "#a85b32" : pattern === "silver-tabby" ? "#59616b" : "#c6b7a5";
  const patch = pattern === "calico" || pattern === "tuxedo";
  return <svg viewBox="0 0 150 164" role="img" aria-label={"Campus cat wearing " + outfit} className="ky-cat-svg">
    <defs>
      <linearGradient id={furGradient} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".55" stopColor={fur}/><stop offset="1" stopColor="#b8a9a0"/></linearGradient>
      <linearGradient id={clothGradient} x1="0" y1="0" x2="0" y2="1"><stop stopColor={blue?"#75b6df":red?"#df7885":"#fff1d8"}/><stop offset="1" stopColor={blue?"#285f91":red?"#94394e":"#d4b88d"}/></linearGradient>
      <radialGradient id={eyeGradient}><stop stopColor="#a9e5b1"/><stop offset=".7" stopColor="#4b9477"/><stop offset="1" stopColor="#254b45"/></radialGradient>
    </defs>
    <ellipse cx="75" cy="153" rx="39" ry="7" fill="#4a3a56" opacity=".16"/>
    <path className="cat-tail" d="M100 119Q139 132 137 99Q137 81 120 84" fill="none" stroke={fur} strokeWidth="15" strokeLinecap="round"/>
    <path d="M100 119Q139 132 137 99Q137 81 120 84" fill="none" stroke={stripe} strokeWidth="3" strokeLinecap="round" strokeDasharray={pattern==="solid"?"0":"5 9"}/>
    <ellipse cx="75" cy="119" rx="36" ry="30" fill={`url(#${furGradient})`} stroke="#75616a" strokeWidth="2"/>
    {patch && <path d="M43 99Q51 87 65 97L62 123L43 127Z" fill="#38323a"/>}
    <path d="M51 135Q44 144 51 149Q59 153 64 143L64 133M86 133L86 144Q91 153 100 148Q105 142 97 134" fill={fur} stroke="#75616a" strokeWidth="2"/>
    <path d="M43 116Q36 106 42 98M106 116Q113 106 107 98" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".6"/>
    <path d="M44 53L34 13Q32 5 42 11L66 34Q75 29 84 34L108 11Q118 5 116 15L106 55Z" fill={`url(#${furGradient})`} stroke="#75616a" strokeWidth="2.8" strokeLinejoin="round"/>
    <path d="M43 22L52 42M107 22L98 42" stroke="#eaa0aa" strokeWidth="7" strokeLinecap="round"/>
    <ellipse cx="75" cy="67" rx="45" ry="43" fill={`url(#${furGradient})`} stroke="#75616a" strokeWidth="2.8"/>
    {patch && <path d="M36 47Q40 26 61 31L64 63Q50 76 38 65Z" fill="#37313b"/>}
    {pattern!=="solid" && <g fill="none" stroke={stripe} strokeWidth="4" strokeLinecap="round" opacity=".85"><path d="M52 30Q60 40 54 49M72 25Q78 38 73 47M93 30Q86 41 94 50"/>{pattern==="ginger-tabby"&&<path d="M34 73Q45 75 45 85M115 72Q104 76 105 85"/>}</g>}
    <path d="M47 58Q58 48 67 59M83 59Q92 48 103 58" fill="none" stroke="#4c3d4b" strokeWidth="3.5" strokeLinecap="round"/>
    <ellipse cx="58" cy="66" rx="8" ry="11" fill="#fff"/><ellipse cx="92" cy="66" rx="8" ry="11" fill="#fff"/>
    <ellipse cx="59" cy="68" rx="5.2" ry="8" fill={`url(#${eyeGradient})`}/><ellipse cx="91" cy="68" rx="5.2" ry="8" fill={`url(#${eyeGradient})`}/>
    <ellipse cx="60" cy="69" rx="2" ry="5.5" fill="#182b2a"/><ellipse cx="90" cy="69" rx="2" ry="5.5" fill="#182b2a"/>
    <circle cx="56" cy="62" r="2.7" fill="#fff"/><circle cx="88" cy="62" r="2.7" fill="#fff"/>
    <path d="M69 83Q75 89 81 83L75 78Z" fill="#e98ea4"/><path d="M75 87Q68 95 61 89M75 87Q82 95 89 89" fill="none" stroke="#75616a" strokeWidth="2" strokeLinecap="round"/>
    <path d="M51 84L24 80M50 91L22 94M99 84L126 80M100 91L128 94" stroke="#9b858c" strokeWidth="1.7" strokeLinecap="round"/>
    <ellipse cx="46" cy="84" rx="7" ry="4" fill="#f2a0b3" opacity=".6"/><ellipse cx="104" cy="84" rx="7" ry="4" fill="#f2a0b3" opacity=".6"/>
    <path d="M43 108Q48 99 62 101H88Q102 99 107 109L103 140Q75 151 47 140Z" fill={`url(#${clothGradient})`} stroke="#75616a" strokeWidth="2.5"/>
    <path d="M63 102L75 119L87 102" fill="#fff4e8" stroke="#75616a" strokeWidth="1.8"/>
    <path d="M75 119V143M50 119H100" stroke={blue?"#f4d47b":red?"#f4d47b":"#b78b52"} strokeWidth="2.5"/>
    <circle cx="75" cy="128" r="3" fill="#ffe7a1"/><circle cx="75" cy="137" r="3" fill="#ffe7a1"/>
    <path d="M42 112Q27 115 29 131Q32 140 45 135M108 112Q123 115 121 131Q118 140 105 135" fill={fur} stroke="#75616a" strokeWidth="2.5"/>
    <path d="M33 132Q38 138 45 132M105 132Q112 138 117 132" stroke="#fff" strokeWidth="2.4" strokeLinecap="round"/>
    {blue ? <g><path d="M42 38L75 7L108 38L99 47H51Z" fill="#fff" stroke="#526f91" strokeWidth="2.5"/><path d="M55 35L75 16L95 35" fill="none" stroke="#d8b15b" strokeWidth="3"/><path d="M52 44H98" stroke="#d8b15b" strokeWidth="3"/><circle cx="75" cy="35" r="4" fill="#d8b15b"/></g> :
      <g><path d="M42 38L75 7L108 38L99 47H51Z" fill={red?"#b84759":"#fff8e9"} stroke="#8b7780" strokeWidth="2.5"/><path d="M55 35L75 16L95 35" fill="none" stroke="#d8b15b" strokeWidth="3"/><path d="M52 44H98" stroke="#d8b15b" strokeWidth="3"/></g>}
    <path d="M44 112Q75 105 106 112" fill="none" stroke="#fff" strokeWidth="2" opacity=".5"/>
  </svg>;
}

// The avatar photo prop is intentionally unused: portraits are not rendered or uploaded anywhere.
function ChibiAvatar({ style }: { avatar: string; style: "girl" | "boy" }) {
  return <div className={"cb-wrap " + style}><ChibiSvg style={style} /></div>;
}


const PERSONAL_STORIES: Record<string, string> = {
  main: "Меня зовут Нуржамал. Моя история в AIU началась 21 июля 2023 года, когда я прошла регистрацию и сделала первый шаг в новую главу. Тогда впереди были незнакомый кампус, новые люди и специальность, в которой творчество встречается с технологиями. Я ещё не знала, сколько идей и воспоминаний появится здесь.",
  faculty: "Это мой академический дом: Faculty of Engineering and Informatics. Я учусь на программе Creative Industries Foundation. За семестры я набрала 156 кредитов, а мой текущий средний балл в учебном профиле составляет 82.42. Но важнее цифр то, как я учусь превращать идеи в реальные проекты.",
  library: "Здесь я собираю мысли в порядок. Книги, электронные ресурсы и тихие столы помогают мне готовиться к занятиям и искать основу для проектов. В моей истории есть A+ по History of Kyrgyzstan. Иногда хорошая идея начинается не с экрана, а с прочитанной страницы.",
  gamelab: "В 2025 году я стала участницей GameLab Club. Здесь мне особенно нравится соединение дизайна, технологий и игры: придумать механику, собрать прототип, проверить его и улучшить. Это место напоминает мне, что учиться можно через создание собственных вещей.",
  student: "В университете важны не только пары. На AIU Open Day в апреле 2025 года я почувствовала атмосферу кампуса и студенческого сообщества. Такие моменты помогают знакомиться, находить единомышленников и понимать, что университетская жизнь складывается из маленьких встреч.",
  garden: "Я иногда останавливаюсь здесь, чтобы выдохнуть. Между занятиями, проектами и планами мне важно оставить место для отдыха. Небольшая пауза помогает вернуться к делам с ясной головой.",
  international: "В 2025–2026 годах в моей истории появилась международная академическая мобильность в Hof University, Германия. Другая страна и новая учебная среда дали мне возможность посмотреть на привычные вещи под другим углом и стать увереннее в незнакомой обстановке.",
  cafeteria: "Это моя точка перезагрузки. Здесь можно пообедать, выпить чай, встретить знакомых и немного отдохнуть. Потом я снова возвращаюсь к занятиям и новым задачам.",
  arts: "В этой творческой мастерской я представляю процесс от первого наброска до прототипа. Мне нравится пробовать разные решения, ошибаться без страха и постепенно превращать черновую идею в понятный результат.",
  auditorium: "Здесь идеи выходят за пределы ноутбука и тетради. Я представляю презентации, университетские события и моменты, когда можно показать свою работу другим и услышать обратную связь.",
  "student-services": "В этой комнате собраны важные для студента вопросы: документы, расписание и поддержка. Это иллюстративная часть моей игровой истории, а не действующий онлайн-сервис университета.",
  sports: "Я напоминаю себе, что учёба не должна занимать каждую минуту. Движение, тренировки и короткие перерывы помогают сохранять баланс между учёбой и жизнью.",
  residence: "Это уютная глава о повседневной студенческой жизни: привычные маршруты, разговоры и маленькие воспоминания. Комната создана как художественная часть игры, а не как точная схема официального общежития."
};

const SHORT: Record<string, string> = { faculty: "Engineering & Informatics", cafeteria: "Cafeteria", "student-services": "Student Services", international: "International Office" };

export default function JourneyWorld({ avatar, onExit }: { avatar: string; onExit: () => void }) {
  const [position, setPosition] = useState<Point>({ x: 50, y: 94 });
  const [activePlace, setActivePlace] = useState<Place | null>(null);
  const [storyPlace, setStoryPlace] = useState<Place | null>(null);
  const homePosition = { x: 50, y: 94 };
  const [toast, setToast] = useState("Welcome to your little AIU world! Walk around and say hi to the cats ✨");
  const [soundOn, setSoundOn] = useState(true);
  const [musicOn, setMusicOn] = useState(false);
  const [visualFilter, setVisualFilter] = useState<"soft" | "sakura" | "golden">("soft");
  const [walking, setWalking] = useState(false);
  const [avatarStyle, setAvatarStyle] = useState<"girl" | "boy">("girl");
  const [sparkle, setSparkle] = useState(0);
  const [activeCat, setActiveCat] = useState<CatFriend | null>(null);
  const [selectedDecor, setSelectedDecor] = useState<string | null>(null);
  const [decorations, setDecorations] = useState<Decoration[]>([]);
  const [showDecor, setShowDecor] = useState(false);
  const [catTreats, setCatTreats] = useState<string[]>([]);
  const [joy, setJoy] = useState(false);
  const [cam, setCam] = useState({ k: 1, x: 0, y: 0 });
  const sceneRef = useRef<HTMLElement | null>(null);
  const camRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ x: number; y: number; cx: number; cy: number } | null>(null);
  const draggedRef = useRef(false);
  const audioRef = useRef<AudioContext | null>(null);
  const moveTimer = useRef<number | null>(null);
  const heldKeys = useRef<Set<string>>(new Set());
  const positionRef = useRef<Point>({ x: 50, y: 94 });
  const frameRef = useRef<number | null>(null);
  const arrivalTimer = useRef<number | null>(null);
  const musicTimer = useRef<number | null>(null);
  const student = students[0];

  useEffect(() => {
    const savedStyle = window.localStorage.getItem("aiu-journey-avatar-style");
    if (savedStyle === "girl" || savedStyle === "boy") setAvatarStyle(savedStyle);
  }, []);

  useEffect(() => () => {
    if (moveTimer.current) window.clearTimeout(moveTimer.current);
    if (arrivalTimer.current) window.clearTimeout(arrivalTimer.current);
    if (musicTimer.current) window.clearInterval(musicTimer.current);
    if (audioRef.current && audioRef.current.state !== "closed") void audioRef.current.close();
  }, []);

  useEffect(() => {
    if (!musicOn) { if (musicTimer.current) window.clearInterval(musicTimer.current); musicTimer.current = null; return; }
    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = audioRef.current ?? new AudioContextClass();
    audioRef.current = ctx;
    if (ctx.state === "suspended") void ctx.resume();
    // Original quiet komuz-inspired pentatonic arpeggio: short plucked notes
    // instead of repetitive block chords, with a soft low octave on phrase accents.
    const melody = [293.66, 349.23, 392, 440, 523.25, 440, 392, 349.23, 293.66, 392, 440, 523.25, 587.33, 523.25, 440, 392];
    let index = 0;
    const playNote = () => {
      const now = ctx.currentTime;
      const frequency = melody[index++ % melody.length];
      const pluck = (hz: number, start: number, level: number, decay: number) => {
        const osc = ctx.createOscillator(), gain = ctx.createGain(), filter = ctx.createBiquadFilter();
        osc.type = "triangle"; osc.frequency.setValueAtTime(hz, start);
        filter.type = "lowpass"; filter.frequency.setValueAtTime(2400, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(level, start + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + decay);
        osc.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
        osc.start(start); osc.stop(start + decay + 0.02);
      };
      pluck(frequency, now, 0.020, 0.72);
      // A quiet octave and fifth add the rounded, plucked-string colour of a
      // komuz-inspired original motif without using a sampled recording.
      pluck(frequency * 2, now + 0.012, 0.0028, 0.34);
      if (index % 4 === 0) pluck(frequency * 0.5, now + 0.04, 0.008, 1.05);
      if (index % 8 === 1) pluck(frequency * 1.5, now + 0.055, 0.0045, 0.58);
    };
    playNote(); musicTimer.current = window.setInterval(playNote, 520);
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
      if (kind === "cat") {
        const meow = ctx.createOscillator(), overtone = ctx.createOscillator();
        const gain = ctx.createGain(), tone = ctx.createGain();
        meow.type = "triangle"; overtone.type = "sine";
        meow.frequency.setValueAtTime(760, now);
        meow.frequency.exponentialRampToValueAtTime(430, now + 0.18);
        meow.frequency.exponentialRampToValueAtTime(590, now + 0.34);
        overtone.frequency.setValueAtTime(1520, now);
        overtone.frequency.exponentialRampToValueAtTime(860, now + 0.18);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.055, now + 0.035);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
        tone.gain.setValueAtTime(0.0001, now);
        tone.gain.exponentialRampToValueAtTime(0.012, now + 0.04);
        tone.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
        meow.connect(gain); gain.connect(ctx.destination);
        overtone.connect(tone); tone.connect(ctx.destination);
        meow.start(now); overtone.start(now); meow.stop(now + 0.42); overtone.stop(now + 0.34);
        return;
      }
      const patterns: Record<"step" | "discover" | "place", number[]> = {
        step: [392], discover: [659.25, 783.99, 987.77, 1174.66], place: [523.25, 659.25, 783.99],
      };
      patterns[kind].forEach((frequency, index) => {
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();
        const duration = kind === "step" ? 0.09 : 0.28;
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(frequency, now + index * (kind === "step" ? 0 : 0.075));
        gain.gain.setValueAtTime(0.0001, now + index * 0.075);
        gain.gain.exponentialRampToValueAtTime(kind === "step" ? 0.012 : 0.045, now + index * 0.075 + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.075 + duration);
        oscillator.connect(gain); gain.connect(ctx.destination);
        oscillator.start(now + index * 0.075); oscillator.stop(now + index * 0.075 + duration);
      });
    } catch { setToast("Sound is unavailable in this browser. The adventure still works ♡"); }
  }, [soundOn]);

  const isBlocked = (point: Point) => campusPlaces.some((place) => {
    const radius = place.id === "main" ? 14 : 7.2;
    const dx = (point.x - place.x) * 1.08;
    const dy = (point.y - (place.y + (place.id === "main" ? 0 : 2))) * 0.82;
    return Math.hypot(dx, dy) < radius;
  });

  const move = useCallback((dx: number, dy: number) => {
    const current = positionRef.current;
    const next = { ...current };
    const xCandidate = { x: clamp(current.x + dx * 1.2, 4, 96), y: current.y };
    if (!isBlocked(xCandidate)) next.x = xCandidate.x;
    const yCandidate = { x: next.x, y: clamp(current.y + dy * 1.2, 15, 95) };
    if (!isBlocked(yCandidate)) next.y = yCandidate.y;
    if (next.x === current.x && next.y === current.y) return;

    positionRef.current = next;
    setPosition(next);
    setWalking(true);
    playSound("step");
    if (moveTimer.current) window.clearTimeout(moveTimer.current);
    moveTimer.current = window.setTimeout(() => setWalking(false), 220);

    const place = campusPlaces.find((item) => Math.hypot((item.x - next.x) * 1.08, (item.y - next.y) * 0.82) < 8);
    if (place && activePlace?.id !== place.id) {
      setActivePlace(place);
      setToast("You discovered " + place.name + "! " + place.note);
      setSparkle(value => value + 1);
      playSound("discover");
    }
    const cat = friends.find((item) => Math.hypot((item.x - next.x) * 1.08, (item.y - next.y) * 0.82) < 8);
    if (cat && activeCat?.id !== cat.id) meetCat(cat);
  }, [activePlace, activeCat, playSound]);

  const catDialogueIndex = useRef<Record<string, number>>({});
  function meetCat(cat: CatFriend) {
    const dialogue: Record<string, string[]> = {
      "ak-moor": [cat.line, "Салам, досум! You look ready for a new chapter. ♡", "A little kindness makes every campus brighter. 🐾"],
      "bai-barys": [cat.line, "Purr-fect focus! Your next big idea is waiting. ✨", "Билим күч! Keep learning and keep creating. 📚"],
      "kymyz": [cat.line, "Meow-meow! Have you had a little snack today? 🍓", "Take a sunny pause. Even heroes need a break. 🌷"]
    };
    const lines = dialogue[cat.id] ?? [cat.line];
    const index = catDialogueIndex.current[cat.id] ?? 0;
    const greeting = { ...cat, line: lines[index % lines.length] };
    catDialogueIndex.current[cat.id] = index + 1;
    setActiveCat(greeting); setToast(greeting.line); setSparkle(value => value + 10); playSound("cat");
  }

  useEffect(() => {
    const valid = new Set(["arrowup","arrowdown","arrowleft","arrowright","w","a","s","d"]);
    const stop = () => {
      heldKeys.current.clear();
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = null; setWalking(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (!valid.has(key) || storyPlace) return;
      event.preventDefault();
      if (arrivalTimer.current) window.clearTimeout(arrivalTimer.current);
      heldKeys.current.add(key);
      if (frameRef.current !== null) return;
      let previous = 0;
      let lastUiPaint = 0;
      setWalking(true);
      const tick = (time: number) => {
        const dt = previous ? Math.min((time - previous) / 16.67, 2) : 1; previous = time;
        const keys = heldKeys.current;
        let dx = Number(keys.has("d") || keys.has("arrowright")) - Number(keys.has("a") || keys.has("arrowleft"));
        let dy = Number(keys.has("s") || keys.has("arrowdown")) - Number(keys.has("w") || keys.has("arrowup"));
        if (dx || dy) {
          const length = Math.hypot(dx, dy); dx /= length; dy /= length;
          const current = positionRef.current;
          const step = 0.78 * dt;
          const next = { ...current };
          const xCandidate = { x: clamp(current.x + dx * step, 4, 96), y: current.y };
          if (!isBlocked(xCandidate)) next.x = xCandidate.x;
          const yCandidate = { x: next.x, y: clamp(current.y + dy * step, 15, 95) };
          if (!isBlocked(yCandidate)) next.y = yCandidate.y;
          if (next.x !== current.x || next.y !== current.y) {
            positionRef.current = next;
            if (time - lastUiPaint >= 24) { setPosition(next); lastUiPaint = time; }
          }
        }
        if (keys.size) frameRef.current = requestAnimationFrame(tick);
        else { frameRef.current = null; setWalking(false); setPosition(positionRef.current); }
      };
      frameRef.current = requestAnimationFrame(tick);
    };
    const onKeyUp = (event: KeyboardEvent) => { heldKeys.current.delete(event.key.toLowerCase()); };
    window.addEventListener("keydown",onKeyDown); window.addEventListener("keyup",onKeyUp); window.addEventListener("blur",stop);
    return () => { window.removeEventListener("keydown",onKeyDown); window.removeEventListener("keyup",onKeyUp); window.removeEventListener("blur",stop); stop(); };
  }, [storyPlace]);

  function walkToPlace(place: Place) {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    heldKeys.current.clear();
    if (arrivalTimer.current) window.clearTimeout(arrivalTimer.current);

    const grid = 2;
    const keyOf = (p: Point) => `${Math.round(p.x / grid)},${Math.round(p.y / grid)}`;
    const fromKey = (key: string): Point => {
      const [x, y] = key.split(",").map(Number);
      return { x: x * grid, y: y * grid };
    };
    const start = {
      x: clamp(Math.round(positionRef.current.x / grid) * grid, 4, 96),
      y: clamp(Math.round(positionRef.current.y / grid) * grid, 16, 94)
    };
    const radius = place.id === "main" ? 16.5 : 9.5;
    const goals = new Set<string>();
    for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 8) {
      const point = {
        x: clamp(Math.round((place.x + Math.cos(angle) * radius) / grid) * grid, 4, 96),
        y: clamp(Math.round((place.y + Math.sin(angle) * radius * 0.82) / grid) * grid, 16, 94)
      };
      if (!isBlocked(point)) goals.add(keyOf(point));
    }
    if (!goals.size) {
      setToast("This building is crowded. Try another approach ♡");
      return;
    }

    const directions: Point[] = [
      {x:0,y:-grid},{x:0,y:grid},{x:-grid,y:0},{x:grid,y:0},
      {x:-grid,y:-grid},{x:grid,y:-grid},{x:-grid,y:grid},{x:grid,y:grid}
    ];
    const startKey = keyOf(start);
    const queue: Point[] = [start];
    const cameFrom = new Map<string, string | null>([[startKey, null]]);
    let head = 0;
    let goalKey: string | null = goals.has(startKey) ? startKey : null;

    while (head < queue.length && !goalKey && head < 2600) {
      const current = queue[head++];
      const currentKey = keyOf(current);
      for (const direction of directions) {
        const next = { x: current.x + direction.x, y: current.y + direction.y };
        if (next.x < 4 || next.x > 96 || next.y < 16 || next.y > 94 || isBlocked(next)) continue;
        const diagonal = direction.x !== 0 && direction.y !== 0;
        if (diagonal &&
          (isBlocked({x: current.x + direction.x, y: current.y}) ||
           isBlocked({x: current.x, y: current.y + direction.y}))) continue;
        const nextKey = keyOf(next);
        if (cameFrom.has(nextKey)) continue;
        cameFrom.set(nextKey, currentKey);
        queue.push(next);
        if (goals.has(nextKey)) { goalKey = nextKey; break; }
      }
    }

    if (!goalKey) {
      setToast("No clear path found. Move a little closer and try again ♡");
      return;
    }

    const route: Point[] = [];
    let cursor: string | null = goalKey;
    while (cursor !== null) {
      route.push(fromKey(cursor));
      cursor = cameFrom.get(cursor) ?? null;
    }
    route.reverse();
    route.shift();

    setStoryPlace(null);
    setActivePlace(null);
    setActiveCat(null);
    setWalking(true);
    let index = 0;
    const advance = () => {
      const point = route[index];
      if (!point) {
        setWalking(false);
        setActivePlace(place);
        setStoryPlace(place);
        setJoy(true);
        window.setTimeout(() => setJoy(false), 1300);
        setToast("You arrived at " + place.name + ". Your story is waiting here ✨");
        setSparkle(value => value + 1);
        playSound("discover");
        return;
      }
      positionRef.current = point;
      setPosition(point);
      index += 1;
      arrivalTimer.current = window.setTimeout(advance, 28);
    };
    advance();
  }

  function returnToPath() {
    if (arrivalTimer.current) window.clearTimeout(arrivalTimer.current);
    setStoryPlace(null); positionRef.current = homePosition; setPosition(homePosition); setWalking(true);
    window.setTimeout(() => setWalking(false), 760);
    setToast("Back at the central path. Choose your next chapter ♡");
    setActivePlace(null);
  }

  function fitCam(k: number, x: number, y: number) {
    const r = sceneRef.current?.getBoundingClientRect(); const w = r?.width ?? 0, h = r?.height ?? 0;
    return { k, x: clamp(x, w - w * k, 0), y: clamp(y, h - h * k, 0) };
  }
  function zoomBy(f: number, px?: number, py?: number) {
    const r = sceneRef.current?.getBoundingClientRect(); if (!r) return;
    setCam(c => { const cx = px ?? r.width / 2, cy = py ?? r.height / 2, k = clamp(c.k * f, 1, 2.6), s = k / c.k; return fitCam(k, cx - (cx - c.x) * s, cy - (cy - c.y) * s); });
  }
  function onPointerDown(e: React.PointerEvent) { dragRef.current = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y }; draggedRef.current = false; }
  function onPointerMove(e: React.PointerEvent) {
    const d = dragRef.current; if (!d || cam.k <= 1) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (Math.abs(dx) + Math.abs(dy) > 6) { draggedRef.current = true; setCam(fitCam(cam.k, d.cx + dx, d.cy + dy)); }
  }
  function handleMapClick(event: React.MouseEvent<HTMLElement>) {
    if (draggedRef.current) { draggedRef.current = false; return; }
    const bounds = event.currentTarget.getBoundingClientRect();
    const mapX = (event.clientX - bounds.left - cam.x) / cam.k;
    const mapY = (event.clientY - bounds.top - cam.y) / cam.k;
    if (selectedDecor) {
      const item = { id: Date.now(), emoji: selectedDecor, x: clamp((mapX / bounds.width) * 100, 4, 96), y: clamp((mapY / bounds.height) * 100, 12, 93) };
      setDecorations(current => [...current, item]); setSelectedDecor(null);
      setToast("A new little decoration! You made this corner yours ♡"); playSound("place");
      return;
    }
    const point = { x: clamp((mapX / bounds.width) * 100, 5, 95), y: clamp((mapY / bounds.height) * 100, 18, 93) };
    if (isBlocked(point)) {
      const nearbyPlace = campusPlaces.find(item => Math.hypot((item.x - point.x) * 1.08, (item.y - point.y) * 0.82) < (item.id === "main" ? 16 : 10));
      if (nearbyPlace) {
        setActivePlace(nearbyPlace); setToast(nearbyPlace.note); setSparkle(value => value + 1); playSound("discover");
      } else setToast("That spot is occupied. Choose an open path ♡");
      return;
    }
    positionRef.current = point; setPosition(point); setWalking(true);
    window.setTimeout(() => setWalking(false), 240);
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
        <div className="world-actions"><div className="avatar-style-switch" role="group" aria-label="Choose chibi avatar"><button className={avatarStyle === "girl" ? "selected" : ""} onClick={() => changeAvatarStyle("girl")} aria-pressed={avatarStyle === "girl"}>♀</button><button className={avatarStyle === "boy" ? "selected" : ""} onClick={() => changeAvatarStyle("boy")} aria-pressed={avatarStyle === "boy"}>♂</button></div><button className={"world-filter-toggle filter-"+visualFilter} onClick={() => setVisualFilter(value => value === "soft" ? "sakura" : value === "sakura" ? "golden" : "soft")} aria-label={"Change visual filter. Current: "+visualFilter}><Sparkles size={16}/><span>{visualFilter === "soft" ? "SOFT" : visualFilter === "sakura" ? "SAKURA" : "GOLDEN"}</span></button><span className="world-xp">✨ {780 + sparkle * 25} XP</span><button className="world-sound" onClick={() => { setSoundOn(value => !value); setToast(soundOn ? "Sound effects off ♡" : "Meows and game sounds on! ♫"); }} aria-label={soundOn ? "Mute sound effects" : "Enable sound effects"}>{soundOn ? <Volume2 size={18}/> : <VolumeX size={18}/>}</button><button className="world-sound music-toggle" onClick={() => { setMusicOn(value => !value); setToast(musicOn ? "Campus melody paused" : "Campus melody playing ♫"); }} aria-label={musicOn ? "Pause music" : "Play music"}>{musicOn ? "♫" : "♪"}</button></div>
      </header>
      <section ref={sceneRef} className={selectedDecor ? "world-scene placing-decor" : "world-scene"} onClick={handleMapClick} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={() => { dragRef.current = null; }} onPointerCancel={() => { dragRef.current = null; }} onWheel={e => { const r = e.currentTarget.getBoundingClientRect(); zoomBy(e.deltaY < 0 ? 1.15 : 0.87, e.clientX - r.left, e.clientY - r.top); }} aria-label="Interactive campus map. Click a place to walk there.">
        <div className={"world-camera visual-filter-"+visualFilter} ref={camRef} style={{ transform: "translate(" + cam.x + "px," + cam.y + "px) scale(" + cam.k + ")" }}><SceneDefs/>
        <div className="anime-campus-backdrop" aria-hidden="true">
          <div className="anime-campus-title"><span className="campus-seal"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" fill="#173d72" stroke="#d8b35d" strokeWidth="2"/><circle cx="32" cy="32" r="22" fill="#fff8e8"/><circle cx="43" cy="18" r="6" fill="#e4a63c"/><path d="M12 43L27 22l9 13 7-9 10 17Z" fill="#315d91"/><path d="M12 44H52" stroke="#bd4b4c" strokeWidth="3"/></svg></span> ALA-TOO INTERNATIONAL UNIVERSITY <small>TUNGUCH · ANKARA ST 1/8 · BISHKEK</small></div><div className="campus-info-ribbon">5 ACADEMIC BUILDINGS · LIBRARY · COMPUTER LABS · SPORTS COURTS</div><div className="campus-entry-marker">MAIN CAMPUS WALKWAY <span>↓</span></div>
          <div className="anime-campus-sun">☀</div>
          <div className="anime-campus-path"/>
          </div>
        {decorations.map(item => <button key={item.id} className="world-decoration" style={{left:item.x+"%",top:item.y+"%"}} onClick={event => {event.stopPropagation();setDecorations(current=>current.filter(d=>d.id!==item.id));setToast("Decoration picked up!");}} title="Pick up decoration">{item.emoji}</button>)}
        <Roads/>
        {PROPS.map((p, i) => <span key={i} className={"campus-prop prop-" + p.k} style={{ left: p.x + "%", top: p.y + "%", width: p.w + "%", zIndex: 2 + Math.round(p.y / 10) }}><Prop kind={p.k}/></span>)}
        {campusPlaces.map(place => <button key={place.id} type="button" className={"campus-building " + (place.id === "main" ? "campus-main-building " : "") + (place.id.startsWith("club-") || place.id === "student-council" || place.id === "extracurricular" || place.id === "media-club" || place.id === "robotics-lab" || place.id === "volunteer-club" ? "campus-building-club " : "") + (place.y <= 10 ? "club-north " : "") + (place.y >= 90 ? "club-south " : "") + (activePlace?.id === place.id ? "selected" : "")} style={{ left: place.x + "%", top: place.y + "%", zIndex: 3 + Math.round(place.y / 10) }} onClick={event => { event.stopPropagation(); walkToPlace(place); }} aria-label={"Enter " + place.name}><Building kind={place.id}/><span className="bld-label">{place.id === "main" ? "Ala-Too International University" : SHORT[place.id] ?? place.name}</span></button>)}
        {friends.map(cat => <button key={cat.id} className="world-cat-friend" style={{left:cat.x+"%",top:cat.y+"%"}} onClick={event=>{event.stopPropagation();meetCat(cat);}}><KyrgyzCat outfit={cat.outfit} fur={cat.fur} pattern={cat.pattern}/><b>{cat.name}</b><small>MEOW · САЛАМ!</small></button>)}
        <div className={"world-player" + (walking ? " walking" : "") + (joy ? " joy" : "")} style={{ left: position.x + "%", top: position.y + "%" }} onClick={event => event.stopPropagation()}><span className="player-shadow"/><div className="player-sprite"><ChibiAvatar avatar={avatar} style={avatarStyle} /></div><b>{student.name.split(" ")[0]}</b><small>YOU ARE HERE</small></div>
        <div className="world-floating world-float-one">✧</div><div className="world-floating world-float-two">♡</div><div className="world-floating world-float-three">✦</div>
        </div>
        <div className="world-zoom" onClick={e => e.stopPropagation()} onPointerDown={e => e.stopPropagation()}><button onClick={() => zoomBy(1.3)} aria-label="Zoom in">＋</button><button onClick={() => zoomBy(0.77)} aria-label="Zoom out">－</button><button onClick={() => setCam({ k: 1, x: 0, y: 0 })} aria-label="Reset camera">⟲</button></div>
        <div className="world-map-label">ALA-TOO INTERNATIONAL UNIVERSITY · STORY MODE · DEMO MAP</div>
      </section>
      <footer className="world-bottom">

        <div className="world-toast"><span>🐾</span><p>{toast}</p></div>
        <div className="world-controls"><span>MOVE</span><button onClick={() => move(0,-4)} aria-label="Move up"><ArrowUp/></button><div><button onClick={() => move(-4,0)} aria-label="Move left"><ArrowLeft/></button><button onClick={() => move(0,4)} aria-label="Move down"><ArrowDown/></button><button onClick={() => move(4,0)} aria-label="Move right"><ArrowRight/></button></div><small>WASD / ARROWS</small></div>
        <div className="world-discoveries"><span>YOUR DISCOVERIES</span><b>🌟 {sparkle} / {campusPlaces.length + friends.length}</b><small>{activeCat ? "Cat friend: "+activeCat.name : activePlace ? activePlace.name : "Find a place or a cat!"}</small></div>
      </footer>
      <div className="world-toybox"><button className={showDecor ? "toybox-toggle active" : "toybox-toggle"} onClick={()=>setShowDecor(value=>!value)}><Flower2 size={16}/> Decorate campus <span>＋</span></button>{showDecor && <div className="toybox-items"><b>Choose a decoration, then tap the map</b>{["🌸","🌷","🍓","🧋","🎀","⭐","🪴","🧸","💌","🐾"].map(item=><button key={item} className={selectedDecor===item?"chosen":""} onClick={()=>setSelectedDecor(value=>value===item?null:item)}>{item}</button>)}<button className="toybox-done" onClick={()=>setSelectedDecor(null)}>Done</button></div>}</div>
      {storyPlace && <section key={storyPlace.id} className="world-story-overlay room-opening" role="dialog" aria-modal="true" aria-labelledby="world-story-title" onClick={event => event.stopPropagation()}><div className="world-story-card"><div className={"world-story-art room-scene room-"+storyPlace.id}>
        <div className="room-ceiling-light">✧</div><div className="room-window"><span>☀</span><i>☁</i><b>AIU CAMPUS</b></div>
        <div className="room-wall-clock">◷</div><div className="room-poster"><b>{({main:"WELCOME TO AIU",faculty:"ENGINEERING • CODE • CREATE",library:"READ • LEARN • DISCOVER",gamelab:"GAME DESIGN LAB",student:"STUDENT COMMUNITY",garden:"TAKE A BREATH",international:"GLOBAL OPPORTUNITIES",cafeteria:"CAFÉ • FRIENDS • BREAK",arts:"SKETCH • DESIGN • MAKE",auditorium:"IDEAS ON STAGE","student-services":"HERE TO HELP",sports:"MOVE • PLAY • RESET",residence:"YOUR CAMPUS HOME","club-academic":"ACADEMIC SOCIETIES • RESEARCH","club-culture":"CULTURE • LANGUAGES • ARTS","club-sports":"SPORTS • TEAMWORK • ENERGY","student-council":"STUDENT VOICE • LEADERSHIP","extracurricular":"EVENTS • WORKSHOPS • COMMUNITY","media-club":"MEDIA • PHOTO • DESIGN","robotics-lab":"ROBOTICS • MAKER SPACE","volunteer-club":"VOLUNTEER • COMMUNITY"} as Record<string,string>)[storyPlace.id] || storyPlace.name.toUpperCase()}</b><span>✦　✧　✦</span></div>
        <div className="room-bookshelf"><i>📚</i><i>📗</i><i>📘</i><i>📙</i><i>📕</i></div>
        <div className="room-desk"><div className="room-monitor"><span>AIU</span><i>01<br/>CODE<br/>LAB</i></div><div className="room-keyboard">▤ ▤ ▤ ▤ ▤</div><div className="room-mug">☕</div></div>
        <div className="room-chair">♧</div><div className="room-plant">🪴</div><div className="room-rug"/>
        <div className={"room-theme-props room-theme-" + storyPlace.id}>
          <span>{({main:"🏛️　📜　🌸",faculty:"💻　🧪　📐",library:"📚　📖　🕯️",gamelab:"🎮　🖥️　🎧",student:"🧋　🪴　💌",garden:"🌷　🦋　🌿",international:"🌍　✈️　📮",cafeteria:"🍲　🥟　🍵", "canteen-winter":"🥟　🍵　🍞","canteen-summer":"🍓　🧋　🍰",arts:"🎨　🖌️　🧵",auditorium:"🎤　🎭　🎟️","student-services":"📋　🖊️　💬",sports:"🏀　🏸　🏆",residence:"🛏️　🧸　🪟","club-academic":"🔬　📚　🧠","club-culture":"🎭　🎨　🌏","club-sports":"🏅　⚽　🏀","student-council":"🤝　📣　💬","extracurricular":"🎪　🎤　✨","media-club":"📸　🎬　🖌️","robotics-lab":"🤖　⚙️　💡","volunteer-club":"🌱　💚　🫶"} as Record<string,string>)[storyPlace.id] || "✧　♡　✧"}</span>
        </div>
        <div className="room-door"><span>ROOM {String(campusPlaces.findIndex(place => place.id === storyPlace.id)+1).padStart(2,"0")}</span></div>
        <div key={storyPlace.id} className="room-character room-player-avatar"><ChibiAvatar avatar={avatar} style={avatarStyle}/><b>{student.name.split(" ")[0]}</b></div>
        <div className="room-entry-label"><b>{storyPlace.emoji} {storyPlace.name}</b><small>YOU ENTERED THE ROOM</small></div>
      </div><div className="world-story-copy"><small>NURJAMAL'S AIU JOURNEY · {({main:"2023 · THE BEGINNING",faculty:"2024 · IT & CREATIVE STUDIES",library:"2023–2026 · STUDY YEARS",gamelab:"2025 · GAMELAB CLUB",student:"2025 · CAMPUS LIFE",garden:"2026 · LITTLE BREAKS",international:"2025–2026 · HOF, GERMANY",cafeteria:"2023–2026 · EVERYDAY MOMENTS",arts:"2024 · DESIGN & IDEAS",auditorium:"2025 · CAMPUS EVENTS","student-services":"2023–2026 · STUDENT SUPPORT",sports:"2024–2026 · BALANCE",residence:"2023 · NEW CHAPTER","club-academic":"2024–2026 · ACADEMIC CLUBS","club-culture":"2024–2026 · CULTURAL LIFE","club-sports":"2024–2026 · SPORTS LIFE","student-council":"2023–2026 · STUDENT VOICE","extracurricular":"2023–2026 · CAMPUS EVENTS","media-club":"2024–2026 · CREATIVE MEDIA","robotics-lab":"2024–2026 · ENGINEERING","volunteer-club":"2024–2026 · COMMUNITY"} as Record<string,string>)[storyPlace.id] || "YOUR AIU STORY"} · ROOM {String(campusPlaces.findIndex(place => place.id === storyPlace.id) + 1).padStart(2,"0")}</small><h2 id="world-story-title">{storyPlace.name}</h2><p>{PERSONAL_STORIES[storyPlace.id] ?? storyPlace.story ?? storyPlace.note}</p><div className="world-story-actions"><button onClick={returnToPath}>↩ Back outside to campus</button><div className="room-hop"><button onClick={() => { const i=campusPlaces.findIndex(p=>p.id===storyPlace.id); setStoryPlace(campusPlaces[(i-1+campusPlaces.length)%campusPlaces.length]); }} aria-label="Previous room">←</button><button onClick={() => { const i=campusPlaces.findIndex(p=>p.id===storyPlace.id); setStoryPlace(campusPlaces[(i+1)%campusPlaces.length]); }} aria-label="Next room">Next room →</button></div></div></div><button className="world-story-close" onClick={returnToPath} aria-label="Return to campus path">×</button></div></section>}
      {activePlace && !storyPlace && <aside className="world-place-pop"><button onClick={() => setActivePlace(null)} aria-label="Close place details">×</button><span>{activePlace.emoji}</span><div><b>{activePlace.name}</b><p>{activePlace.note}</p></div><small>LOCATION DISCOVERED ✨</small></aside>}
      {activeCat && <aside className="world-cat-pop"><button onClick={()=>setActiveCat(null)} aria-label="Close cat greeting">×</button><div className="cat-pop-art"><KyrgyzCat outfit={activeCat.outfit} fur={activeCat.fur} pattern={activeCat.pattern}/></div><div><b>{activeCat.name} says meow!</b><p>{activeCat.line}</p><button className="cat-treat" onClick={()=>{setCatTreats(current=>current.includes(activeCat.id)?current:[...current,activeCat.id]);setToast(activeCat.name+" loved the little treat! Рахмат!");setSparkle(value=>value+15);playSound("cat");}}>🍓 Give a treat {catTreats.includes(activeCat.id)?"♥":"+"}</button></div><small>{activeCat.outfit.toUpperCase()} · KYRGYZ CAT FRIEND</small></aside>}
    </main>
  );
}
