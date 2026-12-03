import { useEffect, useRef, useState } from "react";
import { ChevronDown, Coins, Layers, Link2, Settings, ShieldAlert, Wallet } from "lucide-react";

const QUESTIONS = [
  { Icon: Layers, q: "What is BRIDDER?", a: "BRIDDER is presented here as a single-model auto-pool platform concept. Its only intended income mechanism is participation in the auto-pool system, subject to the final published smart-contract rules." },
  { Icon: Coins, q: "Does BRIDDER offer staking, referral or rank income?", a: "No. BRIDDER is being positioned with auto-pool income only. This website intentionally does not present staking rewards, referral commissions, rank bonuses, mining income or any other earning programme." },
  { Icon: Settings, q: "How does the auto-pool cycle work?", a: "The reference concept uses pool participation, contract-defined payment routing and an automatic re-entry cycle. BRIDDER's exact participant count, queue rules, payout order and re-entry conditions must be confirmed from its deployed contract and official documentation." },
  { Icon: Wallet, q: "What are the pool entry amounts?", a: "The actual BRIDDER level amounts have not been supplied. They should be published only after the project team confirms the official contract configuration. No prices or earnings are fabricated in this demo." },
  { Icon: ShieldAlert, q: "Is income guaranteed?", a: "No income is guaranteed. Pool participation carries risk, including the risk of losing some or all funds. Outcomes depend on actual participant activity, contract rules and network conditions." },
  { Icon: Link2, q: "Can I connect my wallet on this demo?", a: "The Connect Wallet button can request account access from an injected wallet such as MetaMask. This demo does not send transactions, request token approvals, collect private keys or interact with a BRIDDER smart contract." },
];

