import {
  AlertCircle,
  ArrowDown,
  ArrowUpRight,
  Check,
  CircleDollarSign,
  Layers,
  RefreshCw,
  ShieldCheck,
  Zap,
} from "lucide-react";

export default function Hero({ walletAddress, shortenedAddress, walletError, network }) {
  return (
    <>
      <style>{`
        /* Full-width shell: background art spans the whole screen */
        .hero-shell {
          position: relative;
          width: 100%;
          overflow: hidden;
          scroll-margin-top: 110px;
        }

        .hero {
          --h-cyan: var(--cyan, #22d3ff);
          --h-gold: var(--gold, #ffc83d);
          --h-line: var(--line, rgba(60, 120, 255, .28));

          position: relative;
          z-index: 1;
          min-height: 600px;
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          gap: clamp(24px, 4vw, 56px);
          align-items: center;
          padding-top: 50px;
          padding-bottom: 70px;
        }

        /* Corner glow + glowing wave along the bottom (hero art) */
        .hero-glow {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            radial-gradient(ellipse at 8% 0%, rgba(20, 100, 255, .34), transparent 46%),
            radial-gradient(ellipse at 88% 100%, rgba(0, 110, 255, .24), transparent 55%);
        }
        .hero-wave {
          position: absolute;
          left: 0;
          bottom: 0;
          width: 100%;
          height: 130px;
          pointer-events: none;
          opacity: .8;
        }
        .hero-wave path {
          fill: none;
          stroke: url(#waveGrad);
          stroke-width: 2;
          filter: drop-shadow(0 0 8px rgba(30, 140, 255, .9));
          stroke-dasharray: 1600;
          stroke-dashoffset: 1600;
          animation: waveDraw 2.4s .5s ease forwards;
        }
        .hero-dots {
          position: absolute;
          right: 0;
          bottom: 0;
          width: 50%;
          height: 190px;
          pointer-events: none;
          opacity: .5;
          background-image: radial-gradient(rgba(60, 160, 255, .75) 1px, transparent 1.4px);
          background-size: 9px 9px;
          -webkit-mask-image: radial-gradient(ellipse at 100% 100%, #000, transparent 68%);
          mask-image: radial-gradient(ellipse at 100% 100%, #000, transparent 68%);
        }
        @keyframes waveDraw { to { stroke-dashoffset: 0; } }

        /* ---------- Load sequence ---------- */
        .hero .rise {
          animation: heroRise .85s cubic-bezier(.2, .8, .2, 1) backwards;
          animation-delay: calc(var(--d, 0) * 110ms + 150ms);
        }
        @keyframes heroRise {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ---------- Copy ---------- */
        .hero-copy { position: relative; z-index: 2; }

        .eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 2.6px;
          color: #cfe0ff;
        }
        .eyebrow-line {
          width: 40px;
          height: 3px;
          border-radius: 3px;
          background: linear-gradient(90deg, #1a7dff, var(--h-cyan));
          box-shadow: 0 0 14px rgba(30, 140, 255, .9);
          transform-origin: left;
          animation: lineGrow .9s .25s cubic-bezier(.2, .8, .2, 1) backwards;
        }
        @keyframes lineGrow { from { transform: scaleX(0); } }

        .hero h1 {
          margin: 22px 0 22px;
          font-size: clamp(44px, 5.8vw, 78px);
          line-height: 1.03;
          letter-spacing: -3.4px;
          font-weight: 800;
          color: #fff;
          text-shadow: none;
        }
        .hero h1 span {
          background: linear-gradient(100deg, #ffe07a 5%, #ffc22e 50%, #f5a300 95%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          text-shadow: none;
          filter: none;
        }

        .hero-lead {
          max-width: 560px;
          margin: 0;
          padding-left: 18px;
          color: #c3cde2;
          font-size: clamp(14px, 1.25vw, 17px);
          line-height: 1.75;
          border-left: 2px solid;
          border-image: linear-gradient(180deg, var(--h-cyan), transparent) 1;
        }
        .hero-lead strong { color: #ffc93d; font-weight: 700; }

        .hero-actions {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
          margin-top: 30px;
        }

        .hero .button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 16px 26px;
          border-radius: 14px;
          font-size: 15px;
          font-weight: 800;
          text-decoration: none;
          white-space: nowrap;
          cursor: pointer;
          transition: transform .3s ease, box-shadow .3s ease, background .3s ease;
        }
        .hero .button svg { flex-shrink: 0; transition: transform .3s ease; }

        .hero .button-primary {
          position: relative;
          overflow: hidden;
          color: #1a1405;
          border: 1px solid #ffd54d;
          background: linear-gradient(135deg, #ffe066 0%, #ffc21f 55%, #e69b06 100%);
          box-shadow: 0 0 24px rgba(255, 190, 30, .45), inset 0 1px 0 rgba(255, 255, 255, .55);
        }
        .hero .button-primary::before {
          content: "";
          position: absolute;
          top: 0; bottom: 0;
          left: -60%;
          width: 40%;
          background: linear-gradient(100deg, transparent, rgba(255, 255, 255, .6), transparent);
          transform: skewX(-20deg);
          transition: left .7s ease;
        }
        .hero .button-primary:hover { transform: translateY(-3px); box-shadow: 0 8px 32px rgba(255, 190, 30, .6), inset 0 1px 0 rgba(255, 255, 255, .55); }
        .hero .button-primary:hover::before { left: 130%; }
        .hero .button-primary:hover svg { transform: translate(3px, -3px); }

        .hero .button-quiet {
          color: #fff;
          border: 1.5px solid rgba(40, 140, 255, .9);
          background: rgba(5, 20, 60, .6);
          box-shadow: 0 0 20px rgba(20, 110, 255, .35), inset 0 0 16px rgba(20, 110, 255, .12);
        }
        .hero .button-quiet:hover { transform: translateY(-3px); background: rgba(10, 50, 130, .55); box-shadow: 0 8px 30px rgba(20, 120, 255, .5), inset 0 0 16px rgba(20, 110, 255, .2); }
        .hero .button-quiet:hover svg { transform: translateY(3px); }
        .hero .button:active { transform: translateY(0) scale(.98); }

        .hero-proof {
          display: flex;
          flex-wrap: wrap;
          margin-top: 34px;
        }
        .hero-proof span {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 0 22px;
          color: #c3cde2;
          font-size: 14px;
          line-height: 1.35;
          border-left: 1px solid var(--h-line);
        }
        .hero-proof span:first-child { padding-left: 0; border-left: 0; }
        .hero-proof span b { font-weight: 500; max-width: 110px; }
        .hero-proof svg { color: var(--h-cyan); flex-shrink: 0; filter: drop-shadow(0 0 6px rgba(34, 211, 255, .5)); }

        .hero .wallet-message {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 22px;
          padding: 14px 18px;
          border-radius: 12px;
          font-size: 13px;
          line-height: 1.5;
          animation: heroRise .5s ease backwards;
        }
        .hero .error-message {
          color: #ffd7dc;
          background: linear-gradient(90deg, rgba(120, 10, 30, .55), rgba(60, 8, 26, .5));
          border: 1px solid rgba(255, 90, 110, .55);
          box-shadow: 0 0 22px rgba(255, 60, 90, .15);
        }
        .hero .error-message svg { color: #ff6b81; flex-shrink: 0; }
        .hero .success-message {
          color: #c9ffe1;
          background: rgba(10, 70, 40, .4);
          border: 1px solid rgba(60, 220, 140, .5);
        }

        /* ---------- Visual ---------- */
        .hero-visual {
          position: relative;
          min-height: 500px;
          display: grid;
          place-items: center;
          isolation: isolate;
          animation: visualIn 1.1s .25s cubic-bezier(.2, .8, .2, 1) backwards;
        }
        @keyframes visualIn {
          from { opacity: 0; transform: scale(.94) translateY(16px); }
          to   { opacity: 1; transform: none; }
        }

        .visual-grid {
          position: absolute;
          inset: 0;
          opacity: .16;
          background-image:
            linear-gradient(rgba(49, 115, 244, .22) 1px, transparent 1px),
            linear-gradient(90deg, rgba(49, 115, 244, .22) 1px, transparent 1px);
          background-size: 32px 32px;
          -webkit-mask-image: radial-gradient(ellipse, #000, transparent 72%);
          mask-image: radial-gradient(ellipse, #000, transparent 72%);
        }
        .visual-halo {
          position: absolute;
          width: 78%;
          aspect-ratio: 1;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0, 110, 255, .38), transparent 66%);
          filter: blur(10px);
        }

        .coin-orbit { position: absolute; border-radius: 50%; pointer-events: none; }
        .orbit-a {
          width: min(560px, 112%);
          height: 230px;
          top: 62px;
          border: 1.5px solid rgba(29, 151, 255, .55);
          box-shadow: 0 0 22px rgba(29, 151, 255, .22);
          transform: rotate(-12deg);
        }
        .orbit-b {
          width: min(500px, 102%);
          height: 330px;
          top: 20px;
          border: 1px dashed rgba(255, 192, 57, .4);
          animation: orbitSpin 44s linear infinite;
        }
        @keyframes orbitSpin {
          from { transform: rotate(30deg); }
          to   { transform: rotate(390deg); }
        }

        .brand-art {
          position: absolute;
          top: 70px;
          left: 0;
          right: 0;
          margin: 0 auto;
          width: min(540px, 108%);
          z-index: 3;
          filter: drop-shadow(0 18px 36px rgba(0, 75, 255, .32));
          animation: float 6s ease-in-out infinite;
        }
        .brand-art img { width: 100%; height: auto; display: block; }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-10px); }
        }

        /* Podium: three glowing discs + a beam of light */
        .podium {
          position: absolute;
          bottom: 38px;
          left: 0;
          right: 0;
          margin: 0 auto;
          width: min(500px, 96%);
          height: 150px;
          z-index: 1;
        }
        .podium i {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          border-radius: 50%;
          background: radial-gradient(ellipse at 50% 35%, #0d4aa6 0%, #071c4a 60%, #040d26 100%);
        }
        .podium .d1 {
          bottom: 0;
          width: 100%;
          height: 88px;
          border: 2px solid rgba(255, 190, 57, .9);
          box-shadow: 0 0 34px rgba(255, 185, 40, .45), 0 16px 44px rgba(0, 80, 255, .55);
        }
        .podium .d2 {
          bottom: 28px;
          width: 80%;
          height: 64px;
          border: 1px solid rgba(80, 170, 255, .8);
          box-shadow: 0 0 20px rgba(40, 140, 255, .55);
        }
        .podium .d3 {
          bottom: 54px;
          width: 54%;
          height: 42px;
          border: 1px solid rgba(120, 210, 255, .95);
          background: radial-gradient(ellipse at 50% 50%, #8ae6ff 0%, #1c8cff 45%, #06235a 100%);
          animation: podiumPulse 3.6s ease-in-out infinite;
        }
        @keyframes podiumPulse {
          0%, 100% { box-shadow: 0 0 26px rgba(60, 190, 255, .65); }
          50%      { box-shadow: 0 0 52px rgba(60, 190, 255, 1); }
        }
        .podium-beam {
          position: absolute;
          bottom: 104px;
          left: 50%;
          width: 36%;
          height: 170px;
          transform: translateX(-50%);
          background: linear-gradient(to top, rgba(70, 180, 255, .42), transparent);
          clip-path: polygon(14% 100%, 86% 100%, 100% 0, 0 0);
          filter: blur(7px);
          z-index: 2;
        }

        /* Chips */
        .visual-chip {
          position: absolute;
          z-index: 4;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 20px;
          border-radius: 14px;
          background: rgba(5, 13, 34, .9);
          color: #eef3ff;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: .4px;
          white-space: nowrap;
          animation: chipBob 5s ease-in-out infinite;
        }
        .visual-chip svg { color: var(--h-gold); }
        .chip-top {
          top: 22px;
          right: 2px;
          border: 1.5px solid rgba(56, 150, 255, .9);
          box-shadow: 0 0 22px rgba(30, 130, 255, .5), 0 10px 30px rgba(0, 0, 0, .45);
        }
        .chip-bottom {
          bottom: 62px;
          left: 0;
          border: 1.5px solid rgba(255, 190, 57, .9);
          box-shadow: 0 0 22px rgba(255, 185, 40, .4), 0 10px 30px rgba(0, 0, 0, .45);
          animation-delay: -2.5s;
        }
        @keyframes chipBob {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-5px); }
        }

        /* Line that runs from the top chip down to the logo, ending in a glowing dot */
        .chip-link {
          position: absolute;
          top: 72px;
          right: 74px;
          width: 150px;
          height: 62px;
          z-index: 4;
          border-right: 1.5px solid rgba(70, 180, 255, .85);
          border-bottom: 1.5px solid rgba(70, 180, 255, .85);
          border-bottom-right-radius: 34px;
          filter: drop-shadow(0 0 6px rgba(40, 150, 255, .9));
          animation: linkDraw 1s 1.1s ease backwards;
        }
        .chip-link::before {
          content: "";
          position: absolute;
          left: -5px;
          bottom: -6px;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #58c7ff;
          box-shadow: 0 0 12px #58c7ff;
          animation: dotPulse 2s ease-in-out infinite;
        }
        @keyframes linkDraw {
          from { clip-path: inset(0 0 100% 100%); opacity: 0; }
          to   { clip-path: inset(0 0 0 0); opacity: 1; }
        }
        @keyframes dotPulse {
          0%, 100% { transform: scale(1); }
          50%      { transform: scale(1.5); }
        }

        /* ---------- Responsive ---------- */
        @media (max-width: 1100px) {
          .hero h1 { letter-spacing: -2.6px; }
          .hero-proof span { padding: 0 14px; font-size: 13px; }
          .chip-link { right: 60px; width: 110px; }
        }

        @media (max-width: 960px) {
          .hero {
            grid-template-columns: 1fr;
            min-height: 0;
            padding-top: 40px;
            padding-bottom: 56px;
          }
          .hero-lead { max-width: none; }
          .hero-visual { min-height: 460px; }
        }

        @media (max-width: 680px) {
          .hero { gap: 12px; padding-top: 30px; padding-bottom: 46px; }
          .hero h1 { font-size: clamp(40px, 12.5vw, 58px); letter-spacing: -2.2px; }
          .eyebrow { font-size: 11px; letter-spacing: 2px; }
          .hero-lead { font-size: 13.5px; }
          .hero-actions .button { flex: 1 1 100%; }
          .hero-proof { flex-direction: column; margin-top: 26px; }
          .hero-proof span,
          .hero-proof span:first-child {
            padding: 14px 0;
            border-left: 0;
            border-top: 1px solid var(--h-line);
          }
          .hero-proof span:first-child { border-top: 0; padding-top: 0; }
          .hero-proof span b { max-width: none; }

          .hero-visual { min-height: 360px; margin-top: 8px; }
          .brand-art { top: 54px; width: 104%; }
          .orbit-a { height: 160px; top: 54px; }
          .orbit-b { height: 230px; top: 24px; }
          .podium { bottom: 28px; height: 110px; width: 94%; }
          .podium .d1 { height: 64px; }
          .podium .d2 { height: 46px; bottom: 21px; }
          .podium .d3 { height: 30px; bottom: 40px; }
          .podium-beam { bottom: 78px; height: 120px; }
          .visual-chip { padding: 9px 13px; font-size: 11px; gap: 7px; }
          .chip-top { top: 6px; right: 0; }
          .chip-bottom { bottom: 36px; left: 0; }
          .chip-link { top: 50px; right: 46px; width: 72px; height: 40px; }
          .hero-wave { height: 80px; }
        }

        @media (max-width: 380px) {
          .hero h1 { letter-spacing: -1.6px; }
          .visual-chip { font-size: 10px; padding: 8px 10px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero .rise, .hero-visual, .eyebrow-line, .chip-link, .chip-link::before,
          .brand-art, .visual-chip, .orbit-b, .podium .d3, .hero .wallet-message {
            animation: none !important;
          }
          .hero-wave path { animation: none; stroke-dashoffset: 0; }
          .hero .button { transition: none; }
        }
      `}</style>

      <section className="hero-shell" id="home">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-dots" aria-hidden="true" />
        <svg
          className="hero-wave"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="waveGrad" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#0a5cff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#2f9bff" />
              <stop offset="1" stopColor="#0a5cff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 86 C240 26 480 122 720 74 C960 26 1200 112 1440 62" />
        </svg>

        <div className="hero container">
        <div className="hero-copy">
          <div className="eyebrow rise" style={{ "--d": 0 }}>
            <span className="eyebrow-line" /> THE AUTO CLUB NETWORK
          </div>

          <h1 className="rise" style={{ "--d": 1 }}>
            ONE SYSTEM<br />
            <span>ONE WAY<br /></span> TO EARN
          </h1>

          <p className="hero-lead rise" style={{ "--d": 2 }}>
            BRIDDER is built around one earning model — <strong>Auto Club Income</strong>{" "}
            No staking income. No referral commissions. No rank rewards. Just one clearly
            defined club mechanism.
          </p>

          <div className="hero-actions rise" style={{ "--d": 3 }}>
            <a className="button button-primary" href="#how-it-works">
              Explore how it works <ArrowUpRight size={18} />
            </a>
              <a className="button button-quiet" href="#clubs">
              Explore club structure <ArrowDown size={18} />
            </a>
          </div>

          <div className="hero-proof rise" style={{ "--d": 4 }}>
            <span>
              <ShieldCheck size={28} /> <b>Contract-defined rules</b>
            </span>
            <span>
              <Layers size={28} /> <b>Club-based model</b>
            </span>
            <span>
              <RefreshCw size={28} /> <b>Cycle &amp; re-entry concept</b>
            </span>
          </div>

          {walletError && (
            <div className="wallet-message error-message" role="status">
              <AlertCircle size={20} /> {walletError}
            </div>
          )}
          {walletAddress && (
            <div className="wallet-message success-message" role="status">
              <Check size={16} /> Wallet connected · {shortenedAddress} ·{" "}
              {network || "Network not detected"}
            </div>
          )}
        </div>

        <div className="hero-visual" aria-label="BRIDDER brand visual">
          <div className="visual-grid" />
          <div className="visual-halo" />
          <div className="coin-orbit orbit-a" />
          <div className="coin-orbit orbit-b" />

          <div className="podium-beam" />
          <div className="podium" aria-hidden="true">
            <i className="d1" />
            <i className="d2" />
            <i className="d3" />
          </div>

          <div className="brand-art">
            <img src="/bridder-logo.webp" alt="BRIDDER golden Bitcoin and blue logo" />
          </div>

          <div className="chip-link" aria-hidden="true" />
          <div className="visual-chip chip-top">
            <Zap size={18} /> AUTO CLUB
          </div>
          <div className="visual-chip chip-bottom">
            <CircleDollarSign size={18} /> SINGLE INCOME MODEL
          </div>
        </div>
        </div>
      </section>
    </>
  );
}