import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Wallet } from "lucide-react";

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

/* ---------- 3D icons (pure SVG, no glow) ---------- */
function BoltIcon() {
  const d = "M37 4 L13 37 H29 L25 60 L51 25 H34 Z";
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="i3-bolt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3b0" />
          <stop offset=".5" stopColor="#ffc21a" />
          <stop offset="1" stopColor="#d98a00" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="60" rx="18" ry="3" fill="#0a2a73" />
      <path d={d} transform="translate(3 4)" fill="#8a5a08" />
      <path d={d} transform="translate(1.5 2)" fill="#c27800" />
      <path d={d} fill="url(#i3-bolt)" stroke="#fff3b0" strokeWidth="1" strokeLinejoin="round" />
      <path d="M36 9 L19 34 H29" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ShieldIcon() {
  const d = "M32 5 L54 13 V31 C54 46 44 55 32 60 C20 55 10 46 10 31 V13 Z";
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="i3-sh" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7fd4ff" />
          <stop offset=".5" stopColor="#1b6bff" />
          <stop offset="1" stopColor="#0a2f8f" />
        </linearGradient>
        <linearGradient id="i3-shin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a4aa6" />
          <stop offset="1" stopColor="#071a46" />
        </linearGradient>
        <linearGradient id="i3-ck" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3b0" />
          <stop offset="1" stopColor="#ffc21a" />
        </linearGradient>
      </defs>
      <path d={d} transform="translate(3 4)" fill="#051640" />
      <path d={d} transform="translate(1.5 2)" fill="#0a2a73" />
      <path d={d} fill="url(#i3-sh)" stroke="#a8dcff" strokeWidth="1" strokeLinejoin="round" />
      <path d="M32 11 L48 17 V31 C48 42 41 49 32 53 C23 49 16 42 16 31 V17 Z" fill="url(#i3-shin)" />
      <path d="M22 32 L29 39 L43 24" transform="translate(0 2.5)" fill="none" stroke="#8a5a08" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 32 L29 39 L43 24" fill="none" stroke="url(#i3-ck)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Layer({ dy, top, left, right, edge }) {
  return (
    <g transform={`translate(0 ${dy})`}>
      <path d="M6 21 L32 34 V40 L6 27 Z" fill={left} />
      <path d="M58 21 L32 34 V40 L58 27 Z" fill={right} />
      <path d="M32 8 L58 21 L32 34 L6 21 Z" fill={top} stroke={edge} strokeWidth="1" strokeLinejoin="round" />
    </g>
  );
}

function LayersIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="i3-l1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a7fe0" /><stop offset="1" stopColor="#1a3f8f" /></linearGradient>
        <linearGradient id="i3-l2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7fd4ff" /><stop offset="1" stopColor="#1b6bff" /></linearGradient>
        <linearGradient id="i3-l3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3b0" /><stop offset=".6" stopColor="#ffc21a" /><stop offset="1" stopColor="#e7a92a" /></linearGradient>
      </defs>
      <Layer dy={16} top="url(#i3-l1)" left="#0a2a73" right="#06205a" edge="#4a7fe0" />
      <Layer dy={8} top="url(#i3-l2)" left="#1450c8" right="#0d3a9e" edge="#a8dcff" />
      <Layer dy={0} top="url(#i3-l3)" left="#c27800" right="#8a5a08" edge="#fff3b0" />
    </svg>
  );
}

const FEATURES = [
  { Icon: BoltIcon, title: "Quick & Secure", text: "Fast and safe access" },
  { Icon: ShieldIcon, title: "Verified Smart Contracts", text: "Contract address to be published" },
  { Icon: LayersIcon, title: "Manage Pools", text: "View, participate and track easily" },
];

