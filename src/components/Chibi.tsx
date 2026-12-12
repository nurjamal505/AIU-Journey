import { useId } from "react";

export type Look = { skin: string; hair: string; hairHi: string; eyes: string; top: string; bottom: string; accent: string };
// Base looks; a future avatar editor only needs to pass a modified Look (hair, eyes, skin, outfit colours).
export const LOOKS: Record<"girl" | "boy", Look> = {
  girl: { skin: "#ffe3d0", hair: "#17151b", hairHi: "#514b55", eyes: "#17131a", top: "#2f4f8f", bottom: "#a8486e", accent: "#ff7fb0" },
  boy: { skin: "#f8d5b8", hair: "#17151b", hairHi: "#514b55", eyes: "#17131a", top: "#4f78b8", bottom: "#3d4468", accent: "#ff6b57" },
};
const OUT = "#5b4260";

function Eye({ x, id, boy }: { x: number; id: string; boy: boolean }) {
  const rx = boy ? 8.5 : 9.5, ry = boy ? 10 : 11.5;
  return <g className="cb-eye" style={{ transformOrigin: `${x}px 70px` }}>
    <ellipse cx={x} cy="70" rx={rx} ry={ry} fill="#fff" stroke={OUT} strokeWidth="1"/>
    <ellipse cx={x} cy="71" rx={rx - 1.5} ry={ry - 1} fill={`url(#${id})`}/>
    <ellipse cx={x} cy="72" rx="3.8" ry="6" fill="#1b1330"/>
    <circle cx={x - 3} cy="65.500" r="3.200" fill="#fff"/><circle cx={x + 3.500} cy="76" r="1.500" fill="#fff"/>
    <path d={`M${x - rx - 1} 71Q${x} ${70 - ry - 2} ${x + rx + 1} 71`} fill="none" stroke="#1b1330" strokeWidth="2.600" strokeLinecap="round"/>
    <path d={`M${x + (x < 60 ? -rx - 1 : rx + 1)} 70l${x < 60 ? -3 : 3} -3`} stroke="#1b1330" strokeWidth="1.800" strokeLinecap="round"/>
  </g>;
}

