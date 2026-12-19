import type { ReactNode } from "react";

export function SceneDefs() {
  return <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false"><defs>
    <linearGradient id="aiuWall" x2="0" y2="1"><stop stopColor="#fffaf0"/><stop offset="1" stopColor="#efdcc3"/></linearGradient>
    <linearGradient id="aiuGlass" x2="1" y2="1"><stop stopColor="#e2fbff"/><stop offset=".55" stopColor="#8fd0ea"/><stop offset="1" stopColor="#5e91bd"/></linearGradient>
    <linearGradient id="aiuShine" x2="1"><stop stopColor="#fff" stopOpacity=".42"/><stop offset=".6" stopColor="#fff" stopOpacity="0"/></linearGradient>
    <linearGradient id="aiuWater" x2="0" y2="1"><stop stopColor="#d3f6ff"/><stop offset="1" stopColor="#62c0e4"/></linearGradient>
    <radialGradient id="aiuLeaf" cx=".35" cy=".3"><stop stopColor="#b4eaa4"/><stop offset="1" stopColor="#4a9f66"/></radialGradient>
  </defs></svg>;
}

type Spec = { wall: string; roof: string; type: "gable" | "dome" | "flat" | "saw" | "arch" | "glass"; two?: boolean };
const SPEC: Record<string, Spec> = {
  arts: { wall: "#f6eee4", roof: "#bd725e", type: "saw", two: true },
  library: { wall: "#f5eee3", roof: "#a75e50", type: "gable", two: true },
  auditorium: { wall: "#f7eee9", roof: "#a85e67", type: "dome", two: true },
  "student-services": { wall: "#f4eee8", roof: "#b96e5e", type: "gable", two: true },
  residence: { wall: "#f6eee5", roof: "#a85b4d", type: "gable", two: true },
  international: { wall: "#f0eee8", roof: "#527f9b", type: "flat", two: true },
  student: { wall: "#f3eee4", roof: "#688e70", type: "gable", two: true },
  faculty: { wall: "#f5eee5", roof: "#b65f50", type: "flat", two: true },
  gamelab: { wall: "#34364d", roof: "#5d5d91", type: "flat", two: true },
  garden: { wall: "#e9f1e9", roof: "#739b83", type: "glass" },
  cafeteria: { wall: "#f7efe2", roof: "#bd765c", type: "gable", two: true },
  sports: { wall: "#f0efe5", roof: "#6e9478", type: "arch", two: true },
  "club-academic": { wall: "#eaf1ed", roof: "#668b91", type: "flat", two: true },
  "club-culture": { wall: "#f6e9ed", roof: "#b66e8c", type: "saw", two: true },
  "club-sports": { wall: "#e9f0e5", roof: "#628c70", type: "flat", two: true },
  "student-council": { wall: "#edf0f6", roof: "#697fa7", type: "flat", two: true },
  extracurricular: { wall: "#f5ecdf", roof: "#bd8a62", type: "gable", two: true },
  "media-club": { wall: "#eeeaf5", roof: "#8975a7", type: "glass", two: true },
  "robotics-lab": { wall: "#e5eff2", roof: "#5e8798", type: "saw", two: true },
  "volunteer-club": { wall: "#eaf1e4", roof: "#78966d", type: "flat", two: true },
};

function Win({ x, y, dark }: { x: number; y: number; dark?: boolean }) {
  return <g>
    <rect x={x - 2} y={y + 20} width="18" height="3.5" rx="1.5" fill="#e6d2b4"/>
    <rect x={x} y={y} width="14" height="20" rx="6" fill={dark ? "#ffe9a0" : "url(#aiuGlass)"} stroke="#fff" strokeWidth="1.8"/>
    <path d={`M${x + 7} ${y}V${y + 20}M${x} ${y + 11}H${x + 14}`} stroke="#fff" strokeWidth="1.1"/>
    <path d={`M${x + 3} ${y + 5}l3-2.5`} stroke="#fff" strokeWidth="1.5" strokeLinecap="round" opacity=".9"/>
  </g>;
}

function Roof({ t, c }: { t: Spec["type"]; c: string }) {
  // AIU reference buildings are predominantly rectilinear academic blocks,
  // not fantasy cottages. Keep a flat parapet silhouette and vary the facade.
  return <g>
    <rect x="8" y="39" width="144" height="25" fill={c}/>
    <rect x="8" y="38" width="144" height="5" fill="#fffaf2" stroke="#c9b49b" strokeWidth="1"/>
    <rect x="12" y="43" width="136" height="4" fill="#b95749" opacity=".92"/>
    <path d="M12 49H148" stroke="#fff" strokeWidth="1.5" opacity=".75"/>
    <path d="M12 59H148" stroke="#6f4d42" strokeWidth="1" opacity=".2"/>
    <rect x="8" y="63" width="144" height="6" fill="#fff8eb" stroke="#c8b29b" strokeWidth="1"/>
    <rect x="13" y="34" width="134" height="4" rx="1" fill="#e7ddd0"/>
    <g fill="#fff" opacity=".9"><rect x="18" y="31" width="16" height="3"/><rect x="126" y="31" width="16" height="3"/></g>
  </g>;
}

