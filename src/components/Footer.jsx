import { useEffect, useRef, useState } from "react";
import { ChevronsRight, ChevronsUp } from "lucide-react";

/* Corner artwork: slanted blue panel with a gold edge (right side is mirrored in CSS) */
function Corner({ side }) {
  return (
    <svg
      className={`f-corner f-corner-${side}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`fc-fill-${side}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1f6bff" stopOpacity=".85" />
          <stop offset="1" stopColor="#06235a" stopOpacity=".3" />
        </linearGradient>
      </defs>
      <polygon points="0,0 100,0 72,46 0,100" fill={`url(#fc-fill-${side})`} />
      <line
        x1="100" y1="0" x2="72" y2="46"
        stroke="#ffc83d" strokeWidth="1.6" vectorEffect="non-scaling-stroke"
      />
      <line
        x1="72" y1="46" x2="0" y2="100"
        stroke="#3a8dff" strokeWidth="1.2" vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export default function Footer() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toTop = (e) => {
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    window.history.replaceState(null, "", "#home");
  };

  return (
    <>
      <style>{`
        .footer {
          --f-gold: var(--gold, #ffc83d);
          position: relative;
          overflow: hidden;
          isolation: isolate;
          padding: 54px 0 26px;
          background: linear-gradient(180deg, #040a1c 0%, #02050f 100%);
          border-top: 1px solid rgba(40, 120, 255, .35);
        }

        /* top-centre glow */
        .footer::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          background:
            radial-gradient(ellipse 45% 50% at 50% 0%, rgba(0, 110, 255, .34), transparent 70%),
            radial-gradient(ellipse 40% 40% at 50% 62%, rgba(0, 110, 255, .12), transparent 70%);
        }

        .f-corner {
          position: absolute;
          top: 0;
          width: min(22%, 300px);
          height: 120px;
          pointer-events: none;
          z-index: -1;
        }
        .f-corner-l { left: 0; }
        .f-corner-r { right: 0; transform: scaleX(-1); }

        .footer-shell { container: foot / inline-size; position: relative; }

        /* ---------- Reveal ---------- */
        .footer:not(.is-in) .f-reveal { opacity: 0; }
        .footer.is-in .f-reveal {
          animation: footRise .8s cubic-bezier(.2, .8, .2, 1) backwards;
          animation-delay: calc(var(--d, 0) * 110ms + 100ms);
        }
        @keyframes footRise {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ---------- Main row ---------- */
        .footer-main {
          display: grid;
          grid-template-columns: auto 1px 1fr 1px auto;
          align-items: center;
          gap: clamp(14px, 3cqw, 40px);
        }

        .footer-brand {
          display: block;
          width: clamp(150px, 20cqw, 230px);
          line-height: 0;
          transition: transform .3s ease, filter .3s ease;
        }
        .footer-brand:hover {
          transform: scale(1.04);
          filter: drop-shadow(0 0 14px rgba(0, 140, 255, .6));
        }
        .footer-brand img { display: block; width: 100%; height: auto; }

        .f-divider {
          width: 1px;
          height: 112px;
          background: linear-gradient(180deg, transparent, rgba(150, 180, 255, .5), transparent);
        }

        .footer-tag { text-align: center; min-width: 0; }

        .footer-tag h2 {
          margin: 0;
          font-size: clamp(17px, 2.7cqw, 33px);
          font-style: italic;
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -.3px;
          white-space: nowrap;
        }
        .footer-tag h2 .w {
          background: linear-gradient(180deg, #fff 20%, #aab6cf 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .footer-tag h2 .g {
          background: linear-gradient(180deg, #ffe27a 10%, #f5a300 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          filter: drop-shadow(0 0 12px rgba(255, 180, 30, .3));
        }

        .f-income {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: clamp(10px, 2cqw, 26px);
          margin-top: 16px;
        }

        .f-pill {
          padding: 12px clamp(22px, 5cqw, 56px);
          border: 2px solid rgba(40, 140, 255, .95);
          border-radius: 999px;
          background: rgba(4, 16, 50, .85);
          color: #fff;
          font-size: clamp(15px, 2.4cqw, 29px);
          font-style: italic;
          font-weight: 700;
          white-space: nowrap;
          box-shadow: 0 0 24px rgba(20, 110, 255, .6), inset 0 0 18px rgba(20, 110, 255, .22);
          animation: pillGlow 3.6s ease-in-out infinite;
        }
        @keyframes pillGlow {
          0%, 100% { box-shadow: 0 0 18px rgba(20, 110, 255, .45), inset 0 0 14px rgba(20, 110, 255, .18); }
          50%      { box-shadow: 0 0 34px rgba(30, 140, 255, .85), inset 0 0 22px rgba(20, 110, 255, .3); }
        }

        .f-chev { color: var(--f-gold); flex-shrink: 0; filter: drop-shadow(0 0 8px rgba(255, 190, 30, .6)); }
        .f-chev.l { animation: chevNudge 1.8s ease-in-out infinite; }
        .f-chev.r { animation: chevNudge 1.8s ease-in-out infinite .35s; }
        @keyframes chevNudge {
          0%, 100% { transform: translateX(0); opacity: .75; }
          50%      { transform: translateX(6px); opacity: 1; }
        }

        /* ---------- Back to top ---------- */
        .f-top {
          display: inline-flex;
          align-items: stretch;
          overflow: hidden;
          border: 2px solid var(--f-gold);
          border-radius: 999px;
          background: #0a1a50;
          color: #fff;
          text-decoration: none;
          box-shadow: 0 0 22px rgba(255, 190, 30, .45);
          transition: transform .3s ease, box-shadow .3s ease;
        }
        .f-top:hover { transform: translateY(-3px); box-shadow: 0 8px 32px rgba(255, 190, 30, .65); }
        .f-top:active { transform: translateY(0) scale(.97); }

        .f-top-icon {
          width: clamp(42px, 5.4cqw, 58px);
          display: grid;
          place-items: center;
          color: var(--f-gold);
          background: linear-gradient(180deg, #1c5bdb, #0a2f8f);
          border-right: 1px solid rgba(120, 170, 255, .4);
        }
        .f-top-icon svg { transition: transform .3s ease; }
        .f-top:hover .f-top-icon svg { animation: upBounce .7s ease infinite; }
        @keyframes upBounce {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-4px); }
        }

        .f-top-text {
          display: flex;
          align-items: center;
          padding: 14px clamp(14px, 2.4cqw, 26px);
          font-size: clamp(12px, 1.7cqw, 17px);
          font-weight: 800;
          letter-spacing: .3px;
          white-space: nowrap;
        }

        /* ---------- Wave zone ---------- */
        .f-wavezone {
          position: relative;
          height: clamp(70px, 12cqw, 120px);
          margin-top: 22px;
        }
        .f-wave {
          position: absolute;
          left: 50%;
          bottom: 0;
          width: 100vw;
          height: 100%;
          transform: translateX(-50%);
          pointer-events: none;
          overflow: visible;
        }
        .f-wave path, .f-wave line { fill: none; stroke-linecap: round; }
        .w-blue { stroke: #2f8dff; stroke-width: 2; filter: drop-shadow(0 0 6px rgba(40, 140, 255, .9)); }
        .w-gold { stroke: #ffb52e; stroke-width: 2; filter: drop-shadow(0 0 6px rgba(255, 170, 30, .9)); }
        .w-flow {
          stroke: #fff;
          stroke-width: 2.4;
          stroke-dasharray: 70 1300;
          animation: waveFlow 6.5s linear infinite;
          opacity: .85;
        }
        .w-flow.d2 { animation-delay: -3.2s; }
        @keyframes waveFlow {
          from { stroke-dashoffset: 1370; }
          to   { stroke-dashoffset: 0; }
        }
        .w-center { stroke: url(#fcenter); stroke-width: 2; filter: drop-shadow(0 0 8px rgba(40, 150, 255, 1)); }

        .f-dots {
          position: absolute;
          bottom: 0;
          width: 36vw;
          height: 100%;
          pointer-events: none;
          opacity: .55;
          background-image: radial-gradient(rgba(70, 170, 255, .8) 1px, transparent 1.4px);
          background-size: 8px 8px;
        }
        .f-dots.l {
          left: calc(50% - 50vw);
          -webkit-mask-image: radial-gradient(ellipse at 0% 100%, #000, transparent 70%);
          mask-image: radial-gradient(ellipse at 0% 100%, #000, transparent 70%);
        }
        .f-dots.r {
          right: calc(50% - 50vw);
          -webkit-mask-image: radial-gradient(ellipse at 100% 100%, #000, transparent 70%);
          mask-image: radial-gradient(ellipse at 100% 100%, #000, transparent 70%);
        }

        /* ---------- Bottom ---------- */
        .footer-bottom { text-align: center; margin-top: 4px; }

        .f-copy {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: clamp(14px, 3cqw, 32px);
          color: #eef3ff;
          font-size: clamp(14px, 2.1cqw, 24px);
        }
        .f-copy strong { color: var(--f-gold); font-weight: 800; }
        .f-copy::before,
        .f-copy::after {
          content: "";
          flex: 0 1 clamp(60px, 22cqw, 300px);
          height: 2px;
          background: linear-gradient(90deg, transparent, #f5a300);
          box-shadow: 0 0 10px rgba(255, 170, 30, .5);
        }
        .f-copy::after { background: linear-gradient(270deg, transparent, #f5a300); }

        .f-note {
          margin-top: 14px;
          color: #9fb2d6;
          font-size: clamp(9.5px, 1.25cqw, 13px);
          letter-spacing: clamp(2px, .4cqw, 4px);
          line-height: 1.8;
        }

        /* ---------- Responsive (footer's own width) ---------- */
        @container foot (max-width: 760px) {
          .footer-main {
            grid-template-columns: 1fr;
            justify-items: center;
            gap: 22px;
          }
          .f-divider { width: min(80%, 320px); height: 1px; background: linear-gradient(90deg, transparent, rgba(150, 180, 255, .5), transparent); }
          .footer-brand { width: clamp(150px, 42cqw, 220px); }
          .footer-tag h2 { font-size: clamp(18px, 4.6cqw, 30px); white-space: normal; }
          .f-pill { font-size: clamp(16px, 3.6cqw, 24px); }
          .f-top-icon { width: 52px; }
          .f-top-text { font-size: 15px; padding: 14px 22px; }
          .f-wavezone { height: 80px; }
        }

        @container foot (max-width: 480px) {
          .f-income { gap: 8px; }
          .f-pill { padding: 10px 22px; font-size: 15px; }
          .f-chev { width: 20px; height: 20px; }
          .f-copy { font-size: 13px; gap: 10px; flex-wrap: wrap; }
          .f-copy::before, .f-copy::after { display: none; }
          .f-note { letter-spacing: 1.5px; font-size: 9.5px; }
        }

        @media (max-width: 680px) {
          .footer { padding: 40px 0 22px; }
          .f-corner { height: 80px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .f-pill, .f-chev, .w-flow, .f-top:hover .f-top-icon svg { animation: none !important; }
          .footer:not(.is-in) .f-reveal { opacity: 1; }
          .footer.is-in .f-reveal { animation: none !important; }
        }
      `}</style>

      <footer ref={ref} className={`footer${seen ? " is-in" : ""}`}>
        <Corner side="l" />
        <Corner side="r" />

        <div className="container footer-shell">
          <div className="footer-main">
            <a href="#home" className="footer-brand f-reveal" style={{ "--d": 0 }} onClick={toTop}>
              <img src="/bridder-logo.webp" alt="BRIDDER logo" />
            </a>

            <span className="f-divider" aria-hidden="true" />

            <div className="footer-tag f-reveal" style={{ "--d": 1 }}>
              <h2>
                <span className="w">ONE SYSTEM.</span> <span className="g">ONE WAY TO EARN.</span>
              </h2>
              <div className="f-income">
                <ChevronsRight className="f-chev l" size={30} strokeWidth={3} aria-hidden="true" />
                <span className="f-pill">Auto Club Income Only</span>
                <ChevronsRight className="f-chev r" size={30} strokeWidth={3} aria-hidden="true" />
              </div>
            </div>

            <span className="f-divider" aria-hidden="true" />

            <a href="#home" className="f-top f-reveal" style={{ "--d": 2 }} onClick={toTop}>
              <span className="f-top-icon">
                <ChevronsUp size={26} strokeWidth={3} aria-hidden="true" />
              </span>
              <span className="f-top-text">BACK TO TOP</span>
            </a>
          </div>

          {/* Glowing wave */}
          <div className="f-wavezone" aria-hidden="true">
            <div className="f-dots l" />
            <div className="f-dots r" />
            <svg className="f-wave" viewBox="0 0 1440 120" preserveAspectRatio="none">
              <defs>
                <linearGradient id="fcenter" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="#1d7bff" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#5cc4ff" />
                  <stop offset="1" stopColor="#1d7bff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line className="w-center" x1="260" y1="104" x2="1180" y2="104" />
              {[false, true].map((mirror) => (
                <g key={String(mirror)} transform={mirror ? "translate(1440,0) scale(-1,1)" : undefined}>
                  <path className="w-blue" d="M0 70 C120 20 260 14 400 62 C520 100 620 106 720 104" />
                  <path className="w-gold" d="M0 116 C170 100 320 58 500 56 C600 55 670 88 720 104" />
                  <path className="w-flow" d="M0 116 C170 100 320 58 500 56 C600 55 670 88 720 104" />
                  <path className="w-flow d2" d="M0 70 C120 20 260 14 400 62 C520 100 620 106 720 104" />
                </g>
              ))}
            </svg>
          </div>

          <div className="footer-bottom f-reveal" style={{ "--d": 3 }}>
            <div className="f-copy">
              <span>
                © {new Date().getFullYear()} <strong>BRIDDER.</strong> All rights reserved.
              </span>
            </div>
            <div className="f-note">CONCEPT WEBSITE · VERIFY OFFICIAL DETAILS BEFORE USE</div>
          </div>
        </div>
      </footer>
    </>
  );
}