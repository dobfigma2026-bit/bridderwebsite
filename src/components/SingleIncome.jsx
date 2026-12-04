import { useEffect, useRef, useState } from "react";
import { Check, RefreshCw, ShieldCheck, X } from "lucide-react";

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold, rootMargin: "0px 0px -6% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

const EXCLUDED = ["Staking income", "Referral commissions", "Rank / level bonuses", "Trading or mining income"];

export default function SingleIncome() {
  const [ref, seen] = useInView();
  /* mouse-follow 3D tilt on the main bar (desktop only; touch ignores it) */
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--ry", `${x * 26}deg`);
    e.currentTarget.style.setProperty("--rx", `${-y * 18}deg`);
  };
  const onLeave = (e) => { e.currentTarget.style.setProperty("--ry", "0deg"); e.currentTarget.style.setProperty("--rx", "0deg"); };
  return (
    <>
      <style>{`
        .si-section{--si-gold:var(--gold,#ffc21a);--si-cyan:var(--cyan,#19d3ff);position:relative;padding:clamp(60px,8vw,100px) 0 clamp(70px,9vw,120px);background:radial-gradient(ellipse 50% 60% at 85% 40%,#0a3a8f40,transparent 70%),radial-gradient(ellipse 40% 50% at 0% 100%,#0b4fd130,transparent 70%),#030816;overflow:hidden;color:#fff}
        .si-waves{position:absolute;z-index:0;left:0;bottom:0;width:78%;height:clamp(120px,17vw,230px);pointer-events:none;-webkit-mask-image:linear-gradient(90deg,transparent,#000 25%,#000 70%,transparent);mask-image:linear-gradient(90deg,transparent,#000 25%,#000 70%,transparent)}
        .si-waves path{fill:none;stroke-width:2.2;stroke-linecap:round}
        .si-waves .b{stroke:#1b8bff;stroke-opacity:.55;filter:drop-shadow(0 0 6px #1b8bff)}
        .si-waves .g{stroke:var(--si-gold);stroke-opacity:.5;filter:drop-shadow(0 0 6px #ffb400)}
        .si-waves .run{stroke-opacity:1;stroke:#fff;stroke-dasharray:90 1400;animation:si-run 7s linear infinite}
        .si-waves .run.g2{stroke:#ffe08a;animation-delay:-3s;animation-duration:9s}
        @keyframes si-run{from{stroke-dashoffset:1490}to{stroke-dashoffset:0}}

        .si-layout{position:relative;z-index:2;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);align-items:center;gap:clamp(30px,5vw,80px)}
        .si-rv{opacity:0;transform:translateY(26px);transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1);transition-delay:calc(var(--i,0)*120ms)}
        .si-on .si-rv{opacity:1;transform:none}

        .si-tag{display:flex;align-items:center;gap:14px;font:600 clamp(11px,1.2vw,14px) var(--mono,ui-monospace,monospace);letter-spacing:.06em;color:#dbe8ff}
        .si-tag b{display:grid;place-items:center;min-width:52px;height:32px;padding:0 10px;border:1.5px solid var(--si-gold);border-radius:99px;background:#3a2a0e66;color:var(--si-gold);font:800 clamp(14px,1.4vw,17px) system-ui,sans-serif;box-shadow:0 0 14px #ffc21a44}
        .si-tag i{flex:0 1 150px;height:1.5px;background:linear-gradient(90deg,var(--si-cyan),transparent);position:relative;overflow:hidden}
        .si-tag i:after{content:"";position:absolute;top:0;bottom:0;width:30px;background:#fff;filter:blur(3px);animation:si-line 3s ease-in-out infinite}
        @keyframes si-line{0%{left:-30px}100%{left:150px}}
        .si-layout h2{margin:clamp(20px,3vw,34px) 0 clamp(18px,2.4vw,28px);font-size:clamp(36px,5.8vw,82px);line-height:1.04;letter-spacing:-.035em;font-weight:800;color:#fff}
        .si-layout h2 em{display:block;font-style:normal;color:var(--si-gold)}
        .si-lead{max-width:520px;margin:0;padding-left:16px;border-left:3px solid var(--si-gold);box-shadow:-6px 0 14px -8px var(--si-gold);color:#e2eeff;font-size:clamp(13px,1.35vw,17px);line-height:1.6}

        .si-panel{--cut:polygon(46px 0,calc(100% - 26px) 0,100% 26px,100% calc(100% - 26px),calc(100% - 26px) 100%,26px 100%,0 calc(100% - 26px),0 46px);position:relative;filter:drop-shadow(0 0 22px #0a78ff55)}
        .si-border{padding:1.5px;clip-path:var(--cut);background:linear-gradient(135deg,var(--si-gold) 0,#1b8bff 14%,#2fc4ff 50%,#1b8bff 86%,var(--si-gold) 100%)}
        .si-in{position:relative;clip-path:var(--cut);padding:clamp(18px,2.4vw,30px) clamp(18px,2.6vw,36px) clamp(18px,2.2vw,28px);background:radial-gradient(ellipse at 30% 0%,#0f3685 0%,#0a2258 45%,#061237 100%);overflow:hidden}
        .si-in:before{content:"";position:absolute;top:0;left:20%;width:34%;height:3px;border-radius:3px;background:#7fe0ff;box-shadow:0 0 18px 3px #3fc8ff;animation:si-sweep 6s ease-in-out infinite}
        @keyframes si-sweep{0%,100%{left:14%}50%{left:52%}}

        .si-top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:clamp(14px,1.8vw,20px);border-bottom:1px solid #2a7bd566;font:600 clamp(10px,1.1vw,14px) var(--mono,ui-monospace,monospace);letter-spacing:.04em;color:#e8f1ff}
        .si-pill{display:inline-flex;align-items:center;gap:9px;padding:clamp(6px,.8vw,9px) clamp(10px,1.2vw,16px);border:1px solid #19d3ff88;border-radius:99px;background:#04163a99;white-space:nowrap;box-shadow:0 0 12px #19b4ff33}
        .si-pill i{width:10px;height:10px;border-radius:50%;background:#22e36b;box-shadow:0 0 10px #22e36b;animation:si-dot 2s ease-in-out infinite}
        @keyframes si-dot{50%{opacity:.4;transform:scale(.8)}}

        .si-main{position:relative;display:flex;align-items:center;gap:clamp(12px,1.8vw,22px);height:clamp(80px,9vw,122px);margin:clamp(18px,2.2vw,28px) 0 clamp(18px,2.2vw,26px) clamp(16px,2.2vw,30px);padding-right:clamp(14px,2vw,26px);border:1.5px solid #f0b232;border-radius:clamp(26px,3.4vw,44px);background:linear-gradient(180deg,#6a4c14cc 0,#2c2410d9 7%,#0d2250d9 48%,#07173bf2 100%);box-shadow:inset 0 2px 0 #ffe9a888,inset 0 -4px 10px #00000077,inset 0 0 26px #ffb40018,0 5px 0 #5b3f0c,0 7px 0 #2a1c05,0 18px 30px -6px #000000cc,0 0 28px #ffb40044;animation:si-gold 4s ease-in-out infinite}
        @keyframes si-gold{50%{box-shadow:inset 0 2px 0 #fff1c2aa,inset 0 -4px 10px #00000077,inset 0 0 30px #ffb40030,0 5px 0 #5b3f0c,0 7px 0 #2a1c05,0 18px 30px -6px #000000cc,0 0 42px #ffb40077}}
        .si-shine{position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none;z-index:0}
        .si-shine:before{content:"";position:absolute;top:0;bottom:0;width:22%;left:-30%;background:linear-gradient(105deg,transparent,#ffffff38,transparent);transform:skewX(-18deg);animation:si-shine 5.5s ease-in-out infinite}
        .si-shine:after{content:"";position:absolute;left:6%;right:6%;top:3px;height:38%;border-radius:99px 99px 60% 60%/99px 99px 30% 30%;background:linear-gradient(180deg,#ffffff1c,transparent)}
        @keyframes si-shine{0%,55%{left:-30%}100%{left:130%}}

        .si-stack{position:relative;z-index:2;flex:none;height:100%;aspect-ratio:1;margin-left:calc(clamp(16px,2.2vw,30px)*-1);perspective:560px}
        .si-tilt,.si-sway{position:relative;width:100%;height:100%;transform-style:preserve-3d}
        .si-tilt{transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .25s ease-out}
        .si-sway{animation:si-sway 7s ease-in-out infinite}
        @keyframes si-sway{0%,100%{transform:translateY(-2px) rotateX(7deg) rotateY(-16deg)}50%{transform:translateY(-8px) rotateX(-5deg) rotateY(14deg)}}
        .si-layer{position:absolute;inset:0;border-radius:clamp(16px,2.2vw,28px);border:1.5px solid #e7a92aaa;background:linear-gradient(145deg,#5a3d0f,#1f1506);box-shadow:inset 0 0 14px #ffc21a30,0 0 12px #ffb40033}
        .si-layer.l3{transform:translateZ(-34px) translateX(-13%);opacity:.45}
        .si-layer.l2{transform:translateZ(-17px) translateX(-6.5%);opacity:.75}
        .si-ico{position:absolute;inset:0;display:grid;place-items:center;transform-style:preserve-3d;border:1.5px solid #ffd35e;border-radius:clamp(16px,2.2vw,28px);background:linear-gradient(150deg,#a8721a 0,#5a3b0b 38%,#2b1a06 100%);color:#ffd23a;box-shadow:inset 0 2px 0 #fff0b0aa,inset 0 -10px 16px #00000077,inset 0 0 22px #ffc21a55,0 1px 0 #b8801a,0 2px 0 #a06f14,0 3px 0 #8a5d10,0 4px 0 #744c0c,0 5px 0 #5d3b08,0 6px 0 #4a2f06,0 0 26px #ffb400aa}
        .si-ico:before{content:"";position:absolute;inset:3px 3px 48% 3px;border-radius:inherit;background:linear-gradient(160deg,#ffffff55,#ffffff08 70%);pointer-events:none}
        .si-ico:after{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(circle at 25% 20%,#ffe9a855,transparent 55%);pointer-events:none}
        .si-ico svg{position:relative;width:52%;height:52%;filter:drop-shadow(0 2px 0 #7a4b00) drop-shadow(0 0 10px #ffc21a);animation:si-spin 9s linear infinite}
        @keyframes si-spin{from{transform:translateZ(22px) rotate(0)}to{transform:translateZ(22px) rotate(360deg)}}
        .si-floor{position:absolute;left:8%;right:8%;bottom:-14px;height:14px;border-radius:50%;background:radial-gradient(ellipse,#000000cc,transparent 70%);filter:blur(4px);animation:si-floor 7s ease-in-out infinite}
        @keyframes si-floor{50%{transform:scale(.8);opacity:.6}}

        .si-copy{position:relative;z-index:1;min-width:0}
        .si-copy small{display:block;margin-bottom:6px;font:500 clamp(9.5px,1.1vw,14px) var(--mono,ui-monospace,monospace);letter-spacing:.08em;color:#a9c2ea}
        .si-copy strong{display:block;font-size:clamp(18px,2.5vw,34px);font-weight:800;letter-spacing:-.02em;line-height:1.1;text-shadow:0 2px 0 #000000aa,0 4px 10px #00000066,0 0 22px #ffffff1c}

        .si-coinwrap{position:relative;z-index:1;flex:none;margin-left:auto;perspective:420px}
        .si-check{position:relative;display:grid;place-items:center;width:clamp(36px,4.4vw,60px);aspect-ratio:1;border-radius:50%;color:#3a2300;background:radial-gradient(circle at 32% 26%,#fffbe0 0,#ffe27a 20%,#ffc21a 55%,#c27800 100%);box-shadow:inset -4px -6px 10px #7a4a0077,inset 3px 4px 6px #ffffffaa,0 1px 0 #b57400,0 2px 0 #a06500,0 3px 0 #8a5500,0 4px 0 #704300,0 5px 0 #5a3500,0 12px 18px #000000aa,0 0 24px #ffb400aa;animation:si-coin 5s ease-in-out infinite}
        @keyframes si-coin{0%,100%{transform:rotateY(-24deg) rotateX(6deg)}50%{transform:rotateY(24deg) rotateX(-4deg)}}
        .si-check:before{content:"";position:absolute;inset:14%;border-radius:50%;border:1.5px solid #b87a0a88;box-shadow:inset 0 1px 2px #fff8}
        .si-check svg{position:relative;width:54%;height:54%;stroke-width:3.4;filter:drop-shadow(0 1px 0 #fff9)}
        .si-coinwrap:after{content:"";position:absolute;inset:0;border-radius:50%;border:1.5px solid var(--si-gold);animation:si-ping 2.6s ease-out infinite;pointer-events:none}
        @keyframes si-ping{0%{transform:scale(1);opacity:.8}100%{transform:scale(1.7);opacity:0}}

        .si-no{display:grid;grid-template-columns:1fr 1fr;gap:clamp(12px,1.8vw,20px) clamp(14px,2vw,28px);padding:clamp(16px,2vw,24px) clamp(6px,1vw,14px);border-top:1px solid #2a7bd544;border-bottom:1px solid #2a7bd566}
        .si-no span{display:flex;align-items:center;gap:clamp(8px,1vw,14px);font-size:clamp(12px,1.35vw,18px);color:#e6f0ff;opacity:0;transform:translateX(-10px);transition:opacity .6s ease,transform .6s ease;transition-delay:calc(var(--k)*110ms + 900ms)}
        .si-on .si-no span{opacity:1;transform:none}
        .si-no svg{flex:none;color:#ff5a5f;stroke-width:3;filter:drop-shadow(0 0 6px #ff5a5f88);width:clamp(14px,1.6vw,20px);height:auto;aspect-ratio:1}

        .si-foot{display:flex;align-items:center;gap:clamp(10px,1.4vw,18px);margin-top:clamp(14px,1.8vw,22px);padding:clamp(11px,1.4vw,18px) clamp(14px,1.8vw,24px);border:1.5px solid #19d3ff88;border-radius:99px;background:#04163a99;font-size:clamp(12px,1.35vw,18px);color:#f2f7ff;box-shadow:inset 0 0 18px #19b4ff18}
        .si-foot svg{flex:none;color:var(--si-cyan);width:clamp(20px,2.2vw,30px);height:auto;aspect-ratio:1;filter:drop-shadow(0 0 8px var(--si-cyan));animation:si-glow 3s ease-in-out infinite}
        @keyframes si-glow{50%{filter:drop-shadow(0 0 14px var(--si-cyan)) brightness(1.3)}}

        @media (max-width:959px){.si-layout{grid-template-columns:1fr}.si-lead{max-width:640px}}
        @media (max-width:420px){.si-no{grid-template-columns:1fr}.si-foot{border-radius:22px}.si-panel{--cut:polygon(30px 0,calc(100% - 16px) 0,100% 16px,100% calc(100% - 16px),calc(100% - 16px) 100%,16px 100%,0 calc(100% - 16px),0 30px)}}
        @media (prefers-reduced-motion:reduce){
          .si-section *,.si-section *:before,.si-section *:after{animation:none!important;transition:none!important}
          .si-rv,.si-no span{opacity:1;transform:none}
        }
      `}</style>

      <section className={`si-section ${seen ? "si-on" : ""}`} id="income" ref={ref}>
        <svg className="si-waves" viewBox="0 0 1000 230" preserveAspectRatio="none" aria-hidden="true">
          <path className="b" d="M0 120 C 200 90, 380 150, 600 160 S 900 150, 1000 130" />
          <path className="run" d="M0 120 C 200 90, 380 150, 600 160 S 900 150, 1000 130" />
          <path className="g" d="M0 175 C 250 115, 500 175, 750 195 S 950 195, 1000 190" />
          <path className="run g2" d="M0 175 C 250 115, 500 175, 750 195 S 950 195, 1000 190" />
        </svg>

        <div className="container si-layout">
          <div>
            <h2 className="si-rv" style={{ "--i": 1 }}>Auto Club<em>And only Auto Club</em></h2>
            <p className="si-lead si-rv" style={{ "--i": 2 }}>BRIDDER is not presented as a multi-income platform. Its website, dashboard and official communication should all describe the same single earning mechanism.</p>
          </div>

          <div className="si-panel si-rv" style={{ "--i": 3 }}>
            <div className="si-border"><div className="si-in">
              <div className="si-top"><span>BRIDDER INCOME MODEL</span><span className="si-pill"><i />SINGLE SOURCE</span></div>

              <div className="si-main" onMouseMove={onMove} onMouseLeave={onLeave}>
                <span className="si-shine" />
                <div className="si-stack">
                  <div className="si-tilt"><div className="si-sway">
                    <span className="si-layer l3" /><span className="si-layer l2" />
                    <div className="si-ico"><RefreshCw strokeWidth={2.4} /></div>
                  </div></div>
                  <span className="si-floor" />
                </div>
                <div className="si-copy"><small>ONLY EARNING MECHANISM</small><strong>Auto Club Income</strong></div>
                <span className="si-coinwrap"><span className="si-check"><Check /></span></span>
              </div>

              <div className="si-no">
                {EXCLUDED.map((t, k) => (<span key={t} style={{ "--k": k }}><X />{t}</span>))}
              </div>

              <div className="si-foot"><ShieldCheck />All club activity must follow verified contract rules.</div>
            </div></div>
          </div>
        </div>
      </section>
    </>
  );
}