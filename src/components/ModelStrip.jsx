import { useEffect, useRef, useState } from "react";

import autoClubImg from "../Images/model-auto-club.webp";
import noStakingImg from "../Images/model-no-staking.webp";
import noReferralImg from "../Images/model-no-referral.webp";
const POINTS = [
  {
    title: "Auto Club Income",
    text: "The only earning mechanism.",
    img: autoClubImg,
    alt: "Bitcoin coin stacks on a glowing blue platform",
  },
  {
    title: "No staking income",
    text: "Not part of BRIDDER.",
    img: noStakingImg,
    alt: "Golden lock with a crossed-out staking label",
  },
  {
    title: "No referral / rank income",
    text: "No additional reward systems.",
    img: noReferralImg,
    alt: "Crowned group icon with a prohibition sign",
  },
];

export default function ModelStrip() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  /* Build the strip in once, when it first scrolls into view */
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
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <style>{`
        .model-strip {
          --m-gold: var(--gold, #ffe14a);
          --m-cyan: var(--cyan, #22d3ff);
          --chamfer: 36px;
          margin-bottom: 100px;
        }

        /* ---------- Outer frame ---------- */
        .model-frame {
          position: relative;
          opacity: 0;
          transform: scale(.97);
          transition: opacity .8s ease, transform .8s cubic-bezier(.2, .8, .2, 1);
        }
        .model-strip.is-in .model-frame { opacity: 1; transform: none; }

        .model-shell {
          padding: 0;
          background: transparent;
          clip-path: polygon(
            var(--chamfer) 0,
            calc(100% - var(--chamfer)) 0,
            100% 50%,
            calc(100% - var(--chamfer)) 100%,
            var(--chamfer) 100%,
            0 50%
          );
        }

        .model-inner {
          position: relative;
          display: grid;
          grid-template-columns: 1.35fr 1fr 1fr 1fr;
          gap: 14px;
          align-items: stretch;
          padding: 22px calc(var(--chamfer) + 16px);
          background: transparent;
          clip-path: polygon(
            calc(var(--chamfer) - 1px) 0,
            calc(100% - var(--chamfer) + 1px) 0,
            100% 50%,
            calc(100% - var(--chamfer) + 1px) 100%,
            calc(var(--chamfer) - 1px) 100%,
            0 50%
          );
        }

        /* ---------- Intro cell ---------- */
        .model-intro {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 8px;
          min-width: 0;
        }
        .model-intro-text { position: relative; z-index: 2; width: 100%; min-width: 0; }

        .mini-label {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #d6e4ff;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.6px;
          white-space: nowrap;
        }
        .mini-label::before,
        .mini-label::after {
          content: "";
          width: 22px;
          height: 2px;
          border-radius: 2px;
          background: var(--m-cyan);
          box-shadow: 0 0 10px var(--m-cyan);
        }

        .model-intro strong {
          display: block;
          margin-top: 12px;
          color: #fff;
          font-size: clamp(18px, 1.9vw, 26px);
          font-weight: 700;
          line-height: 1.3;
        }
        .model-intro em {
          display: block;
          font-style: normal;
          color: var(--m-gold);
          text-shadow: 0 0 16px rgba(255, 225, 74, .35);
        }

        /* ---------- Cards ---------- */
        .model-point {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          min-width: 0;
          padding: 18px 16px 12px;
          text-align: center;
          transition: transform .35s cubic-bezier(.2, .8, .2, 1);
        }

        /* Slanted glowing card background */
        .model-point::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 0;
          border-radius: 22px;
          border: 1.5px solid rgba(50, 140, 255, .75);
          background: linear-gradient(180deg, rgba(10, 32, 84, .85), rgba(4, 12, 34, .95));
          box-shadow: 0 0 22px rgba(20, 110, 255, .3), inset 0 0 26px rgba(20, 110, 255, .12);
          transform: skewX(-5deg);
          transition: border-color .35s ease, box-shadow .35s ease;
        }
        .model-point:hover { transform: translateY(-6px); }
        .model-point:hover::before {
          border-color: rgba(110, 200, 255, .95);
          box-shadow: 0 0 34px rgba(30, 140, 255, .6), inset 0 0 30px rgba(20, 110, 255, .2);
        }

        .model-point > * { position: relative; z-index: 1; }

        .model-point h3 {
          margin: 0;
          color: #fff;
          font-size: clamp(15px, 1.5vw, 20px);
          font-weight: 700;
          line-height: 1.25;
        }
        .model-point p {
          margin: 5px 0 0;
          color: #cdd9f0;
          font-size: clamp(11.5px, 1.05vw, 14px);
          line-height: 1.4;
        }

        .model-img {
          width: 100%;
          max-width: 230px;
          height: 118px;
          object-fit: contain;
          display: block;
          filter: drop-shadow(0 8px 18px rgba(0, 110, 255, .35));
          animation: modelFloat 6s ease-in-out infinite;
          animation-delay: calc(var(--i, 0) * -1.6s);
        }
        @keyframes modelFloat {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-6px); }
        }

        /* ---------- Reveal (animation, so hover transforms stay snappy) ---------- */
        .model-strip:not(.is-in) .reveal { opacity: 0; }
        .model-strip.is-in .reveal {
          animation: modelRise .75s cubic-bezier(.2, .8, .2, 1) backwards;
          animation-delay: calc(var(--d, 0) * 110ms + 250ms);
        }
        @keyframes modelRise {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ---------- Responsive ---------- */
        @media (max-width: 1100px) {
          .model-strip { --chamfer: 28px; }
          .model-inner { gap: 10px; padding: 18px calc(var(--chamfer) + 10px); }
          .model-point { padding: 14px 10px 10px; }
          .model-img { height: 96px; }
        }

        /* Below this the pointed ends waste space: switch to a rounded rectangle */
        @media (max-width: 960px) {
          .model-shell { clip-path: none; border-radius: 22px; }
          .model-inner {
            clip-path: none;
            border-radius: 20px;
            grid-template-columns: repeat(3, 1fr);
            padding: 20px;
          }
          .model-intro { grid-column: 1 / -1; padding: 4px 6px 8px; }
          .model-intro strong { font-size: clamp(20px, 3.4vw, 26px); }
          .mini-label { font-size: 11.5px; }
        }

        @media (max-width: 680px) {
          .model-strip { margin-bottom: 70px; }
          .model-inner { grid-template-columns: 1fr; gap: 12px; padding: 16px; }
          /* cards become compact rows: text left, artwork right */
          .model-point {
            flex-direction: row;
            text-align: left;
            align-items: center;
            padding: 12px 14px;
            gap: 10px;
          }
          .model-point::before { transform: none; border-radius: 18px; }
          .model-point:hover { transform: none; }
          .model-point-text { flex: 1; min-width: 0; }
          .model-img { width: 42%; max-width: 150px; height: 84px; flex-shrink: 0; }
        }

        @media (max-width: 380px) {
          .model-img { width: 38%; height: 72px; }
          .model-intro { flex-direction: column; align-items: flex-start; }
        }

        @media (prefers-reduced-motion: reduce) {
          .model-img { animation: none !important; }
          .model-frame, .model-strip:not(.is-in) .reveal { opacity: 1; transform: none; transition: none; }
          .model-strip.is-in .reveal { animation: none !important; }
        }
      `}</style>

      <section
        ref={ref}
        className={`model-strip container${seen ? " is-in" : ""}`}
        aria-label="BRIDDER earning model"
      >
        <div className="model-frame">
          <div className="model-shell">
            <div className="model-inner">
              <div className="model-intro reveal" style={{ "--d": 0 }}>
                <div className="model-intro-text">
                  <span className="mini-label">THE BRIDDER MODEL</span>
                  <strong>
                    One earning source.
                    <em>No extra income streams.</em>
                  </strong>
                </div>
              </div>

              {POINTS.map((p, i) => (
                <div
                  className="model-point reveal"
                  style={{ "--d": i + 1, "--i": i }}
                  key={p.title}
                >
                  <div className="model-point-text">
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                  <img
                    className="model-img"
                    src={p.img}
                    alt={p.alt}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}