/* 3D wallet with coins on a neon podium (pure CSS / SVG) */
function WalletArt() {
  return (
    <div className="wl-art" aria-hidden="true">
      <span className="wl-arc" />
      <span className="wl-spark s1" /><span className="wl-spark s2" /><span className="wl-spark s3" /><span className="wl-spark s4" />
      <div className="wl-pod"><i /><i /><i /></div>
      <div className="wl-float">
        <div className="wl-coin eth"><svg viewBox="0 0 24 24"><path d="M12 2l6 10-6 3.5L6 12z" fill="#eef3ff" /><path d="M12 16.5l6-3.8L12 22 6 12.7z" fill="#aab8d4" /></svg></div>
        <div className="wl-coin btc"><b>₿</b></div>
        <div className="wl-coin bnb"><svg viewBox="0 0 24 24" fill="#ffc21a"><path d="M12 3l2.6 2.6L12 8.2 9.4 5.6zM5.6 9.4L8.2 12l-2.6 2.6L3 12zM18.4 9.4L21 12l-2.6 2.6L15.8 12zM12 15.8l2.6 2.6L12 21l-2.6-2.6zM12 9.9L14.1 12 12 14.1 9.9 12z" /></svg></div>
        <div className="wl-wallet">
          <span className="wl-back" />
          <span className="wl-body"><Wallet strokeWidth={1.6} /></span>
          <span className="wl-strap"><i /></span>
        </div>
      </div>
    </div>
  );
}

