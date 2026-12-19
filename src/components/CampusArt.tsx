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
  if (t === "gable") return <g>
    <path d="M10 62L80 12L150 62Z" fill={c}/><path d="M10 62L80 12L80 62Z" fill="url(#aiuShine)"/>
    {[0, 1, 2, 3].map(i => { const y = 54 - i * 10, hw = 70 * (y - 12) / 50; return <path key={i} d={`M${80 - hw + 3} ${y}H${80 + hw - 3}`} stroke="#0002" strokeWidth="1.5"/>; })}
    <path d="M10 62L80 12L150 62" fill="none" stroke="#0003" strokeWidth="2.5" strokeLinejoin="round"/>
    <rect x="6" y="60" width="148" height="7" rx="3.5" fill={c}/><rect x="6" y="65" width="148" height="3" fill="#0003"/></g>;
  if (t === "dome") return <g>
    <path d="M14 64Q14 6 80 6Q146 6 146 64Z" fill={c}/><path d="M14 64Q14 6 80 6L80 64Z" fill="url(#aiuShine)"/>
    {[32, 56, 104, 128].map(x => <path key={x} d={`M${x} 62Q${x + (x < 80 ? 6 : -6)} 24 80 8`} fill="none" stroke="#0002" strokeWidth="1.5"/>)}
    <rect x="76" y="-2" width="8" height="12" rx="3" fill="#ffe9a0"/><rect x="8" y="62" width="144" height="6" rx="3" fill={c}/><rect x="8" y="66" width="144" height="3" fill="#0003"/></g>;
  if (t === "flat") return <g>
    <rect x="8" y="40" width="144" height="22" rx="5" fill={c}/><rect x="8" y="40" width="144" height="8" rx="4" fill="url(#aiuShine)"/>
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${20 + i * 15} 49V62`} stroke="#0002" strokeWidth="1.5"/>)}
    <rect x="8" y="60" width="144" height="6" rx="2" fill="#0003"/><rect x="12" y="34" width="136" height="7" rx="3" fill="#fff" opacity=".8"/></g>;
  if (t === "saw") return <g>{[0, 1, 2].map(i => { const x = 14 + i * 44; return <g key={i}>
    <path d={`M${x} 64V26L${x + 44} 54V64Z`} fill={c}/><path d={`M${x} 64V26L${x + 44} 54V64Z`} fill="url(#aiuShine)"/>
    <path d={`M${x} 26L${x + 5} 29V64H${x}Z`} fill="url(#aiuGlass)"/><path d={`M${x} 26L${x + 44} 54`} stroke="#0003" strokeWidth="2"/></g>; })}
    <rect x="10" y="62" width="140" height="6" rx="3" fill={c}/><rect x="10" y="66" width="140" height="3" fill="#0003"/></g>;
  if (t === "arch") return <g>
    <path d="M10 66Q80 -14 150 66Z" fill={c}/><path d="M10 66Q80 -14 80 66Z" fill="url(#aiuShine)"/>
    {[30, 50, 70, 90, 110, 130].map(x => <path key={x} d={`M${x} 64Q${x} 34 80 12`} fill="none" stroke="#0002" strokeWidth="1.4"/>)}
    <circle cx="80" cy="34" r="9" fill="#fff" stroke="#fff"/><path d="M71 34H89M80 25V43M73.500 27.500Q80 34 73.500 40.500M86.500 27.500Q80 34 86.500 40.500" stroke="#e78b3f" strokeWidth="1.3" fill="none"/>
    <rect x="8" y="64" width="144" height="5" rx="2.500" fill="#0003"/></g>;
  return <g>
    <path d="M14 70L38 24H122L146 70Z" fill="#c4f2de" stroke={c} strokeWidth="3" strokeLinejoin="round"/><path d="M38 24H122L146 70H80Z" fill="url(#aiuShine)"/>
    <path d="M80 24V70M59 24L47 70M101 24L113 70M26 47H134" stroke={c} strokeWidth="2"/></g>;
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
    default: return null;
  }
}

export function Building({ kind }: { kind: string }) {
  if (kind === "main") return <svg viewBox="0 0 300 190" className="bld-svg bld-main" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="mainWall" x2="0" y2="1"><stop stopColor="#fffdf7"/><stop offset="1" stopColor="#e9e2d7"/></linearGradient>
      <linearGradient id="mainTerracotta" x2="0" y2="1"><stop stopColor="#bd6a59"/><stop offset="1" stopColor="#934b43"/></linearGradient>
      <linearGradient id="mainWindow" x2="0" y2="1"><stop stopColor="#bfeafa"/><stop offset="1" stopColor="#527e9f"/></linearGradient>
    </defs>
    <ellipse cx="150" cy="180" rx="142" ry="7" fill="#34465b" opacity=".18"/>
    <path d="M18 37L30 24H270L282 37V158H18Z" fill="url(#mainWall)" stroke="#b8a99b" strokeWidth="1.6"/>
    <path d="M18 37H282V49H18Z" fill="url(#mainTerracotta)"/>
    <path d="M18 151H282V161H18Z" fill="url(#mainTerracotta)"/>
    <path d="M28 24H272L260 15H40Z" fill="#f8f4ed" stroke="#b8a99b" strokeWidth="1.5"/>
    <path d="M35 15H265" stroke="#a85b4d" strokeWidth="4" strokeLinecap="round"/>
    <path d="M38 49V151M262 49V151" stroke="#b96353" strokeWidth="7"/>
    <path d="M94 49V151M206 49V151" stroke="#d8c8b8" strokeWidth="2"/>
    {[62,91,120].map((y)=><g key={y}>
      {[55,83,111,189,217,245].map(x=><g key={x}>
        <rect x={x-8} y={y} width="16" height="20" rx="1.5" fill="url(#mainWindow)" stroke="#fff" strokeWidth="2"/>
        <path d={`M${x} ${y+1}V${y+19}M${x-7} ${y+10}H${x+7}`} stroke="#f8fbf7" strokeWidth="1.1"/>
        <path d={`M${x-10} ${y+21}H${x+10}`} stroke="#bd9d83" strokeWidth="1.8"/>
      </g>)}
    </g>)}
    <rect x="116" y="52" width="68" height="18" rx="3" fill="#fffaf0" stroke="#c17a67" strokeWidth="1.5"/>
    <circle cx="150" cy="61" r="7" fill="#234c78" stroke="#d9b76a" strokeWidth="1.5"/>
    <path d="M143 64L149 56L153 61L157 58L160 65Z" fill="#fff8e8"/>
    <text x="150" y="82" textAnchor="middle" fontSize="7" fontWeight="900" letterSpacing="1.1" fill="#315d83">ALA-TOO INTERNATIONAL UNIVERSITY</text>
    <path d="M121 151V124Q121 105 150 105Q179 105 179 124V151Z" fill="#8f4b42" stroke="#fff5e8" strokeWidth="3"/>
    <path d="M113 125L150 98L187 125Z" fill="url(#mainTerracotta)" stroke="#8d4942" strokeWidth="2"/>
    <path d="M132 131V151M168 131V151" stroke="#e9b39c" strokeWidth="1.5"/>
    <circle cx="169" cy="139" r="2" fill="#f5d78c"/>
    <path d="M108 152H192V158H108Z" fill="#d8c5af" stroke="#a98b73"/>
    <path d="M91 161H209L219 173H81Z" fill="#d6c3ad" stroke="#ad927a" strokeWidth="1.4"/>
    <path d="M101 165H199M95 170H205" stroke="#f8eee1" strokeWidth="2"/>
    <g fill="#6e956e"><circle cx="24" cy="153" r="7"/><circle cx="35" cy="155" r="6"/><circle cx="265" cy="155" r="7"/><circle cx="276" cy="153" r="6"/></g>
    <g fill="#e5a3a1"><circle cx="24" cy="149" r="2"/><circle cx="276" cy="149" r="2"/></g>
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
 {k:"bike",x:15,y:57,w:3},{k:"bike",x:85,y:57,w:3},{k:"sign",x:35,y:78,w:4},{k:"sign",x:65,y:78,w:4}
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