function Extras({ k }: { k: string }) {
  switch (k) {
    case "library": return <g>{[30, 56, 104, 130].map(x => <rect key={x} x={x - 3} y="72" width="6" height="52" fill="#fff" opacity=".75"/>)}<rect x="62" y="68" width="36" height="12" rx="4" fill="#fff" stroke="#8f5a45"/><path d="M68 74h10M82 74h10" stroke="#8f5a45" strokeWidth="2" strokeLinecap="round"/></g>;
    case "arts": return <g><path d="M118 126L128 84L138 126M128 84V126" stroke="#8a5a3c" strokeWidth="3" fill="none"/><rect x="118" y="90" width="20" height="16" fill="#fff" stroke="#8a5a3c"/><circle cx="124" cy="98" r="3" fill="#ee7a7a"/><circle cx="132" cy="98" r="3" fill="#6a9be8"/></g>;
    case "auditorium": return <g><rect x="36" y="70" width="88" height="10" rx="3" fill="#fff" stroke="#c8668e"/><text x="80" y="78" fontSize="7" fontWeight="800" textAnchor="middle" fill="#a8466e">GRAND AUDITORIUM</text>{[30, 130].map(x => <rect key={x} x={x - 4} y="82" width="8" height="42" fill="#fff" opacity=".8"/>)}</g>;
    case "student-services": return <g><path d="M60 94H100L106 104H54Z" fill="#59b6a8"/><path d="M60 94H100L106 104H54Z" fill="url(#aiuShine)"/><circle cx="80" cy="82" r="7" fill="#fff" stroke="#8d7ad6" strokeWidth="2"/><text x="80" y="85.500" fontSize="9" fontWeight="900" textAnchor="middle" fill="#8d7ad6">i</text></g>;
    case "residence": return <g>{[28, 112].map(x => <g key={x}><rect x={x - 4} y="84" width="30" height="4" rx="2" fill="#fff"/><path d={`M${x - 2} 88V98M${x + 8} 88V98M${x + 18} 88V98M${x + 26} 88V98`} stroke="#fff" strokeWidth="1.5"/></g>)}<rect x="112" y="4" width="10" height="24" fill="#c98f7a"/></g>;
    case "international": return <g><path d="M120 40V8" stroke="#6a5a8a" strokeWidth="2"/><path d="M120 8H140V20H120Z" fill="#e4553f"/><path d="M40 40V14" stroke="#6a5a8a" strokeWidth="2"/><path d="M40 14H58V26H40Z" fill="#4f78b8"/><circle cx="80" cy="30" r="11" fill="#7fd0ec" stroke="#fff" strokeWidth="2"/><path d="M69 30H91M80 19Q70 30 80 41M80 19Q90 30 80 41" stroke="#fff" fill="none"/></g>;
    case "student": return <g>{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={22 + i * 14.500} cy={72 + (i % 2) * 3} r="2.500" fill={["#ffd35e", "#ff9ec1", "#9be0f5"][i % 3]}/>)}<path d="M52 98H108L112 110H48Z" fill="#fff"/>{[0, 1, 2, 3].map(i => <path key={i} d={`M${52 + i * 14} 98H${66 + i * 14}L${68 + i * 14} 110H${50 + i * 14}Z`} fill={i % 2 ? "#fff" : "#f5a0b6"}/>)}</g>;
    case "faculty": return <g><path d="M80 40V16" stroke="#6a5a8a" strokeWidth="2"/><circle cx="80" cy="14" r="3" fill="#e4553f"/><rect x="58" y="76" width="44" height="12" rx="4" fill="#fff" stroke="#b95655"/><text x="80" y="85" fontSize="7.500" fontWeight="800" textAnchor="middle" fill="#8a3a30">ENG · IT</text></g>;
    case "gamelab": return <g><rect x="46" y="72" width="68" height="14" rx="5" fill="#1d1a38" stroke="#7ff0ff" strokeWidth="1.500"/><text x="80" y="82.500" fontSize="9" fontWeight="900" textAnchor="middle" fill="#7ff0ff">GAMELAB</text><path d="M120 110h14a4 4 0 0 1 4 4v3a3 3 0 0 1-6 0h-10a3 3 0 0 1-6 0v-3a4 4 0 0 1 4-4Z" fill="#ff7fb0"/></g>;
    case "cafeteria": return <g>{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${34 + i * 15} 92H${49 + i * 15}L${51 + i * 15} 104H${32 + i * 15}Z`} fill={i % 2 ? "#fff" : "#ee7a7a"}/>)}<circle cx="80" cy="78" r="8" fill="#fff" stroke="#ee7a7a" strokeWidth="2"/><path d="M76 75h8l-1 7h-6Z" fill="#c98f7a"/><circle cx="26" cy="124" r="5" fill="#fff" stroke="#c98f7a"/><circle cx="134" cy="124" r="5" fill="#fff" stroke="#c98f7a"/></g>;
    case "garden": return <g>{[34, 58, 102, 126].map((x, i) => <g key={x}><circle cx={x} cy="96" r="9" fill="url(#aiuLeaf)"/><circle cx={x - 3} cy="90" r="2.500" fill={["#ff9ec1", "#ffd35e", "#fff", "#c9a6f7"][i]}/></g>)}</g>;
    case "club-academic": return <g><rect x="42" y="72" width="76" height="13" rx="3" fill="#fff" stroke="#668b91"/><text x="80" y="81" fontSize="7" fontWeight="900" textAnchor="middle" fill="#426e78">ACADEMIC HUB</text><path d="M50 104L62 91L74 104M86 104L98 91L110 104" stroke="#668b91" strokeWidth="2" fill="none"/><circle cx="62" cy="91" r="3" fill="#e3b75e"/><circle cx="98" cy="91" r="3" fill="#e3b75e"/></g>;
    case "club-culture": return <g><rect x="35" y="72" width="90" height="13" rx="3" fill="#fff" stroke="#b66e8c"/><text x="80" y="81" fontSize="7" fontWeight="900" textAnchor="middle" fill="#9a5273">CULTURE CLUB</text><path d="M56 96Q80 82 104 96V112H56Z" fill="#d98eaa" stroke="#9a5273"/><path d="M66 96V111M80 92V111M94 96V111" stroke="#fff" strokeWidth="2"/></g>;
    case "club-sports": return <g><rect x="37" y="72" width="86" height="13" rx="3" fill="#fff" stroke="#628c70"/><text x="80" y="81" fontSize="7" fontWeight="900" textAnchor="middle" fill="#477052">SPORTS CLUB</text><circle cx="80" cy="103" r="11" fill="#f4a64e" stroke="#fff" strokeWidth="2"/><path d="M80 92V114M69 103H91M72 95L88 111M88 95L72 111" stroke="#fff" strokeWidth="1.5"/></g>;
    case "student-council": return <g><rect x="34" y="72" width="92" height="13" rx="3" fill="#fff" stroke="#697fa7"/><text x="80" y="81" fontSize="7" fontWeight="900" textAnchor="middle" fill="#536b91">STUDENT COUNCIL</text><path d="M55 104Q80 87 105 104" stroke="#697fa7" strokeWidth="3" fill="none"/><circle cx="55" cy="101" r="5" fill="#e6ad70"/><circle cx="80" cy="94" r="5" fill="#d98eaa"/><circle cx="105" cy="101" r="5" fill="#7bb5c5"/></g>;
    case "extracurricular": return <g><rect x="31" y="72" width="98" height="13" rx="3" fill="#fff" stroke="#bd8a62"/><text x="80" y="81" fontSize="6.5" fontWeight="900" textAnchor="middle" fill="#95633f">ACTIVITY CENTER</text><path d="M80 91L84 100L94 101L86 108L88 117L80 112L72 117L74 108L66 101L76 100Z" fill="#e8b95f" stroke="#bd8a62"/></g>;
    case "media-club": return <g><rect x="35" y="72" width="90" height="13" rx="3" fill="#fff" stroke="#8975a7"/><text x="80" y="81" fontSize="7" fontWeight="900" textAnchor="middle" fill="#6f5b91">MEDIA STUDIO</text><rect x="65" y="92" width="30" height="21" rx="4" fill="#34465d" stroke="#fff" strokeWidth="2"/><circle cx="80" cy="102.5" r="6" fill="#91c7d5" stroke="#fff" strokeWidth="2"/><path d="M72 91L76 87H86L90 91" stroke="#8975a7" strokeWidth="2" fill="none"/></g>;
    case "robotics-lab": return <g><rect x="34" y="72" width="92" height="13" rx="3" fill="#fff" stroke="#5e8798"/><text x="80" y="81" fontSize="7" fontWeight="900" textAnchor="middle" fill="#416f82">ROBOTICS LAB</text><rect x="67" y="93" width="26" height="21" rx="5" fill="#d7e9ee" stroke="#5e8798" strokeWidth="2"/><circle cx="74" cy="101" r="2.5" fill="#5e8798"/><circle cx="86" cy="101" r="2.5" fill="#5e8798"/><path d="M75 108H85M80 88V93M73 114L69 120M87 114L91 120" stroke="#5e8798" strokeWidth="2" strokeLinecap="round"/></g>;
    case "volunteer-club": return <g><rect x="31" y="72" width="98" height="13" rx="3" fill="#fff" stroke="#78966d"/><text x="80" y="81" fontSize="6.5" fontWeight="900" textAnchor="middle" fill="#58774e">VOLUNTEER HUB</text><path d="M80 115Q52 99 67 91Q77 86 80 98Q84 86 94 91Q108 99 80 115Z" fill="#e68d9b" stroke="#78966d" strokeWidth="1.5"/><path d="M80 113V121" stroke="#78966d" strokeWidth="2"/></g>;
    default: return null;
  }
}

export function Building({ kind }: { kind: string }) {
  if (kind === "main") return <svg viewBox="0 0 300 190" className="bld-svg bld-main" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="aiuMainWall" x2="0" y2="1"><stop stopColor="#fffdf8"/><stop offset="1" stopColor="#e8ded0"/></linearGradient>
      <linearGradient id="aiuMainBrick" x2="0" y2="1"><stop stopColor="#b96555"/><stop offset="1" stopColor="#85463f"/></linearGradient>
      <linearGradient id="aiuMainGlass" x2="1" y2="1"><stop stopColor="#dff5f5"/><stop offset=".55" stopColor="#7eafc3"/><stop offset="1" stopColor="#456d89"/></linearGradient>
    </defs>
    <ellipse cx="150" cy="178" rx="135" ry="9" fill="#344c5c" opacity=".19"/>
    <path d="M13 49H287V163H13Z" fill="url(#aiuMainWall)" stroke="#bba996" strokeWidth="1.6"/>
    <path d="M13 49H287V61H13Z" fill="#b84f45"/>
    <path d="M22 37H278V49H22Z" fill="#f7f1e8" stroke="#bca58e" strokeWidth="1.4"/>
    <path d="M27 32H273V37H27Z" fill="#b64f45"/>
    <path d="M23 61H277V69H23Z" fill="#d8c6b1"/>
    <path d="M18 69H282V157H18Z" fill="url(#aiuMainWall)"/>
    <path d="M18 145H282V163H18Z" fill="url(#aiuMainBrick)"/>
    <path d="M18 143H282V148H18Z" fill="#fff6e9"/>
    <path d="M29 69V145M271 69V145" stroke="#b84f45" strokeWidth="8"/>
    <path d="M46 70V144M254 70V144" stroke="#d5c3ae" strokeWidth="2"/>
    {[78,104,130].map((y)=><g key={y}>
      {[54,82,110,190,218,246].map(x=><g key={x}>
        <rect x={x-9} y={y} width="18" height="22" fill="url(#aiuMainGlass)" stroke="#fffaf2" strokeWidth="2"/>
        <path d={`M${x} ${y+1}V${y+21}M${x-8} ${y+11}H${x+8}`} stroke="#f9ffff" strokeWidth="1.3"/>
        <path d={`M${x-11} ${y+23}H${x+11}`} stroke="#bd9c7d" strokeWidth="2"/>
      </g>)}
    </g>)}
    <path d="M125 69H175V87H125Z" fill="#fffaf0" stroke="#c8aa8c" strokeWidth="1.3"/>
    <circle cx="150" cy="78" r="7" fill="#234b70" stroke="#d8b56d" strokeWidth="1.4"/>
    <path d="M144 81L149 73L153 78L157 75L160 82Z" fill="#fff8e8"/>
    <text x="150" y="97" textAnchor="middle" fontSize="7.5" fontWeight="900" letterSpacing=".7" fill="#28547b">ALA-TOO INTERNATIONAL UNIVERSITY</text>
    <path d="M128 145V119Q128 105 150 105Q172 105 172 119V145Z" fill="#75463d" stroke="#fff8ed" strokeWidth="2"/>
    <path d="M119 119L150 99L181 119Z" fill="#b75a4e" stroke="#87483f" strokeWidth="1.6"/>
    <path d="M136 121V145M164 121V145" stroke="#e9c1a5" strokeWidth="1.4"/>
    <path d="M111 146H189V153H111Z" fill="#e6d6c3" stroke="#bca48b"/>
    <path d="M99 154H201L210 166H90Z" fill="#d4c0a8" stroke="#a98e75" strokeWidth="1.4"/>
    <path d="M105 159H195M98 164H202" stroke="#fff7e9" strokeWidth="2"/>
    {/* Clock detail, rooftop flag and glass entrance glazing. */}
    <path d="M150 32V15" stroke="#7b6656" strokeWidth="2.2"/>
    <path d="M151 16L169 20L151 25Z" fill="#d9574f" stroke="#fff7e9" strokeWidth="1"/>
    <circle cx="150" cy="78" r="9.5" fill="#fff8e8" stroke="#d2ad6b" strokeWidth="2"/>
    <path d="M150 72V78L155 81" fill="none" stroke="#315879" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M130 118Q130 107 150 107Q170 107 170 118V145H130Z" fill="#d9edf0" opacity=".9"/>
    <path d="M150 108V145M134 120H166" stroke="#fff" strokeWidth="2" opacity=".9"/>
    <path d="M118 146H182" stroke="#fff8ed" strokeWidth="2.5"/>
    <g fill="#6d9875"><circle cx="18" cy="158" r="8"/><circle cx="31" cy="160" r="7"/><circle cx="269" cy="160" r="7"/><circle cx="282" cy="158" r="8"/></g>
    <g fill="#e6a1a0"><circle cx="19" cy="153" r="2.2"/><circle cx="281" cy="153" r="2.2"/></g>
    <g fill="#f5c5d1"><circle cx="43" cy="163" r="2.8"/><circle cx="49" cy="158" r="2.5"/><circle cx="56" cy="164" r="2.8"/><circle cx="244" cy="163" r="2.8"/><circle cx="251" cy="158" r="2.5"/><circle cx="258" cy="164" r="2.8"/></g>
    <g fill="#fff2c9"><circle cx="43" cy="163" r="1"/><circle cx="56" cy="164" r="1"/><circle cx="244" cy="163" r="1"/><circle cx="258" cy="164" r="1"/></g>
  </svg>;
  const s = SPEC[kind] ?? SPEC.library, glass = s.type === "glass", dark = kind === "gamelab";
  return <svg viewBox="0 0 160 140" className="bld-svg" aria-hidden="true" focusable="false">
    <ellipse cx="80" cy="130" rx="70" ry="8" fill="#4a5a7a" opacity=".24"/>
    {glass ? <rect x="22" y="68" width="116" height="60" rx="4" fill="url(#aiuGlass)" opacity=".75" stroke="#fff" strokeWidth="2"/>
      : <><rect x="20" y="58" width="120" height="70" rx="4" fill={s.wall} stroke="#b9977f" strokeWidth="1.500"/><rect x="20" y="58" width="120" height="70" rx="4" fill="url(#aiuWall)" opacity={dark ? 0 : .5}/><rect x="100" y="58" width="40" height="70" fill="#0001"/><rect x="20" y="118" width="120" height="10" fill="#0002"/></>}
    {!glass && s.type !== "arch" && [30, 54, 96, 120].map(x => <Win key={x} x={x} y={s.two ? 64 : 72} dark={dark}/>)}
    {s.two && [30, 120].map(x => <Win key={"b" + x} x={x} y={94}/>)}
    <path d="M69 128V108Q69 96 80 96Q91 96 91 108V128Z" fill="#7a4e3a" stroke="#5a3a28" strokeWidth="1.500"/><path d="M80 98V128" stroke="#5a3a28"/><circle cx="85" cy="114" r="1.700" fill="#ffd35e"/>
    <rect x="62" y="127" width="36" height="4" rx="2" fill="#e1d4bf"/><rect x="58" y="130" width="44" height="3" rx="1.500" fill="#d3c4ab"/>
    <Roof t={s.type} c={s.roof}/><Extras k={kind}/>
    <g fill="none" stroke="#fffaf0" strokeWidth="1.5" opacity=".9">
      <path d="M22 72H138M22 104H138" opacity=".48"/>
      <path d="M24 58V126M136 58V126" stroke="#fff" strokeWidth="2" opacity=".5"/>
      <path d="M18 130H142" stroke="#b78e72" strokeWidth="2"/>
    </g>
    <g fill="#fff7e9" stroke="#c9a98b" strokeWidth="1">
      <path d="M25 87H46L44 91H27Z"/><path d="M114 87H135L133 91H116Z"/>
      <path d="M25 116H46L44 120H27Z"/><path d="M114 116H135L133 120H116Z"/>
    </g>
    <g fill="#85ad82">
      <circle cx="31" cy="84" r="2"/><circle cx="38" cy="83" r="2.2"/><circle cx="123" cy="84" r="2"/><circle cx="130" cy="83" r="2.2"/>
      <circle cx="31" cy="113" r="2"/><circle cx="38" cy="112" r="2.2"/><circle cx="123" cy="113" r="2"/><circle cx="130" cy="112" r="2.2"/>
    </g>
    <g fill="#e6a6ad"><circle cx="34" cy="82" r="1.2"/><circle cx="127" cy="82" r="1.2"/><circle cx="34" cy="111" r="1.2"/><circle cx="127" cy="111" r="1.2"/></g>
    <path d="M67 57H93" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".7"/>
    {/* Architectural finish: cornice, pilasters, window reveals and a proper entrance canopy. */}
    <path d="M14 55H146L151 60H9Z" fill="#fff8ec" stroke="#c6a98e" strokeWidth="1.2"/>
    <path d="M24 59V126M136 59V126" stroke="#fffaf2" strokeWidth="4"/>
    <path d="M48 59V126M112 59V126" stroke="#c6a88d" strokeWidth="2" opacity=".8"/>
    <path d="M46 90H62M98 90H114" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M62 100H98L104 106H56Z" fill="#fff4e5" stroke="#c4a487" strokeWidth="1.2"/>
    <path d="M64 101L64 106M72 101V106M80 101V106M88 101V106M96 101V106" stroke="#d1b79e" strokeWidth="1"/>
    <path d="M22 132H138" stroke="#fff8ed" strokeWidth="2.5" opacity=".9"/>
    <g fill="#e8c99e" opacity=".95"><circle cx="18" cy="54" r="2"/><circle cx="142" cy="54" r="2"/><circle cx="18" cy="126" r="2"/><circle cx="142" cy="126" r="2"/></g>
    <g fill="#fff8ed" stroke="#c7aa8d" strokeWidth="1">
      <path d="M24 52H46V56H24Z"/><path d="M114 52H136V56H114Z"/>
      <path d="M25 91H45V94H25Z"/><path d="M115 91H135V94H115Z"/>
    </g>
    <path d="M65 126Q80 117 95 126" fill="none" stroke="#f4d9b8" strokeWidth="2"/>
    {/* Warm entrance sconces and planted beds add small-scale detail. */}
    <g><path d="M52 91V99M108 91V99" stroke="#8b725c" strokeWidth="1.5"/><circle cx="52" cy="90" r="3" fill="#ffe6a1" stroke="#c6a36e"/><circle cx="108" cy="90" r="3" fill="#ffe6a1" stroke="#c6a36e"/></g>
    <g><path d="M28 128H49L46 134H31Z" fill="#a96f57" stroke="#fff3e3"/><path d="M111 128H132L129 134H114Z" fill="#a96f57" stroke="#fff3e3"/><path d="M32 128Q34 118 38 124Q42 115 45 128M115 128Q118 117 121 124Q125 116 128 128" fill="#78a879"/></g>
    {/* Distinct, rectilinear academic-block identities instead of repeated house silhouettes. */}
    {kind === "faculty" && <g><path d="M20 76H140V81H20Z" fill="#b94e43"/><path d="M24 54V126M136 54V126" stroke="#b94e43" strokeWidth="5"/><rect x="54" y="48" width="52" height="9" fill="#fff8ec" stroke="#c8b39b"/><text x="80" y="55" textAnchor="middle" fontSize="5.5" fill="#315879" fontWeight="900">ENGINEERING</text></g>}
    {kind === "library" && <g><path d="M18 70H142V75H18Z" fill="#b84f45"/><rect x="26" y="62" width="108" height="8" fill="#fffaf1" stroke="#c8b49c"/><path d="M27 76V124M133 76V124" stroke="#b84f45" strokeWidth="4"/><rect x="60" y="52" width="40" height="12" fill="#f8f1e7" stroke="#bfa68c"/><text x="80" y="60" textAnchor="middle" fontSize="6" fontWeight="900" fill="#315879">LIBRARY</text></g>}
    {kind === "gamelab" && <g><path d="M18 71H142V78H18Z" fill="#a94d49"/><rect x="23" y="53" width="114" height="15" fill="#d8eaf0" stroke="#fff" strokeWidth="2"/><path d="M42 54V68M61 54V68M80 54V68M99 54V68M118 54V68" stroke="#fff" strokeWidth="2"/><rect x="53" y="45" width="54" height="8" fill="#f8f1e7" stroke="#c7b39c"/><text x="80" y="51" textAnchor="middle" fontSize="5.5" fill="#315879" fontWeight="900">INFORMATICS</text></g>}
    {kind === "auditorium" && <g><path d="M20 75H140V81H20Z" fill="#b94e43"/><path d="M32 60V126M48 60V126M112 60V126M128 60V126" stroke="#c4a98e" strokeWidth="2"/><rect x="56" y="50" width="48" height="13" fill="#fff8ed" stroke="#c7aa8d"/><text x="80" y="58" textAnchor="middle" fontSize="5.5" fill="#315879" fontWeight="900">CONFERENCE</text></g>}
    {kind === "student-services" && <g><path d="M20 76H140V82H20Z" fill="#b94e43"/><rect x="52" y="49" width="56" height="14" fill="#fff8ed" stroke="#c7aa8d"/><text x="80" y="58" textAnchor="middle" fontSize="6" fill="#315879" fontWeight="900">STUDENT HUB</text><path d="M27 64V126M133 64V126" stroke="#b94e43" strokeWidth="4"/></g>}
    {kind === "residence" && <g><path d="M20 76H140V82H20Z" fill="#b94e43"/><path d="M24 57H136V63H24Z" fill="#fff8ed" stroke="#c7aa8d"/><path d="M40 58V126M80 58V126M120 58V126" stroke="#c7aa8d" strokeWidth="2"/><g fill="#d5e8e9"><rect x="34" y="84" width="12" height="17"/><rect x="74" y="84" width="12" height="17"/><rect x="114" y="84" width="12" height="17"/></g></g>}
    {kind === "cafeteria" && <g><path d="M20 77H140V83H20Z" fill="#b94e43"/><rect x="47" y="49" width="66" height="14" fill="#fff8ed" stroke="#c7aa8d"/><text x="80" y="58" textAnchor="middle" fontSize="6" fill="#315879" fontWeight="900">DINING HALL</text><path d="M28 64V126M132 64V126" stroke="#b94e43" strokeWidth="4"/></g>}
    {kind === "international" && <g><path d="M20 77H140V83H20Z" fill="#b94e43"/><rect x="46" y="49" width="68" height="14" fill="#fff8ed" stroke="#c7aa8d"/><text x="80" y="58" textAnchor="middle" fontSize="5.8" fill="#315879" fontWeight="900">INTERNATIONAL</text><path d="M34 58V126M126 58V126" stroke="#b94e43" strokeWidth="4"/></g>}
    {kind === "arts" && <g><path d="M20 76H140V82H20Z" fill="#b94e43"/><rect x="30" y="52" width="100" height="16" fill="#d8eaf0" stroke="#fff" strokeWidth="2"/><path d="M55 53V68M80 53V68M105 53V68" stroke="#fff" strokeWidth="2"/><path d="M24 59V126M136 59V126" stroke="#b94e43" strokeWidth="4"/></g>}
    {kind === "sports" && <g><path d="M18 78H142V85H18Z" fill="#b94e43"/><path d="M28 56H132V73H28Z" fill="#d8eaf0" stroke="#fff" strokeWidth="2"/><path d="M42 57V73M58 57V73M74 57V73M90 57V73M106 57V73M122 57V73" stroke="#fff" strokeWidth="2"/></g>}
    {kind === "garden" && <g><path d="M20 75H140V81H20Z" fill="#b94e43"/><path d="M26 60H134V126H26Z" fill="#cde4d8" opacity=".55" stroke="#fff" strokeWidth="2"/><path d="M44 60V126M80 60V126M116 60V126" stroke="#fff" strokeWidth="2"/></g>}
  </svg>;
}

export function Prop({ kind }: { kind: string }): ReactNode {
  if (kind === "tree") return <svg viewBox="0 0 60 80" aria-hidden="true"><ellipse cx="30" cy="76" rx="20" ry="4" fill="#0002"/><rect x="26" y="44" width="8" height="32" rx="3" fill="#8a5a3c"/><circle cx="30" cy="30" r="24" fill="url(#aiuLeaf)"/><circle cx="14" cy="38" r="14" fill="url(#aiuLeaf)"/><circle cx="46" cy="38" r="14" fill="url(#aiuLeaf)"/><circle cx="24" cy="22" r="6" fill="#d4f5c6" opacity=".7"/></svg>;
  if (kind === "lamp") return <svg viewBox="0 0 20 60" aria-hidden="true"><ellipse cx="10" cy="57" rx="7" ry="2.500" fill="#0002"/><rect x="8.500" y="14" width="3" height="42" fill="#6a5a8a"/><circle cx="10" cy="10" r="8" fill="#fff0b0" stroke="#6a5a8a" strokeWidth="2"/><circle cx="10" cy="10" r="14" fill="#fff0b0" opacity=".25"/></svg>;
  if (kind === "bench") return <svg viewBox="0 0 50 30" aria-hidden="true"><ellipse cx="25" cy="27" rx="22" ry="3" fill="#0002"/><rect x="5" y="8" width="40" height="5" rx="2" fill="#b0825a"/><rect x="5" y="16" width="40" height="5" rx="2" fill="#c9966a"/><rect x="8" y="20" width="4" height="8" fill="#6b4a30"/><rect x="38" y="20" width="4" height="8" fill="#6b4a30"/></svg>;
  if (kind === "flowers") return <svg viewBox="0 0 80 34" aria-hidden="true"><ellipse cx="40" cy="22" rx="38" ry="11" fill="#8fd08a"/>{Array.from({ length: 14 }, (_, i) => <g key={i}><circle cx={8 + (i * 29) % 64} cy={12 + (i * 7) % 16} r="3.600" fill={["#ff9ec1", "#ffd35e", "#fff", "#c9a6f7"][i % 4]}/><circle cx={8 + (i * 29) % 64} cy={12 + (i * 7) % 16} r="1.200" fill="#f0a030"/></g>)}</svg>;
  if (kind === "bush") return <svg viewBox="0 0 50 30" aria-hidden="true"><ellipse cx="25" cy="26" rx="22" ry="4" fill="#0002"/><circle cx="14" cy="16" r="11" fill="url(#aiuLeaf)"/><circle cx="34" cy="16" r="12" fill="url(#aiuLeaf)"/><circle cx="24" cy="11" r="10" fill="url(#aiuLeaf)"/><circle cx="20" cy="8" r="2" fill="#ffb5cf"/><circle cx="32" cy="12" r="2" fill="#fff"/></svg>;
  if (kind === "bike") return <svg viewBox="0 0 50 30" aria-hidden="true"><g fill="none" stroke="#444" strokeWidth="2"><circle cx="12" cy="20" r="8"/><circle cx="38" cy="20" r="8"/><path stroke="#ee7a7a" d="M12 20L21 8H31L38 20M21 8L25 20H12"/></g></svg>;
  return <svg viewBox="0 0 70 60" aria-hidden="true"><ellipse cx="35" cy="57" rx="8" ry="2" fill="#0002"/><rect x="33" y="22" width="4" height="34" fill="#8a5a3c"/><rect x="4" y="2" width="62" height="24" rx="7" fill="#fff" stroke="#8b6bd9" strokeWidth="2.500"/><circle cx="17" cy="14" r="8" fill="#173d72" stroke="#d8b35d" strokeWidth="1.500"/><path d="M10 18L15 11L19 16L22 13L25 18Z" fill="#fff8e8"/><text x="45" y="17" fontSize="8" fontWeight="900" textAnchor="middle" fill="#3a2f52">ALA-TOO</text></svg>;
}

export const PROPS: { k: string; x: number; y: number; w: number }[] = [
 {k:"tree",x:3,y:18,w:5},{k:"tree",x:97,y:18,w:5},{k:"tree",x:3,y:91,w:5},{k:"tree",x:97,y:91,w:5},
 {k:"tree",x:17,y:14,w:4},{k:"tree",x:83,y:14,w:4},{k:"tree",x:17,y:88,w:4},{k:"tree",x:83,y:88,w:4},
 {k:"bush",x:12,y:39,w:3},{k:"bush",x:88,y:39,w:3},{k:"bush",x:12,y:64,w:3},{k:"bush",x:88,y:64,w:3},
 {k:"lamp",x:38,y:42,w:1.5},{k:"lamp",x:62,y:42,w:1.5},{k:"lamp",x:38,y:67,w:1.5},{k:"lamp",x:62,y:67,w:1.5},
 {k:"bench",x:43,y:61,w:3},{k:"bench",x:57,y:61,w:3},{k:"flowers",x:34,y:91,w:5},{k:"flowers",x:66,y:91,w:5},
 {k:"bike",x:15,y:57,w:3},{k:"bike",x:85,y:57,w:3},{k:"sign",x:35,y:78,w:4},{k:"sign",x:65,y:78,w:4},
 // Layered campus landscaping: tree alleys, flower beds, seating pockets and Kyrgyz-inspired welcome markers.
 {k:"tree",x:8,y:31,w:4.8},{k:"tree",x:8,y:47,w:4.4},{k:"tree",x:8,y:66,w:4.8},{k:"tree",x:8,y:82,w:4.2},
 {k:"tree",x:92,y:31,w:4.8},{k:"tree",x:92,y:47,w:4.4},{k:"tree",x:92,y:66,w:4.8},{k:"tree",x:92,y:82,w:4.2},
 {k:"bush",x:26,y:35,w:3.8},{k:"bush",x:74,y:35,w:3.8},{k:"bush",x:26,y:70,w:3.8},{k:"bush",x:74,y:70,w:3.8},
 {k:"flowers",x:25,y:44,w:5.5},{k:"flowers",x:75,y:44,w:5.5},{k:"flowers",x:25,y:63,w:5.5},{k:"flowers",x:75,y:63,w:5.5},
 {k:"bench",x:43,y:39,w:3.5},{k:"bench",x:57,y:39,w:3.5},{k:"bench",x:43,y:73,w:3.5},{k:"bench",x:57,y:73,w:3.5},
 {k:"lamp",x:29,y:49,w:1.6},{k:"lamp",x:71,y:49,w:1.6},{k:"lamp",x:29,y:59,w:1.6},{k:"lamp",x:71,y:59,w:1.6},
 {k:"sign",x:11,y:73,w:4.5},{k:"sign",x:89,y:73,w:4.5},{k:"flowers",x:43,y:12,w:4.2},{k:"flowers",x:57,y:12,w:4.2}
];

export function Roads() {
  const loop = "M18 14H82Q92 14 92 24V76Q92 86 82 86H18Q8 86 8 76V24Q8 14 18 14Z";
  const links = [
    "M50 14V39", "M50 61V86",
    "M18 50H39", "M61 50H82",
    "M28 14V20", "M72 14V20", "M8 38H12", "M8 62H12",
    "M92 38H88", "M92 58H88", "M28 86V82", "M72 86V82"
  ];
  return <svg className="campus-roads" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
      <path d={loop} stroke="#fffaf0" strokeWidth="15"/>
      <path d={loop} stroke="#e9d8b9" strokeWidth="10"/>
      {links.map((d,i)=><path key={"edge"+i} d={d} stroke="#fffaf0" strokeWidth="12"/>)}
      {links.map((d,i)=><path key={"road"+i} d={d} stroke="#e9d8b9" strokeWidth="8"/>)}
      <path d={loop} stroke="#d0b991" strokeWidth="1.2" strokeDasharray="3 7"/>
    </g>
  </svg>;
}

export function Plaza() {
  return <div className="campus-plaza" aria-hidden="true"><svg viewBox="0 0 260 150">
    <ellipse cx="130" cy="78" rx="124" ry="68" fill="#fff8eb"/>
    <ellipse cx="130" cy="78" rx="114" ry="60" fill="#ead8b8"/>
    <ellipse cx="130" cy="78" rx="96" ry="48" fill="none" stroke="#d8c09a" strokeWidth="2" strokeDasharray="3 8"/>
    <ellipse cx="130" cy="88" rx="54" ry="21" fill="#b7d99e" stroke="#fff8eb" strokeWidth="7"/>
    <g fill="#f4a5c2"><circle cx="88" cy="82" r="5"/><circle cx="103" cy="70" r="5"/><circle cx="119" cy="65" r="5"/><circle cx="141" cy="65" r="5"/><circle cx="157" cy="72" r="5"/><circle cx="172" cy="84" r="5"/></g>
    <g fill="#ffe08b"><circle cx="88" cy="82" r="2"/><circle cx="103" cy="70" r="2"/><circle cx="119" cy="65" r="2"/><circle cx="141" cy="65" r="2"/><circle cx="157" cy="72" r="2"/><circle cx="172" cy="84" r="2"/></g>
  </svg></div>;
}