export default function WalletConnect({ walletAddress, shortenedAddress, walletError, network, connectWallet }) {
  const [ref, seen] = useInView();
  return (
    <>
      <style>{`
        .connect-section{--g:var(--gold,#ffc21a);--c:var(--cyan,#19d3ff);position:relative;padding:clamp(64px,8vw,104px) 0 clamp(72px,9vw,112px);background:radial-gradient(ellipse 42% 60% at 52% 45%,#0a4fb026,transparent 72%),#060817;overflow:hidden;color:#fff}
        .wl-waves{position:absolute;z-index:0;left:0;right:0;bottom:0;width:100%;height:clamp(90px,11vw,150px);pointer-events:none;opacity:.22}
        .wl-waves path{fill:none;stroke-linecap:round;stroke-width:1.5}
        .wl-waves .b{stroke:#1b8bff;stroke-opacity:.45}
        .wl-waves .g{stroke:#ffc21a;stroke-opacity:.4}
        .wl-waves .run{stroke:#d9ecff;stroke-opacity:.35;stroke-width:1.2;stroke-dasharray:45 1800;animation:wl-run 18s linear infinite}
        .wl-waves .run.y{stroke:#ffe08a;animation-duration:22s;animation-delay:-8s}
        @keyframes wl-run{from{stroke-dashoffset:1800}to{stroke-dashoffset:0}}

        .wl-layout{position:relative;z-index:2;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);align-items:center;gap:clamp(24px,3vw,44px)}
        .wl-rv{opacity:0}
        .wl-on .wl-rv{opacity:1;animation:wl-in .8s cubic-bezier(.2,.7,.2,1) backwards;animation-delay:calc(var(--i,0)*120ms)}
        @keyframes wl-in{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}

        .wl-tag{display:flex;align-items:center;gap:12px;font-weight:700;font-size:clamp(11px,1.2vw,15px);letter-spacing:.02em;color:#f1f6ff;text-transform:uppercase}
        .wl-tag b{display:grid;place-items:center;min-width:clamp(42px,4vw,54px);height:clamp(28px,2.6vw,34px);border:1.5px solid var(--g);border-radius:99px;background:#3a2a0e66;color:var(--g);font-weight:800;font-size:clamp(14px,1.4vw,18px);box-shadow:0 0 14px #ffc21a44}
        .wl-tag i{flex:0 1 150px;height:1.5px;background:linear-gradient(90deg,var(--c),transparent);position:relative;overflow:hidden}
        .wl-tag i:after{content:"";position:absolute;top:0;bottom:0;width:30px;background:#fff;filter:blur(3px);animation:wl-line 3s ease-in-out infinite}
        @keyframes wl-line{0%{left:-30px}100%{left:150px}}
        .wl-copy h2{margin:clamp(16px,2.4vw,28px) 0 clamp(14px,2vw,24px);font-size:clamp(38px,4.8vw,64px);line-height:1.05;letter-spacing:-.035em;font-weight:700;color:#fff}
        .wl-copy h2 em{display:block;font-style:normal;color:var(--g);text-shadow:0 0 14px #ffb40020}
        .wl-lead{max-width:470px;margin:0 0 clamp(18px,2.4vw,30px);padding-left:16px;border-left:2px solid var(--g);color:#c3d0e7;font-size:clamp(13px,1.2vw,16px);line-height:1.7}

        .wl-btn{position:relative;display:inline-flex;align-items:center;gap:clamp(10px,1.2vw,16px);padding:clamp(13px,1.35vw,17px) clamp(22px,2.4vw,34px);border:1px solid #ffb800;border-radius:10px;background:linear-gradient(110deg,#082c9b,#075bff,#00aee8);color:#fff;font-weight:700;font-size:clamp(15px,1.5vw,19px);font-family:inherit;cursor:pointer;overflow:hidden;box-shadow:0 8px 24px #075bff38;transition:transform .25s ease,box-shadow .25s ease,filter .25s ease}
        .wl-btn:before{content:"";position:absolute;top:0;bottom:0;width:24%;left:-35%;background:linear-gradient(105deg,transparent,#ffffff70,transparent);transform:skewX(-18deg)}
        @keyframes wl-shine{to{left:130%}}
        .wl-btn svg{position:relative;flex:none;width:clamp(20px,2vw,26px);height:auto;aspect-ratio:1;stroke-width:2.2}
        .wl-btn .arr{transition:transform .25s ease}
        .wl-btn:focus-visible{outline:3px solid #fff;outline-offset:3px}
        @media (hover:hover){.wl-btn:hover{transform:translateY(-2px);box-shadow:0 10px 28px #075bff55,0 0 14px #ffb80022;filter:brightness(1.05)}.wl-btn:hover:before{animation:wl-shine .75s ease-out}.wl-btn:hover .arr{transform:translateX(4px)}}
        .wl-btn:active{transform:translateY(0) scale(.99)}
        .wl-note{margin:14px 0 0;max-width:470px;color:#8fa6cc;font-size:clamp(11px,1.1vw,12.5px);line-height:1.6}
        .connect-error,.connect-success{display:flex;align-items:center;gap:6px;margin-top:12px;font-size:clamp(12px,1.2vw,14px)}
        .connect-error{color:#ff7a80}.connect-success{color:#4be38a}

        /* 3D art */
        .wl-art{position:relative;container-type:inline-size;width:100%;max-width:560px;margin:0 auto;aspect-ratio:560/470}
        .wl-arc{position:absolute;left:6%;right:6%;top:-8%;height:86%;border-radius:50%;border:1.5px solid #3d9bff44;border-bottom-color:transparent;border-left-color:#3d9bff18}
        .wl-spark{position:absolute;width:4px;height:4px;border-radius:50%;background:#ffe08a;box-shadow:0 0 6px 1px #ffb40088;animation:wl-tw 5s ease-in-out infinite}
        .wl-spark.s1{left:14%;top:30%}.wl-spark.s2{left:84%;top:22%;animation-delay:-1s;background:#7fe0ff;box-shadow:0 0 12px 3px #19b4ff}
        .wl-spark.s3{left:78%;top:58%;animation-delay:-2s}.wl-spark.s4{left:22%;top:62%;animation-delay:-1.5s;background:#7fe0ff;box-shadow:0 0 12px 3px #19b4ff}
        @keyframes wl-tw{0%,100%{opacity:.1;transform:scale(.5)}50%{opacity:1;transform:scale(1)}}

        .wl-pod{position:absolute;z-index:1;left:4%;bottom:0;width:92%;height:34%}
        .wl-pod i{position:absolute;left:50%;transform:translateX(-50%);border-radius:50%}
        .wl-pod i:nth-child(1){bottom:0;width:100%;height:62%;background:linear-gradient(#0d2f7d,#040d30);border:1.5px solid #1b8bff99;box-shadow:0 0 18px #1b8bff55,0 10px 0 -2px #07163f,inset 0 0 14px #19b4ff22}
        .wl-pod i:nth-child(2){bottom:20%;width:82%;height:50%;background:#0a2a73;border:2px solid var(--g);box-shadow:0 0 12px #ffb40055,inset 0 0 10px #ffb40022}
        .wl-pod i:nth-child(3){bottom:34%;width:62%;height:38%;background:radial-gradient(ellipse,#35d0ff,#1478ff 60%,#0a2a73);box-shadow:0 0 20px #19b4ff88}

        .wl-float{position:absolute;z-index:2;left:19%;top:3%;width:62%;height:70%;animation:wl-bob 7s ease-in-out infinite}
        @keyframes wl-bob{50%{transform:translateY(-6px)}}
        .wl-coin{position:absolute;display:grid;place-items:center;border-radius:50%;box-shadow:inset 0 0 0 2px #ffffff22,inset -4px -6px 12px #00000066,0 0 12px #ffb40033}
        .wl-coin svg{width:56%;height:56%}
        .wl-coin.btc{left:33%;top:0;width:36%;aspect-ratio:1;z-index:1;background:radial-gradient(circle at 35% 28%,#fff0a0,#ffc21a 55%,#c27800);border:clamp(4px,1.4cqw,8px) solid #ffd54a}
        .wl-coin.btc b{font-size:clamp(34px,15cqw,86px);line-height:1;color:#fff8dc;text-shadow:0 3px 0 #b87800,0 0 12px #ffb400;font-weight:900}
        .wl-coin.eth{left:3%;top:12%;width:30%;aspect-ratio:1;background:radial-gradient(circle at 35% 28%,#5a6c92,#1c2a4a 70%);border:clamp(3px,1.2cqw,6px) solid #8fa0c4}
        .wl-coin.bnb{left:64%;top:10%;width:31%;aspect-ratio:1;background:radial-gradient(circle at 35% 28%,#4a3a14,#1c1608 70%);border:clamp(3px,1.2cqw,6px) solid #e7a92a}
        @keyframes wl-c1{50%{transform:translateY(-10px) rotateY(16deg)}}
        @keyframes wl-c2{50%{transform:translateY(-7px) rotate(-6deg)}}
        @keyframes wl-c3{50%{transform:translateY(-8px) rotate(6deg)}}

        .wl-wallet{position:absolute;z-index:3;left:0;right:0;bottom:0;height:68%;transform:perspective(1000px) rotateX(7deg) rotateY(-9deg);transform-style:preserve-3d}
        .wl-back{position:absolute;left:5%;right:-4%;top:7%;bottom:-3%;border-radius:clamp(14px,5cqw,30px);background:linear-gradient(150deg,#0e2a6a,#071a45);border:1.5px solid #e7a92a99;box-shadow:0 0 12px #ffb40022}
        .wl-body{position:absolute;inset:0 4% 0 0;display:grid;place-items:center;border-radius:clamp(14px,5cqw,30px);background:linear-gradient(150deg,#1a4aa6 0,#0d2a6a 45%,#071a45 100%);border:1.5px solid #2a8bff;box-shadow:inset 0 0 24px #1b7bff33,inset 0 3px 0 #7fd4ff44,0 0 24px #1b8bff55,0 10px 0 -2px #06143a}
        .wl-body:before{content:"";position:absolute;inset:4.5%;border-radius:clamp(10px,3.6cqw,22px);border:2px dashed #ffc21acc;pointer-events:none}
        .wl-body svg{width:24cqw;height:24cqw;color:var(--g);filter:drop-shadow(0 0 5px #ffb40088);animation:wl-ic 6s ease-in-out infinite}
        @keyframes wl-ic{50%{transform:scale(1.025);filter:drop-shadow(0 0 8px #ffc21a99)}}
        .wl-strap{position:absolute;right:-6%;top:30%;width:34%;height:34%;border-radius:clamp(10px,3cqw,20px);background:linear-gradient(150deg,#16408f,#0a2358);border:2px solid #2a8bff;box-shadow:inset 0 0 20px #1b7bff66,0 0 22px #1b8bff88,0 6px 0 -1px #06143a;display:grid;align-items:center;justify-items:start;padding-left:20%}
        .wl-strap:before{content:"";position:absolute;inset:8%;border-radius:inherit;border:1.5px dashed #ffc21acc}
        .wl-strap i{position:relative;width:34%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3b0,#ffc21a 55%,#b87800);box-shadow:0 0 14px #ffb400,0 3px 0 #7a4c05}

        /* features: 3D icons, centered */
        .wl-feats{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(12px,1.8vw,22px);width:100%}
        .wl-feat{display:flex;min-height:190px;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px 16px;border:1px solid #183a83;border-radius:14px;background:linear-gradient(150deg,#101b42,#080d23);text-align:center;transition:transform .25s ease,border-color .25s ease}
        .wl-fi{flex:none;display:flex;align-items:center;justify-content:center;width:clamp(76px,7vw,100px);aspect-ratio:1;margin:0 auto;transition:transform .3s ease}
        .wl-fi svg{display:block;width:100%;height:100%;overflow:visible}
        .wl-feat > div{width:100%;display:flex;flex-direction:column;align-items:center;text-align:center}
        @media (hover:hover){.wl-feat:hover{transform:translateY(-3px);border-color:#2a8bff}.wl-feat:hover .wl-fi{transform:translateY(-4px) scale(1.04)}}
        .wl-feat strong{display:block;font-size:clamp(14px,1.45vw,20px);font-weight:800;line-height:1.2;text-align:center}
        .wl-feat span.wl-txt{display:block;margin-top:4px;color:#c3d3ee;font-size:clamp(12px,1.15vw,15px);line-height:1.4;text-align:center}

        @media (max-width:1099px){
          .wl-layout{grid-template-columns:minmax(0,1fr) minmax(0,.9fr)}
          .wl-feats{grid-template-columns:repeat(3,minmax(0,1fr))}
        }
        @media (max-width:759px){
          .wl-layout{grid-template-columns:1fr}
          .wl-art{max-width:400px;order:-1}
          .wl-copy{order:0}
          .wl-feats{grid-template-columns:1fr}
          .wl-tag i{display:none}
          .wl-btn{width:100%;justify-content:center}
        }
        @media (prefers-reduced-motion:reduce){
          .connect-section *,.connect-section *:before,.connect-section *:after{animation:none!important;transition:none!important}
          .wl-rv{opacity:1}
        }
      `}</style>

      <section className={`connect-section ${seen ? "wl-on" : ""}`} id="connect" ref={ref}>
        <svg className="wl-waves" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
          <path className="b" d="M0 90 C 140 120, 260 175, 420 165 S 640 120, 760 150 S 940 150, 1000 125" />
          <path className="run" d="M0 90 C 140 120, 260 175, 420 165 S 640 120, 760 150 S 940 150, 1000 125" />
          <path className="g" d="M180 175 C 300 150, 400 140, 520 160 S 760 190, 880 140 S 960 110, 1000 108" />
          <path className="run y" d="M180 175 C 300 150, 400 140, 520 160 S 760 190, 880 140 S 960 110, 1000 108" />
        </svg>

        <div className="container wl-layout">
          <div className="wl-copy">
            <h2 className="wl-rv" style={{ "--i": 1 }}>Your wallet<em>Your control</em></h2>
            <p className="wl-lead wl-rv" style={{ "--i": 2 }}>Connect a compatible wallet to access available pools, review contract details and manage your participation.</p>
            <div className="wl-rv" style={{ "--i": 3 }}>
              <button className="wl-btn" onClick={connectWallet}>
                <Wallet />{walletAddress ? shortenedAddress : "Connect Wallet"}<ArrowRight className="arr" />
              </button>
              <div aria-live="polite">
                {walletError && <small className="connect-error">{walletError}</small>}
                {walletAddress && <small className="connect-success"><Check size={14} /> Connected · {network || "Network detected"}</small>}
              </div>
              <p className="wl-note">This preview does not execute a pool entry or any financial transaction.</p>
            </div>
          </div>

          <div className="wl-rv" style={{ "--i": 2 }}><WalletArt /></div>

          <div className="wl-feats">
            {FEATURES.map(({ Icon, title, text }, i) => (
              <div className="wl-feat wl-rv" style={{ "--i": i + 4 }} key={title}>
                <span className="wl-fi"><Icon /></span>
                <div><strong>{title}</strong><span className="wl-txt">{text}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}