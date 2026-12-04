import { Info } from "lucide-react";

import coinImg from "../Images/Futuristic Gold Bitcoin Coin with Blue Orbit.png";

export default function About() {
  return (
    <>
      <style>{`
        .about-section {
          --a-gold: var(--gold, #ffc928);
          --a-cyan: var(--cyan, #22d3ff);
          position: relative;
          width: min(1180px, calc(100% - 48px));
          margin-left: auto;
          margin-right: auto;
        }

        .about-layout {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 48px;
          align-items: center;
          margin-top: 0;
        }

        .about-content {
          display: flex;
          flex-direction: column;
          gap: 28px;
          min-width: 0;
        }

        /* ---------- Heading ---------- */
        .about-layout h2 {
          margin: 0;
          color: #fff;
          font-size: clamp(38px, 4vw, 86px);
          font-weight: 800;
          line-height: 1.02;
          letter-spacing: -1px;
          position: relative;
          z-index: 2;
        }
        .about-layout h2 em { font-style: normal; color: var(--a-gold); }
        .about-layout h2::after {
          content: "";
          display: block;
          width: 96px;
          height: 7px;
          margin-top: 28px;
          border-radius: 4px;
          background: var(--a-gold);
          box-shadow: 0 0 18px rgba(255, 201, 40, .5);
        }

        /* ---------- Coin + glowing platform ---------- */
        .about-visual {
          position: relative;
          height: clamp(340px, 34vw, 540px);
          min-width: 0;
        }
        .about-visual::before { /* soft blue halo */
          content: "";
          position: absolute;
          inset: 4% 0 0;
          background: radial-gradient(ellipse at 50% 45%, rgba(30, 110, 255, .35), transparent 62%);
        }

        .about-coin {
          position: absolute;
          left: 50%;
          top: 0;
          width: 64%;
          height: auto;
          transform: translateX(-50%);
          z-index: 3;
          filter: drop-shadow(0 0 28px rgba(40, 140, 255, .65)) drop-shadow(0 0 40px rgba(255, 180, 30, .35));
          animation: aboutFloat 6s ease-in-out infinite;
        }
        @keyframes aboutFloat {
          0%, 100% { transform: translate(-50%, 0); }
          50%      { transform: translate(-50%, -12px); }
        }

        .about-platform {
          position: absolute;
          left: 50%;
          bottom: 4%;
          width: 82%;
          height: 34%;
          transform: translateX(-50%);
          z-index: 1;
        }
        .about-platform i {
          position: absolute;
          left: 50%;
          border-radius: 50%;
          transform: translateX(-50%);
          background: radial-gradient(ellipse at 50% 30%, #0a2a7a, #030a24 75%);
          border: 3px solid #2f8cff;
          box-shadow:
            0 0 22px rgba(47, 140, 255, .9),
            0 6px 0 -1px #0a1a50,
            0 10px 22px rgba(255, 180, 30, .55),
            inset 0 0 18px rgba(255, 190, 40, .35);
        }
        .about-platform i:nth-child(1) { width: 100%; height: 62%; bottom: 0; border-color: #ffb52e; box-shadow: 0 0 26px rgba(255, 170, 30, .8), 0 8px 0 -1px #0a1a50, inset 0 0 22px rgba(47, 140, 255, .5); }
        .about-platform i:nth-child(2) { width: 82%; height: 50%; bottom: 20%; }
        .about-platform i:nth-child(3) { width: 62%; height: 38%; bottom: 40%; border-color: #ffb52e; }
        .about-platform i:nth-child(4) {
          width: 40%; height: 24%; bottom: 58%;
          background: radial-gradient(ellipse, #fff2a0, #ffb52e 55%, #6a3a00);
          border-color: #ffe27a;
          box-shadow: 0 0 40px rgba(255, 190, 40, 1), 0 0 90px rgba(255, 170, 30, .7);
        }

        .about-beam { /* light rising from the platform to the coin */
          position: absolute;
          left: 50%;
          bottom: 28%;
          width: 34%;
          height: 42%;
          transform: translateX(-50%);
          z-index: 2;
          background: linear-gradient(0deg, rgba(255, 200, 60, .55), transparent);
          clip-path: polygon(20% 100%, 80% 100%, 100% 0, 0 0);
          filter: blur(10px);
        }

        .about-cube {
          position: absolute;
          z-index: 4;
          width: 34px;
          height: 34px;
          border: 1.5px solid #5aa8ff;
          border-radius: 6px;
          background: linear-gradient(135deg, #2f6fff, #0a2a8a);
          box-shadow: 0 0 16px rgba(47, 140, 255, .8);
          animation: aboutSpin 9s ease-in-out infinite;
        }
        .about-cube.c1 { left: 6%; top: 24%; --r: 20deg; }
        .about-cube.c2 { right: 2%; top: 46%; width: 40px; height: 40px; --r: -18deg; animation-delay: -3s; }
        .about-cube.c3 { left: 26%; top: 0; width: 24px; height: 24px; --r: 35deg; animation-delay: -5s; }
        @keyframes aboutSpin {
          0%, 100% { transform: translateY(0) rotate(var(--r)); }
          50%      { transform: translateY(-10px) rotate(calc(var(--r) + 14deg)); }
        }

        /* ---------- Copy ---------- */
        .about-copy { position: relative; z-index: 2; min-width: 0; }
        .about-copy p {
          margin: 0 0 22px;
          color: #cdd8f2;
          font-size: clamp(14px, 1.15vw, 20px);
          line-height: 1.75;
        }

        .about-notice {
          display: flex;
          align-items: center;
          gap: 18px;
          margin-bottom: 26px;
          padding: 20px 22px;
          border: 1.5px solid rgba(255, 201, 40, .55);
          border-radius: 14px;
          background: linear-gradient(180deg, rgba(40, 30, 6, .75), rgba(14, 12, 8, .85));
          box-shadow: 0 0 22px rgba(255, 190, 40, .12), inset 0 0 20px rgba(255, 190, 40, .06);
        }
        .about-notice svg { flex: 0 0 auto; color: var(--a-gold); }
        .about-notice p {
          margin: 0;
          color: #ffd84a;
          font-size: clamp(13px, 1.1vw, 18px);
          line-height: 1.7;
        }

        /* ---------- Responsive ---------- */
        @media (max-width: 1100px) {
          .about-layout { gap: 24px; }
        }

        @media (max-width: 680px) {
          .about-section { width: min(calc(100% - 34px), 520px); }
          .about-layout { grid-template-columns: 1fr; gap: 14px; }
          .about-visual { height: 340px; }
          .about-layout h2::after { margin-top: 18px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .about-coin, .about-cube { animation: none !important; }
        }
      `}</style>

      <section className="section about-section container" id="about">
        <div className="about-layout">
          <div className="about-content">
            <h2>
              Built around
              <br />
              one <em>clear</em> idea.
            </h2>

            <div className="about-copy">
              <p>
                BRIDDER is a focused auto club concept inspired by the club-flow
                structure of established club models. The experience is designed to make the
                participation process, club levels and contract rules easier to
                understand.
              </p>

              <div className="about-notice">
                <Info size={34} strokeWidth={1.6} />
                <p>
                  The BRIDDER income model is limited to Auto Club participation
                  only. No other income programme is included in this presentation.
                </p>
              </div>
            </div>
          </div>

          <div className="about-visual" aria-hidden="true">
            <i className="about-cube c1" />
            <i className="about-cube c2" />
            <i className="about-cube c3" />
            <div className="about-beam" />
            <div className="about-platform">
              <i />
              <i />
              <i />
              <i />
            </div>
            <img className="about-coin" src={coinImg} alt="" />
          </div>
        </div>
      </section>
    </>
  );
}