function useInView(threshold = 0.1) {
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

/* 3D "FAQ" plaque on a podium, with a gold orbit ring and floating ? coin */
function FaqArt() {
  const back = "M5 160A230 64 0 0 1 465 160";
  const front = "M5 160A230 64 0 0 0 465 160";
  return (
    <div className="fq-art" aria-hidden="true">
      <svg className="fq-orbit back" viewBox="0 0 470 330"><defs><linearGradient id="fqg" x1="0" x2="1"><stop offset="0" stopColor="#ffc21a" stopOpacity=".1" /><stop offset=".5" stopColor="#ffd45a" /><stop offset="1" stopColor="#ffc21a" stopOpacity=".2" /></linearGradient></defs>
        <g transform="rotate(-12 235 160)"><path d={back} /><path className="run" d={back} /></g></svg>
      <div className="fq-float"><div className="fq-slab"><span>FAQ</span></div></div>
      <svg className="fq-orbit front" viewBox="0 0 470 330">
        <g transform="rotate(-12 235 160)"><path d={front} /><path className="run" d={front} /></g></svg>
      <div className="fq-coin"><b>?</b></div>
      <div className="fq-pod"><i /><i /><i /></div>
    </div>
  );
}

export default function Faq() {
  const [openFaq, setOpenFaq] = useState(1);
  const [ref, seen] = useInView();
  return (
    <>
      <style>{`
        .faq-section{--g:var(--gold,#ffc21a);--c:var(--cyan,#19d3ff);position:relative;padding:clamp(52px,7vw,90px) 0 clamp(90px,11vw,150px);background:radial-gradient(ellipse 55% 45% at 85% 0%,#0a3a8f66,transparent 70%),radial-gradient(ellipse 60% 40% at 0% 100%,#0b4fd144,transparent 70%),#02060f;overflow:hidden;color:#fff}
        .fq-waves{position:absolute;z-index:0;left:0;right:0;bottom:0;width:100%;height:clamp(120px,15vw,210px);pointer-events:none}
        .fq-waves path{fill:none;stroke-linecap:round;stroke-width:2.2}
        .fq-waves .b{stroke:#1b8bff;stroke-opacity:.6;filter:drop-shadow(0 0 6px #1b8bff)}
        .fq-waves .g{stroke:#ffc21a;stroke-opacity:.55;filter:drop-shadow(0 0 6px #ffb400)}
        .fq-waves .dots{stroke:#2fc4ff;stroke-width:3;stroke-opacity:.55;stroke-dasharray:.1 6;animation:fq-flow 3s linear infinite}
        .fq-waves .dots.d2{stroke:#ffc21a;stroke-opacity:.45;animation-duration:4s}
        @keyframes fq-flow{to{stroke-dashoffset:-48}}
        .fq-wrap{position:relative;z-index:2}

        .fq-rv{opacity:1;transform:none;animation:none;transition:none}

        .fq-top{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:clamp(20px,4vw,60px);margin-bottom:clamp(26px,4vw,46px)}
        .fq-tag{display:flex;align-items:center;gap:14px;font-weight:600;font-size:clamp(11px,1.2vw,14px);letter-spacing:.22em;color:#dbe8ff}
        .fq-hex{position:relative;display:grid;place-items:center;width:clamp(56px,5.4vw,70px);height:clamp(32px,3.2vw,38px);font-weight:800;font-size:clamp(14px,1.4vw,18px);letter-spacing:.02em;color:var(--g);filter:drop-shadow(0 0 8px #ffc21a66)}
        .fq-hex:before,.fq-hex:after{content:"";position:absolute;inset:0;clip-path:polygon(14px 0,calc(100% - 14px) 0,100% 50%,calc(100% - 14px) 100%,14px 100%,0 50%);background:var(--g)}
        .fq-hex:after{inset:1.5px;background:#2a1f08}
        .fq-hex span{position:relative;z-index:1}
        .fq-tag i{flex:0 1 150px;height:1.5px;background:linear-gradient(90deg,var(--c),transparent);position:relative;overflow:hidden}
        .fq-tag i:after{content:"";position:absolute;top:0;bottom:0;width:30px;background:#fff;filter:blur(3px);animation:fq-line 3s ease-in-out infinite}
        @keyframes fq-line{0%{left:-30px}100%{left:150px}}
        .fq-top h2{margin:clamp(14px,2vw,22px) 0 0;font-size:clamp(38px,6.4vw,82px);line-height:1.02;letter-spacing:-.035em;font-weight:800;color:#fff}
        .fq-top h2 em{display:block;font-style:normal;color:var(--g);text-shadow:0 0 30px #ffb40044}
        .fq-swoosh{width:clamp(180px,34vw,500px);height:16px;margin:clamp(6px,1vw,12px) 0 clamp(14px,2vw,24px);border-top:2.5px solid var(--g);border-radius:50%;-webkit-mask-image:linear-gradient(90deg,transparent,#000 30%,#000 60%,transparent);mask-image:linear-gradient(90deg,transparent,#000 30%,#000 60%,transparent);filter:drop-shadow(0 0 8px #ffb400);animation:fq-sw 4s ease-in-out infinite}
        @keyframes fq-sw{50%{opacity:.55}}
        .fq-lead{max-width:640px;margin:0;padding-left:16px;border-left:3px solid var(--c);box-shadow:-6px 0 14px -8px var(--c);color:#e6f0ff;font-size:clamp(13px,1.4vw,18px);line-height:1.6}

        /* 3D FAQ art */
        .fq-art{position:relative;container-type:inline-size;width:clamp(250px,34vw,470px);aspect-ratio:470/330}
        .fq-orbit{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
        .fq-orbit path{fill:none;stroke:url(#fqg);stroke-width:3.5;stroke-linecap:round;filter:drop-shadow(0 0 7px #ffb400)}
        .fq-orbit .run{stroke:#fff3b0;stroke-width:4;stroke-dasharray:50 900;animation:fq-run 5s linear infinite}
        .fq-orbit.front .run{animation-delay:-2.5s}
        @keyframes fq-run{from{stroke-dashoffset:960}to{stroke-dashoffset:0}}
        .fq-orbit.back{z-index:1}.fq-orbit.front{z-index:4}
        .fq-float{position:absolute;z-index:3;left:21%;top:7%;width:63%;height:46%;animation:fq-bob 5s ease-in-out infinite}
        @keyframes fq-bob{50%{transform:translateY(-9px)}}
        .fq-slab{position:relative;width:100%;height:100%;display:grid;place-items:center;border-radius:6% / 10%;border:1.5px solid #a8dcff;background:linear-gradient(145deg,#7fd0ff66,#1a5be088 45%,#2a7bff55);box-shadow:inset 0 0 28px #8fd8ff66,inset 0 2px 0 #ffffffaa,6px 7px 0 #e9b12c,9px 11px 0 #7a5208,0 0 40px #1b8bff99;transform:perspective(900px) rotateY(-14deg) rotateX(6deg) rotateZ(-4deg) skewX(-3deg);transform-style:preserve-3d;overflow:hidden}
        .fq-slab:before{content:"";position:absolute;top:0;bottom:0;width:30%;left:-40%;background:linear-gradient(105deg,transparent,#ffffff55,transparent);transform:skewX(-18deg);animation:fq-glint 5s ease-in-out infinite}
        @keyframes fq-glint{0%,60%{left:-40%}100%{left:130%}}
        .fq-slab span{font-weight:900;font-style:italic;font-size:clamp(50px,10vw,128px);line-height:1;letter-spacing:-.02em;background:linear-gradient(180deg,#fff 20%,#c9d6ea 60%,#8ea3c4);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(3px 4px 0 #1a3f8f) drop-shadow(0 0 14px #ffffff55)}
        @supports (width:1cqw){.fq-slab span{font-size:27cqw}}
        .fq-coin{position:absolute;z-index:5;left:0;top:0;width:17%;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 28%,#1a3c8f,#071a46 70%);border:clamp(4px,1.6cqw,8px) solid #ffc21a;box-shadow:inset 0 0 0 2px #fff3b0aa,inset 0 -6px 10px #00000088,0 0 24px #ffb400cc,0 5px 0 #8a5a08;animation:fq-coin 6s ease-in-out infinite}
        .fq-coin b{font-size:clamp(20px,6.5cqw,40px);font-weight:900;color:#ffc21a;text-shadow:0 0 12px #ffb400}
        @keyframes fq-coin{0%,100%{transform:translateY(0) rotateY(-18deg)}50%{transform:translateY(-8px) rotateY(18deg)}}
        .fq-pod{position:absolute;z-index:2;left:18%;bottom:0;width:66%;height:30%}
        .fq-pod i{position:absolute;left:50%;transform:translateX(-50%);border-radius:50%}
        .fq-pod i:nth-child(1){bottom:0;width:100%;height:56%;background:linear-gradient(#0d2f7d,#05123a);border:2px solid #1b8bff;box-shadow:0 0 26px #1b8bff,0 8px 0 -2px #091846}
        .fq-pod i:nth-child(2){bottom:20%;width:80%;height:46%;background:#0a2a73;border:3px solid #ffc21a;box-shadow:0 0 18px #ffb400,inset 0 0 12px #ffb40066}
        .fq-pod i:nth-child(3){bottom:34%;width:58%;height:36%;background:radial-gradient(ellipse,#35d0ff,#1478ff 60%,#0a2a73);box-shadow:0 0 30px #19b4ff;animation:fq-pod 3s ease-in-out infinite}
        @keyframes fq-pod{50%{filter:brightness(1.4)}}

        /* accordion (clean: no glow, no shadow) */
        .fq-list{display:grid;gap:clamp(10px,1.4vw,18px)}
        .fq-item{--a1:#7fd4ff;--a2:#1b6bff;--ic:#47d3ff;position:relative;border:1.5px solid #2a8bff;border-radius:clamp(18px,2.2vw,28px);background:linear-gradient(180deg,#08205a,#040f2e);box-shadow:none;transition:transform .3s ease,border-color .4s ease,background .4s ease}
        .fq-item:before,.fq-item:after{display:none}
        @media (hover:hover){.fq-item:not(.fq-open):hover{transform:translateY(-3px)}}
        .fq-open{--a1:#ffe08a;--a2:#e7a92a;--ic:#ffc21a;border-color:#f0b232;background:linear-gradient(180deg,#4a350f,#1a1409 35%,#0a1535);box-shadow:none;animation:none}

        .fq-q{width:100%;display:flex;align-items:center;gap:clamp(10px,1.8vw,24px);padding:clamp(8px,1vw,12px) clamp(10px,1.6vw,22px) clamp(8px,1vw,12px) clamp(8px,1.2vw,18px);border:0;background:transparent;color:#fff;text-align:left;cursor:pointer;font:inherit}
        .fq-q:focus-visible{outline:2px solid var(--c);outline-offset:3px;border-radius:24px}
        .fq-tile{position:relative;flex:none;display:grid;place-items:center;width:clamp(58px,8vw,120px);height:clamp(40px,4.8vw,68px);filter:none}
        .fq-open .fq-tile{filter:none}
        .fq-tile:before,.fq-tile:after{content:"";position:absolute;inset:0;clip-path:polygon(18% 0,100% 0,82% 100%,0 100%);background:linear-gradient(135deg,var(--a1),var(--a2) 55%,var(--a1))}
        .fq-tile:after{inset:1.5px;background:linear-gradient(150deg,#14449a,#071a46)}
        .fq-open .fq-tile:after{background:linear-gradient(150deg,#6a4a10,#241806)}
        .fq-tile svg{position:relative;z-index:1;width:clamp(20px,2.4vw,32px);height:auto;aspect-ratio:1;color:var(--ic);stroke-width:1.9;filter:none}
        .fq-open .fq-tile svg{animation:none}
        .fq-num{flex:none;font-weight:800;font-size:clamp(14px,1.7vw,22px);color:var(--g)}
        .fq-sep{flex:none;width:1.5px;height:clamp(18px,2vw,26px);background:linear-gradient(#ffffff55,#ffffff22)}
        .fq-q strong{flex:1;min-width:0;font-size:clamp(14px,1.9vw,25px);font-weight:800;line-height:1.25;letter-spacing:-.01em}
        .fq-chev{flex:none;display:grid;place-items:center;width:clamp(34px,3.6vw,50px);aspect-ratio:1;border:1.5px solid #3a8bff;border-radius:clamp(10px,1.2vw,14px);background:#0a2a6a;color:#bfe0ff;box-shadow:none;transition:border-color .3s,color .3s,background .3s}
        .fq-chev svg{width:55%;height:auto;aspect-ratio:1;stroke-width:2.6;transition:transform .45s cubic-bezier(.3,1.4,.5,1)}
        .fq-open .fq-chev{border-color:var(--g);color:var(--g);background:#3a2a0e;box-shadow:none}
        .fq-open .fq-chev svg{transform:rotate(180deg)}
        @media (hover:hover){.fq-q:hover .fq-chev{border-color:#7fd4ff}.fq-open .fq-q:hover .fq-chev{border-color:#ffe08a}}

        .fq-ans{display:grid;grid-template-rows:0fr;transition:grid-template-rows .5s cubic-bezier(.3,.8,.3,1)}
        .fq-open .fq-ans{grid-template-rows:1fr}
        .fq-ans > div{min-height:0;overflow:hidden}
        .fq-ans p{position:relative;margin:0 clamp(14px,2.6vw,48px) clamp(16px,2vw,26px) clamp(14px,2.6vw,48px);padding:2px 0 2px clamp(14px,1.6vw,22px);border-left:3px solid var(--g);max-width:900px;color:#f1f6ff;font-size:clamp(13px,1.45vw,19px);line-height:1.6;opacity:0;transform:translateY(-6px);transition:opacity .4s ease .1s,transform .4s ease .1s}
        .fq-open .fq-ans p{opacity:1;transform:none}
        .fq-open .fq-ans > div:before{content:"";display:block;height:1px;margin:0 clamp(10px,1.6vw,22px) clamp(12px,1.6vw,20px);background:linear-gradient(90deg,transparent,#ffc21a66,transparent)}

        @media (max-width:959px){.fq-top{grid-template-columns:1fr}.fq-art{margin:0 auto;width:clamp(240px,70vw,380px)}}
        @media (max-width:520px){.fq-sep{display:none}.fq-tile{width:50px;height:38px}.fq-tag i{display:none}}
        @media (prefers-reduced-motion:reduce){
          .faq-section *,.faq-section *:before,.faq-section *:after{animation:none!important;transition:none!important}
          .fq-rv{opacity:1}.fq-ans p{opacity:1;transform:none}
        }
      `}</style>

      <section className={`faq-section ${seen ? "fq-on" : ""}`} id="faq" ref={ref}>
        <svg className="fq-waves" viewBox="0 0 1000 210" preserveAspectRatio="none" aria-hidden="true">
          <path className="g" d="M0 130 C 120 110, 200 170, 340 190 S 520 200, 640 195" />
          <path className="b" d="M300 195 C 480 150, 620 205, 780 185 S 940 150, 1000 120" />
          <path className="dots" d="M600 200 C 740 170, 880 190, 1000 110" />
          <path className="dots d2" d="M0 120 C 90 120, 160 160, 260 185" />
        </svg>

        <div className="container fq-wrap">
          <div className="fq-top">
            <div>
              <h2 className="fq-rv" style={{ "--i": 1 }}>Clear answers<em>No confusion</em></h2>
              <div className="fq-swoosh fq-rv" style={{ "--i": 2 }} />
              <p className="fq-lead fq-rv" style={{ "--i": 3 }}>Understand the model and its risks before connecting a wallet or participating in any pool.</p>
            </div>
            <div className="fq-rv" style={{ "--i": 2 }}><FaqArt /></div>
          </div>

          <div className="fq-list">
            {QUESTIONS.map(({ Icon, q, a }, i) => {
              const open = openFaq === i;
              return (
                <div className={`fq-item fq-rv ${open ? "fq-open" : ""}`} style={{ "--i": i + 4 }} key={q}>
                  <button className="fq-q" id={`fq-q${i}`} aria-expanded={open} aria-controls={`fq-a${i}`} onClick={() => setOpenFaq(open ? -1 : i)}>
                    <span className="fq-tile"><Icon /></span>
                    <span className="fq-num">0{i + 1}</span><span className="fq-sep" aria-hidden="true" />
                    <strong>{q}</strong>
                    <span className="fq-chev"><ChevronDown /></span>
                  </button>
                  <div className="fq-ans" id={`fq-a${i}`} role="region" aria-labelledby={`fq-q${i}`}><div><p>{a}</p></div></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}