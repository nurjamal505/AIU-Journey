"use client";

import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react";
import { Award, BookOpen, Camera, ChevronRight, Compass, GraduationCap, Heart, Home, Map, MapPin, Menu, Music2, Settings, Sparkles, Star, Trophy, X } from "lucide-react";
import { campusPlaces, memories, students } from "@/data/demo";
import JourneyWorld from "@/components/JourneyWorld";
import ShowcaseKiosk from "@/components/ShowcaseKiosk";

type Section = "journey" | "film" | "campus" | "achievements" | "grades" | "memories" | "profile" | "settings";

const nav: { id: Section; label: string; icon: typeof Home }[] = [
  { id: "journey", label: "My Journey", icon: Home },
  { id: "film", label: "Journey Film", icon: Camera },
  { id: "campus", label: "Campus Map", icon: Map },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "grades", label: "My Grades", icon: BookOpen },
  { id: "memories", label: "Memories", icon: Heart },
  { id: "profile", label: "My Profile", icon: GraduationCap },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Dashboard() {
  const student = students[0];
  const [enteredId, setEnteredId] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [showKiosk, setShowKiosk] = useState(false);
  const [section, setSection] = useState<Section>("journey");
  const [selectedPlace, setSelectedPlace] = useState(campusPlaces[0]);
  const [selectedMilestone, setSelectedMilestone] = useState(student.milestones[0]);
  const [avatar, setAvatar] = useState("");
  const [stickers, setStickers] = useState<string[]>(["🌸", "🐱", "✨"]);
  const [message, setMessage] = useState("");
  const [mobileNav, setMobileNav] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("aiu-journey-avatar");
    if (saved) setAvatar(saved);
  }, []);

  const title = useMemo(() => nav.find((item) => item.id === section)?.label ?? "My Journey", [section]);

  function enterJourney(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (enteredId.trim() === student.id) {
      setUnlocked(true);
      setMessage("");
    } else {
      setMessage("We couldn't find this demo ID. Try 230142008 ✨");
    }
  }

  function uploadAvatar(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setMessage("Please choose an image file.");
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setMessage("Please choose an image under 3 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const value = String(reader.result);
      setAvatar(value);
      window.localStorage.setItem("aiu-journey-avatar", value);
    };
    reader.readAsDataURL(file);
  }

  function toggleSticker(sticker: string) {
    setStickers((current) => current.includes(sticker) ? current.filter((item) => item !== sticker) : [...current, sticker]);
  }

  if (showKiosk) return <ShowcaseKiosk onExit={() => setShowKiosk(false)} />;

  if (!unlocked) {
    return (
      <main className="welcome-screen">
        <div className="welcome-sky"><span>✦</span><span>♡</span><span>✧</span><span>🌸</span></div>        <div className="welcome-card">
          <div className="welcome-logo">AIU <span>JOURNEY</span></div>
          <div className="welcome-mascot">🐱</div>
          <p className="eyebrow">A LITTLE CAMPUS, A BIG STORY</p>
          <h1>Your university story<br /><em>starts here.</em></h1>
          <p className="welcome-copy">A place for your milestones, memories, new friends and little wins. Ready to explore?</p>
          <form className="id-form" onSubmit={enterJourney}>
            <label htmlFor="student-id">YOUR STUDENT ID</label>
            <input id="student-id" value={enteredId} onChange={(event) => setEnteredId(event.target.value)} placeholder="Enter your student ID" inputMode="numeric" />
            <button type="submit">Start my journey <ChevronRight size={18} /></button>
            {message && <p className="form-error" role="alert">{message}</p>}
          </form>
          <button type="button" className="public-showcase-entry" onClick={() => setShowKiosk(true)}><Sparkles size={16}/> Explore the public student showcase <ChevronRight size={16}/></button>
          <a className="public-showcase-entry" href="/film" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, textDecoration: "none" }}>🎬 Watch the cinematic student film <ChevronRight size={16}/></a>
          <div className="demo-hint">Demo prototype · Sample student profile</div>
        </div>
        <div className="welcome-footer">Made with ♡ for your AIU days</div>
      </main>
    );
  }

  if (section === "campus") return <JourneyWorld avatar={avatar} onExit={() => setSection("journey")} />;

  return (
    <main className="journey-app">
      <aside className={mobileNav ? "sidebar open" : "sidebar"}>
        <div className="brand"><div className="brand-symbol">A</div><div><strong>AIU Journey</strong><span>YOUR STORYBOOK</span></div></div>
        <div className="side-caption">YOUR LITTLE WORLD</div>
        {nav.map(({ id, label, icon: Icon }) => (
          <button key={id} className={section === id ? "nav-item active" : "nav-item"} onClick={() => { setSection(id); setMobileNav(false); }}>
            <Icon size={18} /> {label} {section === id && <span className="nav-sparkle">✦</span>}
          </button>
        ))}
        <div className="sidebar-note"><span>🐈</span><p>Dream big,<br />study well!</p><small>GOOD VIBES ONLY ♡</small></div>
        <div className="sidebar-version">AIU JOURNEY · DEMO</div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileNav(!mobileNav)} aria-label="Toggle menu">{mobileNav ? <X /> : <Menu />}</button>
          <div><div className="eyebrow">YOUR PERSONAL CAMPUS DIARY</div><h1>{title} <span className="heading-heart">♡</span></h1></div>
          <div className="top-profile">
            <div className="notification">♡<i>2</i></div>
            <button className="profile-chip" onClick={() => setSection("profile")}>
              <span className="tiny-avatar">{avatar ? <img src={avatar} alt="" /> : "🌷"}</span>
              <span>{student.name.split(" ")[0]}<small>LEVEL 7 · DREAMER</small></span>
            </button>
          </div>
        </header>

        {section === "film" && <section className="page-card" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "14px 20px", background: "linear-gradient(110deg,#fff5f7,#f3f0ff)", borderBottom: "1px solid #f0e5ef" }}>
            <div><strong style={{ color: "#684d72" }}>One student. One connected story.</strong><div style={{ fontSize: 12, color: "#8a7890" }}>Watch the chapters, then explore the campus map and milestones.</div></div>
            <button className="nav-item" onClick={() => setSection("campus")} style={{ width: "auto", whiteSpace: "nowrap" }}><Map size={16} /> Explore map</button>
          </div>
          <iframe title="AIU student journey film" src="/film?embed=1" loading="lazy" style={{ display: "block", width: "100%", height: "min(920px, calc(100vh - 190px))", minHeight: 760, border: 0, background: "#111" }} />
        </section>}

        {section === "journey" && <>
          <section className="hero-row">
            <div className="hero-character">
              {avatar ? <img src={avatar} alt="Your student avatar" /> : <div className="character-placeholder">👩🏻‍🎓</div>}
              <span className="character-spark">✧</span><span className="speech-bubble">You got this! ♡</span>
            </div>
            <div className="hero-welcome">
              <div className="eyebrow">HELLO, YOUR HIGHNESS ✨</div>
              <h2>Welcome back,<br /><em>Nurjamal!</em></h2>
              <p>Your AIU story is full of little victories.</p>
              <div className="student-pill">Student ID: {student.id}</div>
              <div className="level-row"><strong>⭐ Level 7</strong><span>780 / 1000 XP</span></div>
              <div className="xp-track"><span /></div>
            </div>
            <div className="hero-doodle">🌸<br />✧</div>
          </section>

          <section className="progress-card">
            <div className="section-heading"><div><span>🌟</span><div><h3>Your journey progress</h3><p>Every little step counts.</p></div></div><span className="progress-percent">{student.progress}%</span></div>
            <div className="progress-line"><span style={{ width: student.progress + "%" }} /></div>
            <div className="milestone-strip">{student.milestones.map((milestone) => <button key={milestone.id} onClick={() => { setSelectedMilestone(milestone); setSection("memories"); }} className={milestone.status === "current" ? "milestone-dot current" : "milestone-dot"}><b>{milestone.id === "admission" ? "🎓" : milestone.id === "first-year" ? "📖" : milestone.id === "gamelab" ? "🏆" : milestone.id === "hof" ? "✈️" : "⭐"}</b><span>{milestone.title}</span><small>{milestone.date}</small></button>)}</div>
          </section>

          <section className="content-grid">
            <div className="left-column">
              <div className="campus-card">
                <div className="card-title"><div><span>🗺️</span><div><h3>Little campus, big adventures</h3><p>Pick a place and explore.</p></div></div><button onClick={() => setSection("campus")}>Explore <ChevronRight size={15}/></button></div>
                <CampusIllustration onSelect={(place) => { setSelectedPlace(place); setSection("campus"); }} />
              </div>
              <div className="timeline-card">
                <div className="card-title"><div><span>📔</span><div><h3>My story so far</h3><p>Some moments become memories.</p></div></div><button onClick={() => setSection("memories")}>See all <ChevronRight size={15}/></button></div>
                <div className="memory-row">{memories.map((memory) => <button key={memory.title} className="memory-chip" onClick={() => setSection("memories")}><b>{memory.sticker}</b><span>{memory.title}</span><small>{memory.date}</small></button>)}</div>
              </div>
            </div>
            <div className="right-column">
              <div className="stats-card">
                <div className="card-title"><div><span>🍓</span><div><h3>Little stats</h3><p>Look how far you've come!</p></div></div></div>
                <div className="stats-mini"><div><b>🎓</b><strong>{student.gpa.toFixed(2)}</strong><small>GPA</small></div><div><b>⭐</b><strong>{student.badges.length}</strong><small>Wins</small></div><div><b>💗</b><strong>156</strong><small>Credits</small></div></div>
              </div>
              <div className="achievement-card">
                <div className="card-title"><div><span>🏆</span><div><h3>Achievements</h3><p>Your shiny moments.</p></div></div><button onClick={() => setSection("achievements")}>All <ChevronRight size={15}/></button></div>
                <div className="mini-badges"><span>👑</span><span>🌍</span><span>🎮</span></div>
                <p className="cute-caption">Main character energy ✨</p>
              </div>
              <div className="sticker-card">
                <div className="card-title"><div><span>🐰</span><div><h3>Sticker shelf</h3><p>Collect your little joys.</p></div></div></div>
                <div className="sticker-shelf">{["🌸","🐱","🧋","🎀","⭐","🐰","🍓","💌"].map((sticker) => <button key={sticker} className={stickers.includes(sticker) ? "sticker selected" : "sticker"} onClick={() => toggleSticker(sticker)} aria-pressed={stickers.includes(sticker)}>{sticker}</button>)}</div>
                <small>{stickers.length} stickers collected · tap to collect</small>
              </div>
            </div>
          </section>
        </>}

        {(section as Section) === "campus" && <section className="page-card campus-page"><div className="page-intro"><span>🌷 YOUR PLAYGROUND</span><h2>Let's explore the campus!</h2><p>Tap a building to discover your next little adventure.</p></div><CampusIllustration onSelect={setSelectedPlace} /><div className="place-detail"><div className="place-emoji">{selectedPlace.emoji}</div><div><h3>{selectedPlace.name}</h3><p>{selectedPlace.note}</p></div><span>✦</span></div><div className="place-list">{campusPlaces.map(place => <button key={place.id} onClick={() => setSelectedPlace(place)} className={selectedPlace.id === place.id ? "place-button chosen" : "place-button"}>{place.emoji} {place.name}</button>)}</div></section>}

        {section === "achievements" && <section className="page-card"><div className="page-intro"><span>🏆 YOUR SHINY MOMENTS</span><h2>Look what you've done!</h2><p>Every badge is a little reminder of how far you've come.</p></div><div className="achievement-grid">{student.badges.map((badge, index) => <div className="big-badge" key={badge}><div>{["👑","🌍","🎮","🚀","💡","🌸"][index % 6]}</div><h3>{badge}</h3><p>Achievement unlocked · {index < 3 ? "Student journey" : "Academic highlight"}</p><span>+100 sparkle points</span></div>)}</div></section>}


        {section === "grades" && <section className="page-card"><div className="page-intro"><span>📚 ACADEMIC CHAPTERS</span><h2>Your learning story</h2><p>Grades are one part of your journey, not the whole story.</p></div><div className="grade-summary"><div><span>Grand average</span><strong>{student.average.toFixed(2)}%</strong></div><div><span>GPA</span><strong>{student.gpa.toFixed(2)}</strong></div><div><span>Credits earned</span><strong>{student.credits}</strong></div></div><div className="grade-note">Your detailed semester transcript can be added here from the verified student transcript data. This prototype does not connect to AIU or MyAlatoo systems.</div></section>}

        {section === "memories" && <section className="page-card"><div className="page-intro"><span>💌 LITTLE TIME CAPSULE</span><h2>Memories that made you</h2><p>A scrapbook of your campus life, one chapter at a time.</p></div><div className="memory-grid">{memories.map((memory) => <article className="memory-card" key={memory.title}><div className="memory-art">{memory.sticker}</div><small>{memory.date}</small><h3>{memory.title}</h3><p>{memory.note}</p><span>♡ saved in your story</span></article>)}</div><div className="selected-memory"><b>Current chapter:</b> {selectedMilestone.title} · {selectedMilestone.short}</div></section>}

        {section === "profile" && <section className="page-card profile-page"><div className="page-intro"><span>🌷 YOUR MAIN CHARACTER CARD</span><h2>This is your story.</h2><p>Your profile, your look, your little corner of AIU.</p></div><div className="profile-editor"><div className="profile-portrait">{avatar ? <img src={avatar} alt="Nurjamal profile" /> : <span>👩🏻‍🎓</span>}<label htmlFor="avatar-upload"><Camera size={16}/> Change photo</label><input id="avatar-upload" type="file" accept="image/*" onChange={uploadAvatar} /></div><div className="profile-details"><h3>{student.name} <span>♡</span></h3><p>{student.program}</p><dl><div><dt>Student ID</dt><dd>{student.id}</dd></div><div><dt>Faculty</dt><dd>{student.faculty}</dd></div><div><dt>Study status</dt><dd>Studying</dd></div><div><dt>Credits</dt><dd>{student.credits}</dd></div></dl><p className="privacy-note">Your selected photo is stored only in this browser for this demo. It is not uploaded to a university server.</p></div></div></section>}

        {section === "settings" && <section className="page-card"><div className="page-intro"><span>⚙️ YOUR LITTLE SPACE</span><h2>Settings</h2><p>Small ways to make this journey yours.</p></div><div className="settings-list"><div><span>🌷 Profile photo</span><button onClick={() => setSection("profile")}>Personalize</button></div><div><span>🎀 Sticker shelf</span><strong>{stickers.length} collected</strong></div><div><span>💌 Demo mode</span><strong>Local sample · No live university connection</strong></div><button className="exit-button" onClick={() => { setUnlocked(false); setEnteredId(""); setSection("journey"); }}>Exit to Student ID screen</button></div></section>}

        <footer className="app-footer">AIU JOURNEY · ACADEMIC PROTOTYPE <span>Demo data · Not connected to official university records</span></footer>
      </section>
    </main>
  );
}

function CampusIllustration({ onSelect }: { onSelect: (place: typeof campusPlaces[number]) => void }) {
  return <div className="campus-illustration"><div className="campus-sun">☀️</div><div className="cloud cloud-one">☁️</div><div className="cloud cloud-two">☁️</div><div className="campus-path" />
    <div className="campus-trees">🌳　🌸　🌳　🌷　🌳　🌸　🌳</div>
    {campusPlaces.map(place => <button key={place.id} className={"map-pin pin-" + place.id} style={{ left: place.x + "%", top: place.y + "%" }} onClick={() => onSelect(place)}><b>{place.emoji}</b><span>{place.name}</span></button>)}
    <div className="map-mascot">👩🏻‍🎓<small>you are here!</small></div><div className="map-decor">✧　♡　✦</div>
  </div>;
}