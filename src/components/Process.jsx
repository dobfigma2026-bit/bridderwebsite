import { Fragment, useEffect, useRef, useState } from "react";
import { Info, Network, RefreshCw, Wallet } from "lucide-react";
import walletOrb from "../Images/Wallet (2).png";
import hierarchyOrb from "../Images/Hierarchy Orb.png";
import refreshOrb from "../Images/Refresh Orb.png";

function useInView(threshold = 0.12) {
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

/* flowing dotted energy waves behind the orb */
function Waves() {
  const L = (i) => `M0 ${52 + i * 7} C 46 ${34 + i * 10}, 84 ${98 + i * 3}, 138 ${96 + i * 3}`;
  const R = (i) => `M162 ${96 + i * 3} C 214 ${98 + i * 3}, 246 ${40 + i * 9}, 300 ${30 + i * 8}`;
  return (
    <svg className="pr-waves" viewBox="0 0 300 130" preserveAspectRatio="none" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (<Fragment key={i}>
        <path className="pw" style={{ strokeWidth: 1.6 + (i % 3), animationDelay: `${i * -0.4}s` }} d={L(i)} />
        <path className="pw pw2" style={{ strokeWidth: 1.6 + (i % 3), animationDelay: `${i * -0.5}s` }} d={R(i)} />
      </Fragment>))}
    </svg>
  );
}

function Chevrons() {
  return (
    <svg className="pr-chev" viewBox="0 0 30 28" aria-hidden="true">
      <path d="M3 3l10 11L3 25" /><path d="M16 3l10 11-10 11" />
    </svg>
  );
}

const STEPS = [
  { step: "STEP 01", name: "ACCESS", title: "Connect your wallet", Icon: Wallet, img: walletOrb,
    text: "Connect a compatible Web3 wallet to access the automated Auto Club and start participating in the staking cycle." },
  { step: "STEP 02", name: "PARTICIPATE", title: "Enter an available club", Icon: Network, img: hierarchyOrb,
    text: "Select an active club based on the terms and join to be included in the next auto-cycle round for reward distribution." },
  { step: "STEP 03", name: "CLUB CYCLE", title: "Club cycle & re-entry", Icon: RefreshCw, img: refreshOrb,
    text: "A fully automated cycle that processes rewards and re-enters participants into the next round for continuous and compounding benefits." },
];