export function ChibiSvg({ style, look }: { style: "girl" | "boy"; look?: Partial<Look> }) {
  const L = { ...LOOKS[style], ...look }, boy = style === "boy";
  const reactId = useId().replace(/:/g, "");
  const id = `cbIris-${style}-${reactId}`;
  const face = boy ? "M27 62Q27 30 60 30Q93 30 93 62Q93 90 60 99Q27 90 27 62Z" : "M28 62Q28 30 60 30Q92 30 92 62Q92 92 60 101Q28 92 28 62Z";
  return <svg className="cb" viewBox="0 0 120 192" role="img" aria-label={boy ? "Male chibi student avatar" : "Female chibi student avatar"}>
    <defs><linearGradient id={id} x2="0" y2="1"><stop offset="0" stopColor={L.eyes}/><stop offset=".6" stopColor={L.eyes} stopOpacity=".85"/><stop offset="1" stopColor="#c9b8ff"/></linearGradient></defs>
    <ellipse cx="60" cy="187" rx="30" ry="5" fill="#3b2f55" opacity=".2"/>
    <g className="cb-bob">
      {!boy && <g fill={L.hair} stroke={OUT} strokeWidth="1.2" strokeLinejoin="round"><path d="M27 55Q17 78 22 112Q24 132 34 143Q41 132 39 105L37 72Z"/><path d="M93 55Q103 78 98 112Q96 132 86 143Q79 132 81 105L83 72Z"/><path d="M29 110Q31 133 36 139M91 110Q89 133 84 139" fill="none" stroke={L.hairHi} strokeWidth="2" strokeLinecap="round"/></g>}
      {/* legs */}
      <g className="cb-legL" style={{ transformOrigin: "49px 160px" }}>
        {boy ? <><rect x="41" y="156" width="15" height="26" rx="6" fill={L.bottom}/><path d="M36 182Q36 175 48 176L58 177Q62 186 56 188H38Q34 187 36 182Z" fill="#fff" stroke={OUT} strokeWidth="1.200"/><path d="M36 185H58" stroke={L.accent} strokeWidth="2.500"/></>
          : <><rect x="43" y="158" width="11" height="26" rx="5" fill={L.skin} stroke={OUT} strokeWidth=".8"/><rect x="43" y="172" width="11" height="12" fill="#fff"/><path d="M38 186Q38 179 49 180L56 181Q58 189 54 190H40Q36 189 38 186Z" fill="#7a4e3a" stroke={OUT} strokeWidth="1.200"/></>}
      </g>
      <g className="cb-legR" style={{ transformOrigin: "71px 160px" }}>
        {boy ? <><rect x="64" y="156" width="15" height="26" rx="6" fill={L.bottom}/><path d="M62 177L72 176Q84 175 84 182Q86 187 82 188H64Q58 186 62 177Z" fill="#fff" stroke={OUT} strokeWidth="1.200"/><path d="M62 185H84" stroke={L.accent} strokeWidth="2.500"/></>
          : <><rect x="66" y="158" width="11" height="26" rx="5" fill={L.skin} stroke={OUT} strokeWidth=".8"/><rect x="66" y="172" width="11" height="12" fill="#fff"/><path d="M64 181L71 180Q82 179 82 186Q84 189 80 190H66Q62 189 64 181Z" fill="#7a4e3a" stroke={OUT} strokeWidth="1.200"/></>}
      </g>
      {/* torso + outfit */}
      {boy ? <>
        <path d="M33 114Q60 104 87 114L92 158H28Z" fill={L.top} stroke={OUT} strokeWidth="1.200"/>
        <path d="M48 110L60 128L72 110" fill="#fff" stroke={OUT} strokeWidth="1"/><path d="M60 128V158" stroke="#fff" strokeWidth="2.500" opacity=".8"/>
        <path d="M44 108Q60 100 76 108L72 116Q60 112 48 116Z" fill={L.top} stroke={OUT} strokeWidth="1"/><path d="M52 118V132M68 118V132" stroke="#fff" strokeWidth="1.600" strokeLinecap="round"/>
        <rect x="28" y="152" width="64" height="8" rx="3" fill={L.bottom}/>
      </> : <>
        <path d="M37 114Q60 106 83 114L87 152H33Z" fill={L.top} stroke={OUT} strokeWidth="1.200"/>
        <path d="M50 110L60 130L70 110Z" fill="#fff" stroke={OUT} strokeWidth="1"/>
        <path d="M54 112L60 118L66 112L64 122L60 120L56 122Z" fill={L.accent} stroke={OUT} strokeWidth=".8"/>
        <path d="M30 148H90L98 172H22Z" fill={L.bottom} stroke={OUT} strokeWidth="1.200"/>
        <path d="M38 150L32 172M50 150L47 172M60 150V172M70 150L73 172M82 150L88 172" stroke="#fff" strokeWidth="1.200" opacity=".35"/>
        <rect x="33" y="146" width="54" height="6" rx="3" fill="#fff" opacity=".85"/>
      </>}
      {/* arms */}
      <g className="cb-armL" style={{ transformOrigin: "36px 118px" }}>
        <path d={boy ? "M36 118Q26 134 28 150" : "M38 118Q30 134 30 148"} stroke={L.top} strokeWidth={boy ? 14 : 11} strokeLinecap="round" fill="none"/>
        <circle cx={boy ? 28 : 30} cy={boy ? 153 : 151} r="6" fill={L.skin} stroke={OUT} strokeWidth="1"/></g>
      <g className="cb-armR" style={{ transformOrigin: "84px 118px" }}>
        <path d={boy ? "M84 118Q94 134 92 150" : "M82 118Q90 134 90 148"} stroke={L.top} strokeWidth={boy ? 14 : 11} strokeLinecap="round" fill="none"/>
        <circle cx={boy ? 92 : 90} cy={boy ? 153 : 151} r="6" fill={L.skin} stroke={OUT} strokeWidth="1"/></g>
      {/* neck + head */}
      <rect x="53" y="96" width="14" height="16" rx="5" fill={L.skin} stroke={OUT} strokeWidth="1"/>
      <ellipse cx={boy ? 27 : 28} cy="68" rx="5" ry="7" fill={L.skin} stroke={OUT} strokeWidth="1"/><ellipse cx={boy ? 93 : 92} cy="68" rx="5" ry="7" fill={L.skin} stroke={OUT} strokeWidth="1"/>
      <path d={face} fill={L.skin} stroke={OUT} strokeWidth="1.400"/>
      <Eye x={boy ? 45 : 44} id={id} boy={boy}/><Eye x={boy ? 75 : 76} id={id} boy={boy}/>
      <path d={boy ? "M36 56Q45 51 53 55M67 55Q75 51 84 56" : "M37 56Q44 51 52 54M68 54Q76 51 83 56"} stroke={L.hair} strokeWidth={boy ? 3 : 1.800} strokeLinecap="round" fill="none"/>
      <path d="M59 83Q60.500 85 62 83" stroke="#c98a76" strokeWidth="1.500" fill="none" strokeLinecap="round"/>
      {!boy && <g className="cb-glasses" fill="#ffffff12" stroke="#292631" strokeWidth="2.8" strokeLinecap="round"><rect x="31" y="61" width="27" height="23" rx="8"/><rect x="62" y="61" width="27" height="23" rx="8"/><path d="M58 68Q60 66 62 68M29 67L24 64M89 67L94 64"/></g>}
      <path d={boy ? "M53 90Q60 95 67 90" : "M54 89Q60 95 66 89" stroke="#b0546a" strokeWidth="2" fill={boy ? "none" : "#ff9db0"} strokeLinecap="round" strokeLinejoin="round"/>
      <ellipse cx="36" cy="82" rx="6" ry="3.400" fill="#ff8fa8" opacity=".55"/><ellipse cx="84" cy="82" rx="6" ry="3.400" fill="#ff8fa8" opacity=".55"/>
      {/* hair front */}
      {boy ? <>
        <path d="M24 62Q20 20 60 14Q100 20 96 62Q92 44 84 44L78 30L70 46L62 28L54 46L46 30L38 46Q28 46 24 62Z" fill={L.hair} stroke={OUT} strokeWidth="1.200" strokeLinejoin="round"/>
        <path d="M46 30L50 44M62 28L62 44M78 30L72 44M36 40Q40 30 52 22" stroke={L.hairHi} strokeWidth="2" strokeLinecap="round" fill="none"/>
        <path d="M23 62Q22 74 27 78L30 62Z M97 62Q98 74 93 78L90 62Z" fill={L.hair}/>
        <path d="M24 58Q60 -6 96 58" fill="none" stroke="#3a3a52" strokeWidth="4.500" strokeLinecap="round"/><rect x="17" y="54" width="10" height="20" rx="5" fill="#3a3a52"/><rect x="93" y="54" width="10" height="20" rx="5" fill="#3a3a52"/><rect x="19" y="58" width="5" height="12" rx="2.500" fill={L.accent}/><rect x="96" y="58" width="5" height="12" rx="2.500" fill={L.accent}/>
      </> : <>
        <path d="M25 64Q26 20 60 18Q94 20 95 64Q88 42 74 44Q70 56 60 40Q50 56 46 44Q32 42 25 64Z" fill={L.hair} stroke={OUT} strokeWidth="1.200" strokeLinejoin="round"/>
        <path d="M24 60Q16 92 26 126Q36 104 36 72Z M96 60Q104 92 94 126Q84 104 84 72Z" fill={L.hair} stroke={OUT} strokeWidth="1.200"/>
        <path d="M46 44Q44 54 38 62M60 40Q60 52 54 60M74 44Q76 54 82 62M32 38Q40 26 60 24Q80 26 88 38" stroke={L.hairHi} strokeWidth="1.800" strokeLinecap="round" fill="none"/>
        <path d="M22 78Q20 104 28 122M98 78Q100 104 92 122M30 130L28 146M90 130L92 146" stroke={L.hairHi} strokeWidth="1.400" strokeLinecap="round" fill="none" opacity=".8"/>
        <g transform="translate(86 34)"><path d="M0 0L-12-8V8ZM0 0L12-8V8Z" fill={L.accent} stroke={OUT} strokeWidth="1"/><circle r="3.200" fill="#ffd35e" stroke={OUT} strokeWidth=".8"/></g>
        <path d="M34 36l1.600 3.600 3.600 1.600-3.600 1.600L34 46l-1.600-3.600L28.800 40.800l3.600-1.600Z" fill="#ffd35e" stroke={OUT} strokeWidth=".6"/>
      </>}
    </g>
  </svg>;
}
