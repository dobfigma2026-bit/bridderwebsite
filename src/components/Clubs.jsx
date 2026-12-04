import { useEffect, useRef, useState } from "react";
import { Settings } from "lucide-react";

/* ---------- shared gradients for the 3D icons ---------- */
function Defs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="pl3-blue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7fd4ff" /><stop offset=".55" stopColor="#1b6bff" /><stop offset="1" stopColor="#0a2f8f" /></linearGradient>
        <linearGradient id="pl3-navy" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a7fe0" /><stop offset="1" stopColor="#1a3f8f" /></linearGradient>
        <linearGradient id="pl3-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3b0" /><stop offset=".55" stopColor="#ffc21a" /><stop offset="1" stopColor="#d98a00" /></linearGradient>
        <linearGradient id="pl3-ice" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#9fd6ff" /></linearGradient>
        <radialGradient id="pl3-sb" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#bfe9ff" /><stop offset=".55" stopColor="#1b6bff" /><stop offset="1" stopColor="#0a2f8f" /></radialGradient>
        <radialGradient id="pl3-sg" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff3b0" /><stop offset=".55" stopColor="#ffc21a" /><stop offset="1" stopColor="#b87800" /></radialGradient>
      </defs>
    </svg>
  );
}

/* extruded shape: 2 depth copies + face */
const X = ({ d, f = "url(#pl3-blue)", s = "#06205a", e = "#a8dcff", n = 3 }) => (
  <g>
    <path d={d} transform={`translate(${n} ${n * 1.3})`} fill={s} />
    <path d={d} transform={`translate(${n / 2} ${n * 0.65})`} fill={s} opacity=".75" />
    <path d={d} fill={f} stroke={e} strokeWidth=".8" strokeLinejoin="round" />
  </g>
);

const Svg = ({ children }) => (
  <svg viewBox="0 0 64 64" aria-hidden="true" style={{ overflow: "visible" }}>{children}</svg>
);

function Slab({ dy, top, left, right, edge }) {
  return (
    <g transform={`translate(0 ${dy})`}>
      <path d="M6 21 L32 34 V40 L6 27 Z" fill={left} />
      <path d="M58 21 L32 34 V40 L58 27 Z" fill={right} />
      <path d="M32 8 L58 21 L32 34 L6 21 Z" fill={top} stroke={edge} strokeWidth=".8" strokeLinejoin="round" />
    </g>
  );
}

/* ---------- 12 icons ---------- */
const LayersIcon = () => (
  <Svg>
    <Slab dy={16} top="url(#pl3-navy)" left="#0a2a73" right="#06205a" edge="#4a7fe0" />
    <Slab dy={8} top="url(#pl3-blue)" left="#1450c8" right="#0d3a9e" edge="#a8dcff" />
    <Slab dy={0} top="url(#pl3-gold)" left="#c27800" right="#8a5a08" edge="#fff3b0" />
  </Svg>
);

const LayersGoldIcon = () => (
  <Svg>
    <Slab dy={16} top="url(#pl3-gold)" left="#c27800" right="#8a5a08" edge="#fff3b0" />
    <Slab dy={8} top="url(#pl3-blue)" left="#1450c8" right="#0d3a9e" edge="#a8dcff" />
    <Slab dy={0} top="url(#pl3-ice)" left="#6fa8e8" right="#3f78c8" edge="#ffffff" />
  </Svg>
);

