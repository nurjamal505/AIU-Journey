import { useId } from "react";
export type Look = { skin: string; hair: string; hairHi: string; eyes: string; top: string; bottom: string; accent: string };
export const LOOKS: Record<"girl" | "boy", Look> = {
  girl: { skin: "#f6d7c5", hair: "#17151b", hairHi: "#514b55", eyes: "#211b2a", top: "#526fa7", bottom: "#8e668e", accent: "#e8a7bd" },
  boy: { skin: "#eec9ad", hair: "#24202a", hairHi: "#625565", eyes: "#211b2a", top: "#5685a8", bottom: "#394c68", accent: "#e7bd75" },
};
const INK = "#55475b";
export function ChibiSvg({ style, look }: { style: "girl" | "boy"; look?: Partial<Look> }) {
  const L = { ...LOOKS[style], ...look }, girl = style === "girl", uid = useId().replace(/:/g, "");
  const iris = "iris-" + uid, hair = "hair-" + uid, shirt = "shirt-" + uid;
  return <svg className={"cb cb-redrawn " + style} viewBox="0 0 120 190" role="img" aria-label={girl ? "Girl student avatar" : "Boy student avatar"}>
    <defs>
      <linearGradient id={iris} x2="0" y2="1"><stop stopColor="#493b61"/><stop offset="1" stopColor={L.eyes}/></linearGradient>
      <linearGradient id={hair} x2="1" y2="1"><stop stopColor={L.hairHi}/><stop offset=".42" stopColor={L.hair}/><stop offset="1" stopColor="#100f16"/></linearGradient>
      <linearGradient id={shirt} x2="1" y2="1"><stop stopColor="#fff" stopOpacity=".28"/><stop offset=".65" stopColor={L.top}/><stop offset="1" stopColor="#292b46" stopOpacity=".18"/></linearGradient>
    </defs>
    <ellipse cx="60" cy="181" rx="27" ry="5" fill="#42364d" opacity=".18"/>
    <g className="cb-bob">
      {girl ? <path d="M25 62Q18 27 39 17Q59 5 81 17Q103 29 96 69L100 133Q96 151 84 147L79 105H40L35 147Q21 151 18 132Z" fill={`url(#${hair})`} stroke={INK} strokeWidth="1.8" strokeLinejoin="round"/> :
      <path d="M28 58Q19 22 43 14Q69 4 89 20Q103 33 93 65L88 91H33Z" fill={`url(#${hair})`} stroke={INK} strokeWidth="1.8"/>}
      <g className="cb-legL" style={{transformOrigin:"48px 151px"}}>
        <path d="M43 143H56L56 168Q55 174 50 175H44Q40 172 41 166Z" fill={girl ? "#f1d8d2" : L.bottom} stroke={INK} strokeWidth="1.5"/>
        <path d="M37 170Q46 166 56 172L59 179Q58 183 52 183H37Q32 180 37 170Z" fill="#fffaf3" stroke={INK} strokeWidth="1.6"/>
        <path d="M39 176H55" stroke={L.accent} strokeWidth="2.4" strokeLinecap="round"/>
      </g>
      <g className="cb-legR" style={{transformOrigin:"72px 151px"}}>
        <path d="M64 143H77L79 166Q80 173 74 175H68Q63 172 64 166Z" fill={girl ? "#f1d8d2" : L.bottom} stroke={INK} strokeWidth="1.5"/>
        <path d="M63 172Q72 166 82 171L86 179Q85 183 79 183H64Q59 180 63 172Z" fill="#fffaf3" stroke={INK} strokeWidth="1.6"/>
        <path d="M65 176H82" stroke={L.accent} strokeWidth="2.4" strokeLinecap="round"/>
      </g>
      <path d="M37 105Q60 96 83 105L91 147Q60 157 29 147Z" fill={`url(#${shirt})`} stroke={INK} strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M51 105L60 119L69 105" fill="#fffaf3" stroke={INK} strokeWidth="1.3" strokeLinejoin="round"/>
      {girl ? <path d="M31 141Q60 146 89 141L96 162Q60 171 24 162Z" fill={L.bottom} stroke={INK} strokeWidth="1.8"/> : <path d="M31 143H89L86 159H34Z" fill={L.bottom} stroke={INK} strokeWidth="1.8"/>}
      <path d="M60 120V145" stroke="#fff" strokeWidth="1.6" opacity=".55"/>
      <g className="cb-kyrgyz-trim" fill="none" stroke="#d8b15e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M43 119L49 124L55 119L60 124L65 119L71 124L77 119"/>
        <path d="M46 128L51 133L56 128M64 128L69 133L74 128"/>
        <path d="M31 124L36 128L41 124M79 124L84 128L89 124"/>
        <path d="M43 151L48 155L53 151M67 151L72 155L77 151"/>
      </g>

      <g className="cb-armL" style={{transformOrigin:"39px 112px"}}>
        <path d="M39 112Q28 123 30 139" fill="none" stroke={L.top} strokeWidth="13" strokeLinecap="round"/>
        <path d="M30 137Q24 141 27 147Q30 151 35 147L37 142Z" fill={L.skin} stroke={INK} strokeWidth="1.3"/>
        <path d="M29 145L27 149M33 145L33 150" stroke="#d79e8c" strokeWidth="1" strokeLinecap="round"/>
      </g>
      <g className="cb-armR" style={{transformOrigin:"81px 112px"}}>
        <path d="M81 112Q92 123 90 139" fill="none" stroke={L.top} strokeWidth="13" strokeLinecap="round"/>
        <path d="M90 137Q96 141 93 147Q90 151 85 147L83 142Z" fill={L.skin} stroke={INK} strokeWidth="1.3"/>
        <path d="M91 145L93 149M87 145L87 150" stroke="#d79e8c" strokeWidth="1" strokeLinecap="round"/>
      </g>
      <path d="M51 91H69V110Q60 117 51 110Z" fill={L.skin} stroke={INK} strokeWidth="1.2"/>
      <ellipse cx="27" cy="65" rx="7" ry="10" fill={L.skin} stroke={INK} strokeWidth="1.2"/><ellipse cx="93" cy="65" rx="7" ry="10" fill={L.skin} stroke={INK} strokeWidth="1.2"/>
      <path d="M29 57Q28 30 60 29Q92 29 91 59L88 80Q84 100 60 103Q36 100 32 80Z" fill={L.skin} stroke={INK} strokeWidth="1.8"/>
      <g className="cb-eye" style={{transformOrigin:"45px 68px"}}><ellipse cx="45" cy="69" rx="7.2" ry="9.5" fill="#fff"/><ellipse cx="46" cy="70" rx="4.5" ry="7" fill={`url(#${iris})`}/><ellipse cx="46" cy="72" rx="2.2" ry="4" fill="#17131e"/><circle cx="43" cy="65" r="2.4" fill="#fff"/><circle cx="49" cy="74" r="1.1" fill="#fff"/><path d="M38 61Q44 57 51 61" fill="none" stroke={L.hair} strokeWidth="1.5" strokeLinecap="round"/></g>
      <g className="cb-eye" style={{transformOrigin:"75px 68px"}}><ellipse cx="75" cy="69" rx="7.2" ry="9.5" fill="#fff"/><ellipse cx="74" cy="70" rx="4.5" ry="7" fill={`url(#${iris})`}/><ellipse cx="74" cy="72" rx="2.2" ry="4" fill="#17131e"/><circle cx="72" cy="65" r="2.4" fill="#fff"/><circle cx="78" cy="74" r="1.1" fill="#fff"/><path d="M69 61Q76 57 82 61" fill="none" stroke={L.hair} strokeWidth="1.5" strokeLinecap="round"/></g>
      <path d="M37 56Q44 52 51 56M69 56Q76 52 83 56" fill="none" stroke={L.hair} strokeWidth="2.6" strokeLinecap="round"/>
      <path d="M59 79Q60 81 61 79" fill="none" stroke="#c48a78" strokeWidth="1.4" strokeLinecap="round"/><path d="M54 87Q60 92 66 87" fill="none" stroke="#a9566b" strokeWidth="2.1" strokeLinecap="round"/>
      <ellipse cx="37" cy="83" rx="6" ry="3" fill="#ef91a5" opacity=".45"/><ellipse cx="83" cy="83" rx="6" ry="3" fill="#ef91a5" opacity=".45"/>
      {girl ? <>
        <path d="M27 62Q22 24 48 17Q78 8 94 38Q101 54 91 75Q88 55 77 53Q68 52 63 64Q56 48 48 54Q37 51 27 68Z" fill={`url(#${hair})`} stroke={INK} strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M31 66Q25 91 34 125Q37 133 42 126L44 95M88 65Q97 91 86 126Q83 133 78 125L77 94" fill={`url(#${hair})`} stroke={INK} strokeWidth="1.7" strokeLinejoin="round"/>
        <path d="M34 47Q39 30 56 26M69 23Q84 26 89 44" fill="none" stroke={L.hairHi} strokeWidth="3.2" strokeLinecap="round" opacity=".86"/><path d="M37 43Q44 29 55 28M69 26Q82 28 86 40" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity=".55"/>
        <path d="M42 29Q54 18 69 23" fill="none" stroke="#fff" strokeOpacity=".32" strokeWidth="3" strokeLinecap="round"/>
        <path d="M88 37Q102 30 101 43Q99 53 91 51Z" fill={L.accent} stroke={INK} strokeWidth="1.2"/>
        <path d="M90 38Q98 30 105 37Q101 45 93 47Z" fill={L.accent} stroke={INK} strokeWidth="1.4"/>
        <circle cx="98" cy="40" r="2.5" fill="#fff4e8"/><path d="M92 30Q98 25 104 30" fill="none" stroke="#fff" strokeWidth="1.2" opacity=".8"/><circle cx="103" cy="47" r="1.4" fill="#fff4e8"/>
        <path d="M30 78Q28 91 33 104M91 78Q94 92 87 105" fill="none" stroke={L.hairHi} strokeWidth="2.2" strokeLinecap="round"/>
      </> : <>
        <path d="M27 62Q22 32 43 20Q66 8 85 25Q97 36 93 62Q86 49 77 48L71 37L62 49L54 34L46 49Q35 47 27 62Z" fill={`url(#${hair})`} stroke={INK} strokeWidth="1.6" strokeLinejoin="round"/>
        <path d="M39 32Q50 20 63 23" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="2.4" strokeLinecap="round"/>
      </>}
      {girl && <g className="cb-glasses" fill="none" stroke="#302a35" strokeWidth="2.1">
        <rect x="35.5" y="62.5" width="19.5" height="15.5" rx="5.5"/>
        <rect x="65" y="62.5" width="19.5" height="15.5" rx="5.5"/>
        <path d="M55 68Q60 65 65 68M35 67L31 65M84.5 67L89 65" strokeLinecap="round"/>
        <path d="M39 65.5L43 64" stroke="#fff" strokeWidth="1" opacity=".8"/>
        <path d="M69 65.5L73 64" stroke="#fff" strokeWidth="1" opacity=".8"/>
      </g>}
      {girl && <g className="cb-student-details">
        <path d="M34 111Q60 119 86 111" fill="none" stroke="#fff" strokeWidth="2" opacity=".5"/>
        <path d="M46 117L60 128L74 117" fill="none" stroke={L.accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M60 128L60 140" stroke="#fff" strokeWidth="1.2" opacity=".65"/><path d="M52 151L48 162M68 151L72 162" stroke="#fff" strokeWidth="1.2" opacity=".42"/>
        <path d="M29 145Q60 153 91 145L96 162Q60 171 24 162Z" fill={L.bottom} stroke={INK} strokeWidth="1.8"/>
        <path d="M31 151Q60 158 89 151" fill="none" stroke="#fff" strokeWidth="2" opacity=".42"/>
        <circle cx="60" cy="139" r="3" fill={L.accent}/><path d="M57 139h6M60 136v6" stroke="#fff" strokeWidth="1"/>
        <path d="M40 84Q44 88 48 84M72 84Q76 88 80 84" stroke="#e98fa4" strokeWidth="1.8" strokeLinecap="round" opacity=".8"/>
      </g>}
    </g>
  </svg>;
}


/* Final character finish: expressive proportions, softer outlines and layered uniform details. */
.cb-redrawn{overflow:visible;filter:drop-shadow(0 10px 12px #26354b2b)}
.cb-redrawn .cb-bob{transform-origin:60px 95px;animation:heroIdle 3.8s ease-in-out infinite}
.cb-redrawn .cb-eye{transform-box:fill-box;animation:heroBlink 6.2s infinite}
.cb-redrawn .cb-armL{transform-box:fill-box;animation:heroGesture 4.2s ease-in-out infinite}
.cb-redrawn .cb-armR{transform-box:fill-box;animation:heroGesture 4.6s ease-in-out infinite reverse}
.cb-redrawn .cb-kyrgyz-trim{filter:drop-shadow(0 1px 1px #fff7)}
@keyframes heroIdle{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(-.45deg)}}
@keyframes heroBlink{0%,43%,47%,100%{transform:scaleY(1)}45%{transform:scaleY(.1)}}
@keyframes heroGesture{0%,100%{transform:rotate(0)}45%{transform:rotate(-5deg)}}
@media(prefers-reduced-motion:reduce){.cb-redrawn *{animation:none!important}}