export default function Process() {
  const [ref, seen] = useInView();
  return (
    <>
      <style>{`
        .process-section{--pr-gold:var(--gold,#ffc21a);--pr-cyan:var(--cyan,#19d3ff);--pr-blue:#1b7bff;position:relative;padding:clamp(48px,7vw,84px) 0 clamp(72px,9vw,110px);background:radial-gradient(ellipse 60% 50% at 80% 0%,#0a3a8f55,transparent 70%),radial-gradient(ellipse 70% 40% at 50% 100%,#0b4fd140,transparent 70%),#02060f;overflow:hidden;color:#fff}
        .process-section .section-inner{position:relative;z-index:2}
        .pr-arc{position:absolute;z-index:0;top:-70%;right:-12%;width:min(1150px,140vw);aspect-ratio:1;border-radius:50%;border:2px solid #5ab4ff88;box-shadow:0 0 70px #1b7bff66,inset 0 0 90px #1b7bff44;-webkit-mask-image:radial-gradient(circle at 30% 75%,#000 0,transparent 55%);mask-image:radial-gradient(circle at 30% 75%,#000 0,transparent 55%);animation:pr-arc 8s ease-in-out infinite;pointer-events:none}
        .pr-arc.a2{top:-62%;right:-4%;width:min(1000px,125vw);border-width:6px;border-color:#3d9bff55;filter:blur(3px);animation-delay:-3s}
        @keyframes pr-arc{50%{opacity:.55;transform:scale(1.02)}}

        .pr-rv{opacity:0;transform:translateY(28px);transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1);transition-delay:calc(var(--i,0)*130ms)}
        .pr-on .pr-rv{opacity:1;transform:none}

        .pr-tag{display:flex;align-items:center;gap:12px;font-weight:700;font-size:clamp(13px,1.3vw,15px);letter-spacing:.04em;color:#cfe6ff}
        .pr-tag:before{content:"";width:20px;height:20px;background:linear-gradient(135deg,#35a8ff,#1b6bff);box-shadow:0 0 16px #1b7bffaa}
        .pr-head{display:flex;justify-content:space-between;align-items:flex-start;gap:clamp(20px,4vw,48px);margin:clamp(14px,2vw,22px) 0 clamp(36px,5vw,64px)}
        .pr-head h2{margin:0;font-size:clamp(36px,6.2vw,76px);line-height:1.02;letter-spacing:-.035em;font-weight:800;color:#fff}
        .pr-head h2 .hy{color:var(--pr-cyan)}
        .pr-head h2 em{display:block;font-style:normal;color:var(--pr-gold)}
        .pr-head h2:after{content:"";display:block;width:clamp(70px,8vw,116px);height:3px;margin-top:clamp(14px,2vw,22px);border-radius:3px;background:linear-gradient(90deg,var(--pr-cyan),transparent);box-shadow:0 0 14px var(--pr-cyan)}
        .pr-lead{max-width:min(690px,100%);margin:clamp(6px,1.4vw,18px) 0 0;padding-left:18px;border-left:2px solid var(--pr-cyan);box-shadow:-6px 0 14px -8px var(--pr-cyan);color:#e6f0ff;font-size:clamp(13px,1.35vw,16px);line-height:1.65}

        .pr-grid{display:grid;grid-template-columns:1fr auto 1fr auto 1fr;align-items:stretch}
        .pr-cell{position:relative;filter:drop-shadow(0 0 16px #0a78ff66)}
        .pr-cell:after{content:"";position:absolute;left:8%;right:8%;bottom:-30px;height:34px;background:radial-gradient(ellipse at 50% 0,#19b4ff88,transparent 70%);filter:blur(8px);z-index:-1;animation:pr-glow 4s ease-in-out infinite}
        @keyframes pr-glow{50%{opacity:.5}}
        .pr-card{--cut:polygon(30px 0,calc(100% - 18px) 0,100% 18px,100% calc(100% - 34px),calc(100% - 34px) 100%,16px 100%,0 calc(100% - 16px),0 30px);height:100%;padding:1.5px;clip-path:var(--cut);background:linear-gradient(160deg,#4cc6ff,#1b6bff 35%,#134cc7 65%,#33b6ff)}
        .pr-in{position:relative;height:100%;clip-path:var(--cut);padding:clamp(18px,2vw,24px) clamp(20px,2.4vw,30px) clamp(26px,3vw,34px);background:radial-gradient(ellipse at 50% 38%,#0f3a8e 0%,#0a2159 45%,#061338 100%);overflow:hidden}
        .pr-in:before{content:"";position:absolute;top:0;left:20%;width:34%;height:3px;background:#7fe0ff;box-shadow:0 0 18px 3px #3fc8ff;border-radius:3px;animation:pr-sweep 6s ease-in-out infinite}
        @keyframes pr-sweep{0%,100%{left:12%}50%{left:54%}}
        .pr-in:after{content:"";position:absolute;left:24%;right:24%;bottom:0;height:5px;background:#19d3ff;box-shadow:0 0 22px 4px #19b4ff;border-radius:5px 5px 0 0}

        .pr-top{position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between}
        .pr-label{display:inline-flex;align-items:center;gap:10px;padding:8px 22px 8px 26px;font-weight:700;font-size:clamp(11px,1.15vw,13.5px);letter-spacing:.02em;color:#fff;background:linear-gradient(90deg,#1565d8cc,#0b2a73aa 80%,transparent);clip-path:polygon(12px 0,100% 0,100% 100%,12px 100%,0 50%);border-left:0;margin-left:-6px}
        .pr-label b{font-weight:500;color:#8fc4ff}
        .pr-top svg{color:var(--pr-gold);filter:drop-shadow(0 0 6px #ffb80066)}

        .pr-visual{position:relative;height:clamp(200px,22vw,240px);margin-top:4px}
        .pr-waves{position:absolute;left:-4%;right:-4%;bottom:6px;width:108%;height:56%;-webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent)}
        .pw{fill:none;stroke:#2fc2ff;stroke-opacity:.8;stroke-linecap:round;stroke-dasharray:.1 6;animation:pr-flow 2.4s linear infinite}
        .pw2{stroke:#2a8bff}
        @keyframes pr-flow{to{stroke-dashoffset:-30}}

        .pr-art{position:absolute;left:50%;bottom:0;width:clamp(170px,64%,236px);aspect-ratio:1342/1172;transform:translateX(-50%) scale(.82);opacity:0;transition:transform 1s cubic-bezier(.2,.8,.2,1),opacity .8s ease;transition-delay:calc(var(--i,0)*130ms + 250ms);z-index:2}
        .pr-on .pr-art{transform:translateX(-50%) scale(1);opacity:1}
        .pr-img{position:relative;z-index:2;display:block;width:100%;height:auto;user-select:none;-webkit-user-drag:none;animation:pr-bob 5s ease-in-out infinite;transition:filter .4s ease;filter:drop-shadow(0 10px 22px #0a6bff66)}
        @keyframes pr-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        .pr-halo{position:absolute;z-index:0;left:50%;top:48%;width:92%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,#1b8bff66 0,#1b7bff22 45%,transparent 70%);animation:pr-halo 4s ease-in-out infinite}
        @keyframes pr-halo{50%{opacity:.55;transform:translate(-50%,-50%) scale(1.12)}}
        .pr-wave1,.pr-wave2{position:absolute;z-index:1;left:50%;bottom:9%;width:78%;height:18%;border:1.5px solid #36cfff;border-radius:50%;transform:translateX(-50%) scale(.7);opacity:0;animation:pr-ping 3.2s ease-out infinite}
        .pr-wave2{animation-delay:1.6s}
        @keyframes pr-ping{0%{transform:translateX(-50%) scale(.7);opacity:.85}100%{transform:translateX(-50%) scale(1.45);opacity:0}}
        @media (hover:hover){.pr-cell:hover .pr-img{filter:drop-shadow(0 10px 26px #19b4ffaa) brightness(1.1)}}

        .pr-in h3{position:relative;z-index:2;margin:clamp(14px,2vw,20px) 0 10px;font-size:clamp(19px,2vw,25px);font-weight:700;line-height:1.2;color:#fff}
        .pr-in p{position:relative;z-index:2;margin:0;max-width:34ch;color:#e3eeff;font-size:clamp(13px,1.2vw,15px);line-height:1.6}

        .pr-arrow{align-self:center;display:grid;place-items:center;margin:0 clamp(6px,1.2vw,16px)}
        .pr-chev{width:clamp(26px,2.6vw,38px);fill:none;stroke:var(--pr-cyan);stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 8px var(--pr-cyan))}
        .pr-chev path{animation:pr-chev 1.6s ease-in-out infinite}
        .pr-chev path:last-child{animation-delay:.25s}
        @keyframes pr-chev{0%,100%{opacity:.35;transform:translateX(-3px)}50%{opacity:1;transform:translateX(3px)}}

        .pr-note{display:flex;gap:10px;align-items:flex-start;margin-top:clamp(34px,4vw,48px);color:#8fa6cc;font-size:clamp(11px,1.15vw,12px);line-height:1.7}
        .pr-note svg{color:var(--pr-gold);flex:0 0 auto;margin-top:1px}

        @media (max-width:959px){
          .pr-head{flex-direction:column}
          .pr-grid{grid-template-columns:1fr;max-width:600px;margin:0 auto}
          .pr-arrow{margin:18px auto;transform:rotate(90deg)}
          .pr-chev path{animation-name:pr-chev}
          .pr-lead{margin-top:0}
        }
        @media (max-width:420px){.pr-label{padding:7px 14px 7px 20px}.pr-card{--cut:polygon(22px 0,calc(100% - 14px) 0,100% 14px,100% calc(100% - 26px),calc(100% - 26px) 100%,12px 100%,0 calc(100% - 12px),0 22px)}}
        @media (prefers-reduced-motion:reduce){
          .process-section *,.process-section *:before,.process-section *:after{animation:none!important;transition:none!important}
          .pr-rv{opacity:1;transform:none}
        }
      `}</style>

      <section className={`process-section ${seen ? "pr-on" : ""}`} id="how-it-works" ref={ref}>
        <span className="pr-arc" aria-hidden="true" /><span className="pr-arc a2" aria-hidden="true" />
        <div className="container section-inner">
          <div className="pr-head">
            <h2 className="pr-rv" style={{ "--i": 1 }}>How the Auto<span className="hy"> </span>Club<em>cycle works</em></h2>
            <p className="pr-lead pr-rv" style={{ "--i": 2 }}>A simple, automated system that runs in a continuous cycle to keep the club active and growing for long-term and consistent rewards.</p>
          </div>

          <div className="pr-grid">
            {STEPS.map(({ step, name, title, text, Icon, img }, i) => (
              <Fragment key={step}>
                <div className={`pr-cell pr-rv k-${["wallet", "network", "cycle"][i]}`} style={{ "--i": i * 2 + 3 }}>
                  <div className="pr-card"><div className="pr-in">
                    <div className="pr-top">
                      <span className="pr-label">{step} <b>/</b> {name}</span>
                      <Icon size={26} strokeWidth={1.8} />
                    </div>
                    <div className="pr-visual">
                      <Waves />
                      <div className="pr-art">
                        <span className="pr-halo" /><span className="pr-wave1" /><span className="pr-wave2" />
                        <img className="pr-img" src={img} alt="" width="1342" height="1172" loading="lazy" decoding="async" draggable="false" />
                      </div>
                    </div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div></div>
                </div>
                {i < STEPS.length - 1 && <div className="pr-arrow pr-rv" style={{ "--i": i * 2 + 4 }} aria-hidden="true"><Chevrons /></div>}
              </Fragment>
            ))}
          </div>

          <div className="pr-note pr-rv" style={{ "--i": 9 }}>
            <Info size={16} />
            <span>Illustrative process only. No fixed payout, participant count, cycle duration or return is promised by this website.</span>
          </div>
        </div>
      </section>
    </>
  );
}