const CubeIcon = () => (
  <Svg>
    <path d="M32 6 L56 19 L32 32 L8 19 Z" fill="url(#pl3-ice)" stroke="#ffffff" strokeWidth=".8" strokeLinejoin="round" />
    <path d="M8 19 L32 32 V58 L8 45 Z" fill="url(#pl3-blue)" stroke="#a8dcff" strokeWidth=".8" strokeLinejoin="round" />
    <path d="M56 19 L32 32 V58 L56 45 Z" fill="#0d3a9e" stroke="#4a7fe0" strokeWidth=".8" strokeLinejoin="round" />
    <path d="M32 32 V58" stroke="#ffc21a" strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

const BarsIcon = () => (
  <Svg>
    <X d="M7 38 H21 V57 H7 Z" f="url(#pl3-navy)" e="#4a7fe0" />
    <X d="M25 24 H39 V57 H25 Z" f="url(#pl3-blue)" />
    <X d="M43 8 H57 V57 H43 Z" f="url(#pl3-gold)" s="#8a5a08" e="#fff3b0" />
  </Svg>
);

function Disc({ y, top, side, edge }) {
  return (
    <g>
      <path d={`M12 ${y} V${y + 10} A20 7 0 0 0 52 ${y + 10} V${y} A20 7 0 0 1 12 ${y} Z`} fill={side} />
      <ellipse cx="32" cy={y} rx="20" ry="7" fill={top} stroke={edge} strokeWidth=".8" />
    </g>
  );
}
const DatabaseIcon = () => (
  <Svg>
    <Disc y={42} top="url(#pl3-navy)" side="#0a2a73" edge="#4a7fe0" />
    <Disc y={28} top="url(#pl3-blue)" side="#1450c8" edge="#a8dcff" />
    <Disc y={14} top="url(#pl3-gold)" side="#c27800" edge="#fff3b0" />
  </Svg>
);

const ShareIcon = () => (
  <Svg>
    <path d="M16 32 L46 14 M16 32 L46 50" stroke="#06205a" strokeWidth="5" strokeLinecap="round" transform="translate(2 3)" />
    <path d="M16 32 L46 14 M16 32 L46 50" stroke="#7fd4ff" strokeWidth="4" strokeLinecap="round" />
    <circle cx="19" cy="36" r="11" fill="#06205a" />
    <circle cx="49" cy="18" r="9" fill="#06205a" />
    <circle cx="49" cy="54" r="9" fill="#06205a" />
    <circle cx="16" cy="32" r="11" fill="url(#pl3-sg)" stroke="#fff3b0" strokeWidth=".8" />
    <circle cx="46" cy="14" r="9" fill="url(#pl3-sb)" stroke="#a8dcff" strokeWidth=".8" />
    <circle cx="46" cy="50" r="9" fill="url(#pl3-sb)" stroke="#a8dcff" strokeWidth=".8" />
  </Svg>
);

const GrowthIcon = () => (
  <Svg>
    <X d="M7 42 H20 V58 H7 Z" f="url(#pl3-navy)" e="#4a7fe0" n={2.5} />
    <X d="M25 32 H38 V58 H25 Z" f="url(#pl3-blue)" n={2.5} />
    <X d="M43 22 H56 V58 H43 Z" f="url(#pl3-blue)" n={2.5} />
    <path d="M6 28 L22 14 L32 21 L54 4" fill="none" stroke="#8a5a08" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" transform="translate(1.5 2.5)" />
    <path d="M6 28 L22 14 L32 21 L54 4" fill="none" stroke="url(#pl3-gold)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M42 4 H55 V17" fill="none" stroke="url(#pl3-gold)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const TargetIcon = () => (
  <Svg>
    <circle cx="32" cy="34" r="26" fill="#06205a" transform="translate(2 4)" />
    <circle cx="32" cy="34" r="26" fill="url(#pl3-blue)" stroke="#a8dcff" strokeWidth=".8" />
    <circle cx="32" cy="34" r="18" fill="url(#pl3-ice)" />
    <circle cx="32" cy="34" r="11" fill="url(#pl3-blue)" />
    <circle cx="32" cy="34" r="5" fill="url(#pl3-gold)" stroke="#fff3b0" strokeWidth=".8" />
    <path d="M33 33 L56 8" stroke="#8a5a08" strokeWidth="4" strokeLinecap="round" transform="translate(1.5 2)" />
    <path d="M33 33 L56 8" stroke="url(#pl3-gold)" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M50 6 L58 6 L58 14" fill="none" stroke="url(#pl3-gold)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const TrophyIcon = () => (
  <Svg>
    <path d="M18 14 H8 C8 26 13 31 20 32 M46 14 H56 C56 26 51 31 44 32" fill="none" stroke="#8a5a08" strokeWidth="4.5" strokeLinecap="round" transform="translate(1.5 2.5)" />
    <path d="M18 14 H8 C8 26 13 31 20 32 M46 14 H56 C56 26 51 31 44 32" fill="none" stroke="url(#pl3-gold)" strokeWidth="4" strokeLinecap="round" />
    <X d="M16 6 H48 V26 C48 38 41 44 32 44 C23 44 16 38 16 26 Z" f="url(#pl3-gold)" s="#8a5a08" e="#fff3b0" />
    <path d="M22 12 V26 C22 32 25 36 29 38" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="2.5" strokeLinecap="round" />
    <X d="M28 44 H36 V52 H28 Z" f="url(#pl3-gold)" s="#8a5a08" e="#fff3b0" n={2} />
    <X d="M18 52 H46 V59 H18 Z" f="url(#pl3-blue)" n={2.5} />
  </Svg>
);

const ShieldIcon = () => (
  <Svg>
    <X d="M32 4 L54 12 V31 C54 46 44 55 32 60 C20 55 10 46 10 31 V12 Z" />
    <path d="M32 10 L48 16 V31 C48 42 41 49 32 53 C23 49 16 42 16 31 V16 Z" fill="#071a46" />
    <path d="M22 32 L29 39 L43 24" fill="none" stroke="#8a5a08" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 2.5)" />
    <path d="M22 32 L29 39 L43 24" fill="none" stroke="url(#pl3-gold)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const GemIcon = () => (
  <Svg>
    <X d="M18 10 H46 L58 24 L32 58 L6 24 Z" f="url(#pl3-blue)" />
    <path d="M18 10 L24 24 L32 10 L40 24 L46 10 Z" fill="url(#pl3-ice)" opacity=".9" />
    <path d="M6 24 H58 M24 24 L32 58 L40 24 M18 10 L24 24 M46 10 L40 24 M32 10 V24" fill="none" stroke="#ffffff" strokeOpacity=".7" strokeWidth="1.3" strokeLinejoin="round" />
  </Svg>
);

const CrownIcon = () => (
  <Svg>
    <X d="M7 46 L11 16 L23 30 L32 10 L41 30 L53 16 L57 46 Z" f="url(#pl3-gold)" s="#8a5a08" e="#fff3b0" />
    <X d="M7 49 H57 V57 H7 Z" f="url(#pl3-blue)" n={2.5} />
    <circle cx="32" cy="38" r="4.5" fill="url(#pl3-sb)" stroke="#a8dcff" strokeWidth=".8" />
    <circle cx="18" cy="40" r="3" fill="url(#pl3-sb)" />
    <circle cx="46" cy="40" r="3" fill="url(#pl3-sb)" />
  </Svg>
);

/*
  Set `entry` per level ONLY after it is confirmed against BRIDDER's official
  contract configuration (e.g. entry: "100 USDT"). `null` shows "--".
  If BRIDDER uses fewer than 12 levels, delete the extra rows.
*/
const LEVELS = [
  { Icon: LayersIcon, entry: null }, { Icon: CubeIcon, entry: null }, { Icon: BarsIcon, entry: null }, { Icon: DatabaseIcon, entry: null },
  { Icon: ShareIcon, entry: null }, { Icon: LayersGoldIcon, entry: null }, { Icon: GrowthIcon, entry: null }, { Icon: TargetIcon, entry: null },
  { Icon: TrophyIcon, entry: null }, { Icon: ShieldIcon, entry: null }, { Icon: GemIcon, entry: null }, { Icon: CrownIcon, entry: null },
];

function useInView(threshold = 0.08) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold, rootMargin: "0px 0px -5% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

export default function Clubs() {
  const [ref, seen] = useInView();
  return (
    <>
      <style>{`
        .clubs-section{--cl-cyan:var(--cyan,#19d3ff);position:relative;padding:clamp(56px,8vw,100px) 0 clamp(90px,11vw,150px);background:radial-gradient(ellipse 60% 40% at 15% 0%,#0a3a8f40,transparent 70%),radial-gradient(ellipse 70% 30% at 50% 100%,#0b4fd155,transparent 70%),#02060f;overflow:hidden;color:#fff}
        .clubs-section .pl-wrap{position:relative;z-index:2}
        .pl-wave{position:absolute;z-index:0;left:-15%;right:-15%;bottom:-170px;height:300px;border-radius:50%;border-top:2px solid #2aa5ff99;background:radial-gradient(ellipse at 50% 0,#1b7bff55,transparent 60%);animation:pl-wave 7s ease-in-out infinite;pointer-events:none}
        .pl-wave.w2{bottom:-200px;left:-5%;right:-30%;border-top-color:#19d3ff55;animation-delay:-3s}
        @keyframes pl-wave{50%{opacity:.5;transform:translateY(8px)}}

        .pl-rv{opacity:0;transform:translateY(26px) scale(.98);transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .7s cubic-bezier(.2,.7,.2,1);transition-delay:calc(var(--i,0)*70ms)}
        .pl-on .pl-rv{opacity:1;transform:none}

        .pl-tag{display:flex;align-items:center;gap:14px;font-weight:600;font-size:clamp(12px,1.2vw,14px);letter-spacing:.2em;color:#cfe6ff}
        .pl-wrap h2{margin:clamp(10px,1.6vw,16px) 0 0;font-size:clamp(34px,6vw,72px);line-height:1.04;letter-spacing:-.035em;font-weight:800;color:#fff}
        .pl-wrap h2 em{font-style:normal;color:var(--gold,#ffb800)}
        .pl-lead{max-width:760px;margin:clamp(12px,1.6vw,18px) 0 clamp(26px,3.5vw,40px);padding-left:16px;border-left:3px solid var(--pl-cyan);color:#e2eeff;font-size:clamp(12.5px,1.3vw,15px);line-height:1.65}

        /* 3D cards */
        .pl-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(14px,1.7vw,24px);perspective:1400px}
        .pl-card{position:relative;padding:1.5px;border-radius:16px;background:linear-gradient(150deg,#7fd4ff,#1b6bff 40%,#1359d6 70%,#4a9bff);box-shadow:0 4px 0 #0a2a73,0 8px 0 #06163f,0 16px 18px -8px #000;transform-style:preserve-3d;transition:transform .35s ease,box-shadow .35s ease}
        .pl-in{position:relative;height:100%;border-radius:14.5px;padding:clamp(14px,1.5vw,18px);background:linear-gradient(160deg,#143f94 0%,#0a2258 55%,#061237 100%);box-shadow:inset 0 2px 0 #7fd4ff55,inset 0 -3px 0 #02081f;overflow:hidden}
        .pl-in:after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(115deg,transparent 35%,#ffffff1f 50%,transparent 65%);transform:translateX(-120%);transition:transform .9s ease;pointer-events:none}
        @media (hover:hover){.pl-on .pl-card.pl-rv:hover{transform:translateY(-6px) rotateX(5deg) rotateY(-5deg);box-shadow:0 6px 0 #0a2a73,0 11px 0 #06163f,0 24px 24px -10px #000}.pl-card:hover .pl-in:after{transform:translateX(120%)}.pl-card:hover .pl-ico svg{transform:translateY(-3px) scale(1.08)}}

        .pl-tab{position:absolute;top:0;left:clamp(10px,1.4vw,16px);display:flex;align-items:stretch;height:28px;font-weight:800;font-size:clamp(10px,1vw,12px);letter-spacing:.03em}
        .pl-tab span{display:flex;align-items:center;padding:0 clamp(10px,1.2vw,16px) 0 clamp(12px,1.4vw,18px);background:linear-gradient(90deg,#0b2a73,#103a95);clip-path:polygon(10px 0,100% 0,100% 100%,0 100%,0 10px);color:#fff}
        .pl-tab b{display:flex;align-items:center;padding:0 clamp(10px,1.2vw,16px) 0 clamp(12px,1.3vw,16px);margin-left:-8px;background:linear-gradient(90deg,#1b8bff,#19d3ff);clip-path:polygon(10px 0,100% 0,calc(100% - 9px) 100%,0 100%);font-size:clamp(14px,1.5vw,18px);color:#fff}

        .pl-body{display:grid;grid-template-columns:clamp(68px,7vw,90px) 1fr;gap:clamp(10px,1.2vw,14px);align-items:center;margin-top:36px}
        .pl-ico{position:relative;height:clamp(64px,6.4vw,78px);display:grid;place-items:center}
        .pl-ico svg{position:relative;z-index:2;width:clamp(40px,4.2vw,54px);height:auto;aspect-ratio:1;animation:pl-bob 4s ease-in-out infinite;animation-delay:calc(var(--i,0)*-.35s);transition:transform .35s ease}
        @keyframes pl-bob{0%,100%{transform:translateY(-2px)}50%{transform:translateY(-7px)}}
        .pl-plat{position:absolute;z-index:1;left:50%;bottom:0;width:88%;height:24%;transform:translateX(-50%);border-radius:50%;background:radial-gradient(ellipse,#2a7bff 0,#0d3a9e 60%,#061a4d 100%);border:1.5px solid #4a9bff;box-shadow:0 3px 0 #040f2e}

        .pl-info{padding-left:clamp(10px,1.2vw,14px);border-left:1px solid #2f7bff55;min-width:0}
        .pl-info h3{margin:0 0 7px;font-size:clamp(13.5px,1.35vw,17px);font-weight:800;letter-spacing:.01em;line-height:1.15;color:#fff;text-transform:uppercase}
        .pl-info p{display:flex;align-items:center;gap:7px;margin:0;color:#d4e4ff;font-size:clamp(11px,1.05vw,12.5px)}
        .pl-info p i{flex:none;width:7px;height:7px;border-radius:50%;background:#22e36b;animation:pl-dot 2s ease-in-out infinite}
        @keyframes pl-dot{50%{opacity:.35;transform:scale(.8)}}

        .pl-entry{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:clamp(12px,1.4vw,16px);padding:clamp(8px,.9vw,10px) clamp(12px,1.3vw,16px);border:1px solid #2aa5ff55;border-radius:99px;background:#041030;box-shadow:inset 0 2px 4px #000a,0 1px 0 #2a7bff55;font-weight:700;font-size:clamp(10.5px,1vw,12.5px);letter-spacing:.02em;color:#fff;text-transform:uppercase}
        .pl-entry b{font-weight:800}
        .pl-cfg{display:flex;align-items:center;gap:6px;padding-left:clamp(10px,1.2vw,14px);border-left:1px solid #2f7bff66;font-size:clamp(9px,.9vw,11px);color:#e6f0ff;white-space:nowrap}
        .pl-cfg svg{color:#bfe9ff}

        .pl-foot{margin:clamp(20px,2.4vw,28px) 0 0;color:#7f93b8;font-size:clamp(10.5px,1.1vw,12px);line-height:1.7}

        @media (max-width:1099px){.pl-grid{grid-template-columns:repeat(3,1fr)}}
        @media (max-width:819px){.pl-grid{grid-template-columns:repeat(2,1fr)}}
        @media (max-width:539px){.pl-grid{grid-template-columns:1fr;max-width:420px;margin:0 auto}.pl-tag i{display:none}}
        @media (prefers-reduced-motion:reduce){
          .clubs-section *,.clubs-section *:before,.clubs-section *:after{animation:none!important;transition:none!important}
          .pl-rv{opacity:1;transform:none}
        }
      `}</style>

      <Defs />

      <section className={`clubs-section ${seen ? "pl-on" : ""}`} id="clubs" ref={ref}>
        <span className="pl-wave" aria-hidden="true" /><span className="pl-wave w2" aria-hidden="true" />
        <div className="container pl-wrap">
          <h2 className="pl-rv" style={{ "--i": 1 }}>Explore The <em>Club Levels </em></h2>
          <p className="pl-lead pl-rv" style={{ "--i": 2 }}>The reference structure uses a 12-level club system. These clubs are a visual framework only, confirm whether BRIDDER uses all 12 levels and publish the actual entry amounts from its official contract configuration.</p>

          <div className="pl-grid">
            {LEVELS.map(({ Icon, entry }, i) => {
              const level = i + 1;
              const num = String(level).padStart(2, "0");
              const title = `Standard Club ${level}`;
              return (
                <article className="pl-card pl-rv" style={{ "--i": i + 3 }} key={num}>
                  <div className="pl-in">
                    <div className="pl-tab"><span>STANDARD CLUB</span><b>{num}</b></div>
                    <div className="pl-body">
                      <div className="pl-ico" style={{ "--i": i }}><span className="pl-plat" /><Icon /></div>
                      <div className="pl-info">
                        <h3>{title}</h3>
                        <p><i />Based on the contract</p>
                      </div>
                    </div>
                    <div className="pl-entry">
                      <span>Entry : <b>{entry ?? "--"}</b></span>
                      <span className="pl-cfg"><Settings size={14} />Configurable</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* <p className="pl-foot pl-rv" style={{ "--i": 16 }}>No club levels, entry prices, payout multipliers or projected earnings are claimed without verified configuration.</p> */}
        </div>
      </section>
    </>
  );
}