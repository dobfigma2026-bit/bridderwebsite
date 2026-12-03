import { Check, Clock, ShieldCheck, Wallet, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import walletPedestal from "../Images/WalletPedestal.png";

/* Simple fox mark for the MetaMask / browser wallet option (swap for the official asset if you have it) */
function FoxIcon() {
  return (
    <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
      <polygon points="5,5 17,14 23,14 35,5 37,18 33,31 24,37 16,37 7,31 3,18" fill="#e8821e" />
      <polygon points="5,5 17,14 11,21" fill="#e2761b" />
      <polygon points="35,5 23,14 29,21" fill="#e2761b" />
      <polygon points="12,22 20,28 28,22 26,32 20,35 14,32" fill="#fbe4cf" />
      <polygon points="14,19 17,22 14,24" fill="#2b1a10" />
      <polygon points="26,19 23,22 26,24" fill="#2b1a10" />
      <polygon points="18,30 22,30 20,33" fill="#c0551a" />
    </svg>
  );
}

/* Simple wave mark for WalletConnect */
function WaveIcon() {
  return (
    <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 17 C15 9 25 9 31 17" />
      <path d="M7 24 L14 31 L20 24 L26 31 L33 24" />
    </svg>
  );
}

export default function WalletModal({
  open,
  onClose,
  onConnect,
  walletError,
  walletAddress,
  shortenedAddress,
}) {
  const dialogRef = useRef(null);
  const lastFocus = useRef(null);
  const closeTimer = useRef(null);
  const [closing, setClosing] = useState(false);

  /* Play a short exit animation, then tell the parent to close */
  const requestClose = useCallback(() => {
    if (closing) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      onClose();
      return;
    }
    setClosing(true);
    closeTimer.current = window.setTimeout(() => {
      setClosing(false);
      onClose();
    }, 200);
  }, [closing, onClose]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!open) return undefined;

    lastFocus.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        requestClose();
        return;
      }
      /* keep Tab focus inside the dialog */
      if (event.key === "Tab" && dialogRef.current) {
        const items = dialogRef.current.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (lastFocus.current && lastFocus.current.focus) lastFocus.current.focus();
    };
  }, [open, requestClose]);

  if (!open) return null;

  return (
    <>
      <style>{`
        .wm-backdrop {
          position: fixed;
          inset: 0;
          z-index: 200;
          display: grid;
          place-items: center;
          padding: 16px;
          background: radial-gradient(ellipse at 50% 40%, rgba(0, 40, 120, .35), rgba(2, 6, 17, .86) 70%);
          -webkit-backdrop-filter: blur(8px);
          backdrop-filter: blur(8px);
          animation: wmFade .25s ease both;
        }
        .wm-backdrop.is-closing { animation: wmFadeOut .2s ease forwards; }
        @keyframes wmFade    { from { opacity: 0; } to { opacity: 1; } }
        @keyframes wmFadeOut { to   { opacity: 0; } }

        /* ---------- Dialog (also the size container) ---------- */
        .wm-dialog {
          container: wm / inline-size;
          width: min(100%, 660px);
          outline: none;
          filter: drop-shadow(0 0 18px rgba(0, 120, 255, .55));
          animation: wmIn .5s cubic-bezier(.2, .9, .25, 1.08) both, wmGlow 4.5s 0.6s ease-in-out infinite;
        }
        .wm-backdrop.is-closing .wm-dialog { animation: wmOut .2s ease forwards; }
        @keyframes wmIn {
          from { opacity: 0; transform: translateY(26px) scale(.94); }
          to   { opacity: 1; transform: none; }
        }
        @keyframes wmOut { to { opacity: 0; transform: translateY(14px) scale(.97); } }
        @keyframes wmGlow {
          0%, 100% { filter: drop-shadow(0 0 14px rgba(0, 120, 255, .45)); }
          50%      { filter: drop-shadow(0 0 26px rgba(0, 140, 255, .8)); }
        }

        /* Chamfered neon frame: blue edge with gold at top-right and bottom-left */
        .wm-shell {
          --cut: clamp(16px, 4.2cqw, 28px);
          display: flex;
          max-height: calc(100vh - 32px);
          max-height: calc(100dvh - 32px);
          padding: 3px;
          background:
            linear-gradient(225deg, #ffb52e 0 16%, transparent 16%),
            linear-gradient(45deg, #ffb52e 0 16%, transparent 16%),
            linear-gradient(135deg, #35aaff, #1457ff 45%, #2a8bff);
          clip-path: polygon(
            var(--cut) 0, calc(100% - var(--cut)) 0, 100% var(--cut),
            100% calc(100% - var(--cut)), calc(100% - var(--cut)) 100%,
            var(--cut) 100%, 0 calc(100% - var(--cut)), 0 var(--cut)
          );
        }

        .wm-inner {
          position: relative;
          flex: 1;
          min-width: 0;
          overflow-y: auto;
          overscroll-behavior: contain;
          padding: clamp(18px, 5cqw, 34px) clamp(16px, 5.5cqw, 36px) clamp(16px, 4.5cqw, 28px);
          background:
            radial-gradient(ellipse at 85% 10%, rgba(0, 110, 255, .28), transparent 50%),
            radial-gradient(ellipse at 0% 100%, rgba(255, 170, 30, .1), transparent 45%),
            linear-gradient(170deg, #07122e 0%, #030a1c 100%);
          clip-path: polygon(
            calc(var(--cut) - 2px) 0, calc(100% - var(--cut) + 2px) 0, 100% calc(var(--cut) - 2px),
            100% calc(100% - var(--cut) + 2px), calc(100% - var(--cut) + 2px) 100%,
            calc(var(--cut) - 2px) 100%, 0 calc(100% - var(--cut) + 2px), 0 calc(var(--cut) - 2px)
          );
          scrollbar-width: thin;
          scrollbar-color: #2a6fe0 transparent;
        }

        /* subtle tech grid */
        .wm-inner::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: .12;
          background-image:
            linear-gradient(rgba(60, 130, 255, .5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(60, 130, 255, .5) 1px, transparent 1px);
          background-size: 34px 34px;
          -webkit-mask-image: radial-gradient(ellipse at 70% 20%, #000, transparent 70%);
          mask-image: radial-gradient(ellipse at 70% 20%, #000, transparent 70%);
        }
        .wm-inner > * { position: relative; }

        /* staggered entrance */
        .wm-rise {
          animation: wmRise .55s cubic-bezier(.2, .8, .2, 1) backwards;
          animation-delay: calc(var(--d, 0) * 80ms + 150ms);
        }
        @keyframes wmRise {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: none; }
        }

        /* ---------- Top row ---------- */
        .wm-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 14px;
        }

        .wm-tab-shell {
          padding: 2px;
          background: linear-gradient(135deg, #35aaff, #1457ff);
          clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%);
          border-radius: 14px 0 0 14px;
        }
        .wm-tab {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 9px 38px 9px 10px;
          background: linear-gradient(180deg, #0b2260, #061436);
          clip-path: polygon(0 0, calc(100% - 19px) 0, 100% 50%, calc(100% - 19px) 100%, 0 100%);
          border-radius: 12px 0 0 12px;
        }
        .wm-tab-icon {
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          border: 1.5px solid rgba(80, 170, 255, .9);
          border-radius: 11px;
          color: #8fd0ff;
          background: linear-gradient(145deg, #0f3a9a, #071a4a);
          box-shadow: 0 0 14px rgba(30, 130, 255, .55);
        }
        .wm-tab-text {
          position: relative;
          padding-bottom: 5px;
          font-size: clamp(13px, 2.9cqw, 18px);
          font-style: italic;
          font-weight: 800;
          letter-spacing: .5px;
          white-space: nowrap;
        }
        .wm-tab-text i {
          font-style: italic;
          background: linear-gradient(180deg, #fff, #aeb9d4);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .wm-tab-text b {
          font-weight: 800;
          background: linear-gradient(180deg, #ffe27a, #f5a300);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .wm-tab-text::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 70%;
          height: 2px;
          background: linear-gradient(90deg, #ffb52e, transparent);
          box-shadow: 0 0 8px rgba(255, 170, 30, .7);
        }

        .wm-close {
          display: grid;
          place-items: center;
          flex: 0 0 auto;
          width: clamp(38px, 7.5cqw, 48px);
          height: clamp(38px, 7.5cqw, 48px);
          color: #fff;
          cursor: pointer;
          border: 2px solid rgba(60, 150, 255, .9);
          border-radius: 13px;
          background: linear-gradient(145deg, #0c2a78, #051231);
          box-shadow: 0 0 16px rgba(30, 130, 255, .5), inset 0 0 12px rgba(30, 130, 255, .2);
          transition: transform .3s ease, box-shadow .3s ease, border-color .3s ease;
        }
        .wm-close svg { transition: transform .35s ease; }
        .wm-close:hover,
        .wm-close:focus-visible {
          border-color: #8fd0ff;
          box-shadow: 0 0 26px rgba(60, 160, 255, .85), inset 0 0 14px rgba(30, 130, 255, .3);
          outline: none;
        }
        .wm-close:hover svg { transform: rotate(90deg); }

        /* ---------- Hero ---------- */
        .wm-hero {
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: center;
          gap: clamp(8px, 3cqw, 20px);
          margin-top: clamp(4px, 1.5cqw, 10px);
        }

        .wm-hero h2 {
          margin: 0;
          font-size: clamp(30px, 8.4cqw, 56px);
          font-style: italic;
          font-weight: 800;
          line-height: 1.08;
          letter-spacing: -1px;
        }
        .wm-hero h2 .w {
          background: linear-gradient(180deg, #fff 25%, #aab6d0);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .wm-hero h2 .g {
          background: linear-gradient(180deg, #ffe27a 10%, #f5a300);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          filter: drop-shadow(0 0 14px rgba(255, 170, 30, .35));
        }
        .wm-underline {
          display: block;
          width: clamp(60px, 16cqw, 110px);
          height: 3px;
          margin: 8px 0 14px;
          border-radius: 3px;
          background: linear-gradient(90deg, #ffb52e, transparent);
          box-shadow: 0 0 10px rgba(255, 170, 30, .7);
        }
        .wm-intro {
          margin: 0;
          max-width: 420px;
          color: #cfd9ee;
          font-size: clamp(12.5px, 2.5cqw, 16px);
          line-height: 1.6;
        }

        .wm-pedestal {
          width: clamp(104px, 31cqw, 210px);
          height: auto;
          display: block;
          margin-top: -10px;
          filter: drop-shadow(0 10px 22px rgba(0, 110, 255, .5));
          animation: wmFloat 6s ease-in-out infinite;
        }
        @keyframes wmFloat {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-8px); }
        }

        /* ---------- Options ---------- */
        .wm-options { display: grid; gap: clamp(10px, 2.4cqw, 16px); margin-top: clamp(14px, 3.4cqw, 22px); }

        .wm-option {
          position: relative;
          overflow: hidden;
          width: 100%;
          display: grid;
          grid-template-columns: auto 1fr auto;
          grid-template-areas: "icon copy badge";
          align-items: center;
          gap: clamp(10px, 2.6cqw, 18px);
          padding: clamp(10px, 2.4cqw, 15px) clamp(12px, 3cqw, 20px);
          border: 2px solid rgba(40, 140, 255, .9);
          border-radius: 18px;
          background: linear-gradient(100deg, rgba(10, 44, 120, .55), rgba(5, 16, 50, .92) 55%);
          box-shadow: 0 0 20px rgba(20, 110, 255, .4), inset 0 0 22px rgba(20, 110, 255, .1);
          color: #fff;
          font: inherit;
          text-align: left;
          cursor: pointer;
          transition: transform .3s ease, box-shadow .3s ease, border-color .3s ease;
        }
        .wm-option.primary {
          border-color: rgba(255, 190, 50, .95);
          background: linear-gradient(100deg, rgba(70, 45, 0, .3), rgba(6, 18, 56, .92) 45%);
          box-shadow: 0 0 24px rgba(255, 170, 30, .35), inset 0 0 24px rgba(255, 170, 30, .08);
          animation: goldPulse 3.8s ease-in-out infinite;
        }
        @keyframes goldPulse {
          0%, 100% { box-shadow: 0 0 18px rgba(255, 170, 30, .28), inset 0 0 20px rgba(255, 170, 30, .06); }
          50%      { box-shadow: 0 0 34px rgba(255, 170, 30, .6),  inset 0 0 26px rgba(255, 170, 30, .12); }
        }
        /* light sweep across the primary option */
        .wm-option.primary::after {
          content: "";
          position: absolute;
          top: 0; bottom: 0;
          left: -40%;
          width: 30%;
          background: linear-gradient(100deg, transparent, rgba(255, 220, 130, .18), transparent);
          transform: skewX(-20deg);
          animation: optSweep 5.5s ease-in-out infinite;
          pointer-events: none;
        }
        @keyframes optSweep {
          0%, 55% { left: -40%; }
          100%    { left: 130%; }
        }

        .wm-option:not(:disabled):hover { transform: translateY(-3px); }
        .wm-option.primary:not(:disabled):hover { box-shadow: 0 8px 36px rgba(255, 170, 30, .6), inset 0 0 26px rgba(255, 170, 30, .14); }
        .wm-option:focus-visible { outline: 2px solid #8fd0ff; outline-offset: 3px; }
        .wm-option:disabled { cursor: not-allowed; }

        .wm-option-icon {
          grid-area: icon;
          display: grid;
          place-items: center;
          width: clamp(44px, 10cqw, 60px);
          height: clamp(44px, 10cqw, 60px);
          border: 2px solid rgba(60, 150, 255, .9);
          border-radius: 15px;
          background: linear-gradient(145deg, #0f3a9a, #071a4a);
          box-shadow: 0 0 16px rgba(30, 130, 255, .5), inset 0 0 12px rgba(30, 130, 255, .25);
        }
        .wm-option-copy { grid-area: copy; display: grid; gap: 3px; min-width: 0; }
        .wm-option-copy strong {
          font-size: clamp(14.5px, 3.1cqw, 21px);
          font-weight: 700;
          line-height: 1.25;
        }
        .wm-option-copy small {
          color: #cfd9ee;
          font-size: clamp(12px, 2.3cqw, 15.5px);
          line-height: 1.35;
        }

        .wm-badge {
          grid-area: badge;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 8px clamp(10px, 2.2cqw, 16px);
          border: 2px solid;
          border-radius: 999px;
          font-size: clamp(11px, 2.1cqw, 14px);
          font-weight: 800;
          letter-spacing: .5px;
          white-space: nowrap;
        }
        .wm-badge.gold {
          color: #ffd54d;
          border-color: rgba(255, 190, 50, .95);
          background: rgba(70, 45, 0, .3);
          box-shadow: 0 0 14px rgba(255, 170, 30, .45);
        }
        .wm-badge.cyan {
          color: #3fe0ff;
          border-color: rgba(34, 211, 255, .9);
          background: rgba(0, 50, 90, .3);
          box-shadow: 0 0 14px rgba(34, 211, 255, .4);
        }

        /* ---------- Messages & footer ---------- */
        .wm-msg {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 14px 0 0;
          padding: 11px 14px;
          border-radius: 12px;
          font-size: clamp(12px, 2.3cqw, 14px);
          line-height: 1.5;
        }
        .wm-msg.error {
          color: #ffd7dc;
          border: 1px solid rgba(255, 90, 110, .55);
          background: linear-gradient(90deg, rgba(120, 10, 30, .55), rgba(60, 8, 26, .5));
        }
        .wm-msg.ok {
          color: #c9ffe1;
          border: 1px solid rgba(60, 220, 140, .5);
          background: rgba(10, 70, 40, .4);
        }

        .wm-foot {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: clamp(12px, 3cqw, 18px);
          padding: 10px 16px 10px 12px;
          border: 1.5px solid rgba(40, 120, 255, .6);
          border-radius: 16px;
          background: rgba(5, 18, 56, .7);
          color: #d6e1f5;
          font-size: clamp(11.5px, 2.2cqw, 14.5px);
          line-height: 1.5;
        }
        .wm-foot svg { color: #ffc83d; flex-shrink: 0; filter: drop-shadow(0 0 6px rgba(255, 190, 30, .5)); }

        /* ---------- Responsive (dialog's own width) ---------- */
        @container wm (max-width: 460px) {
          .wm-tab { padding-right: 30px; gap: 9px; }
          .wm-tab-icon { width: 32px; height: 32px; border-radius: 9px; }
          .wm-option { border-radius: 16px; }
        }

        @container wm (max-width: 400px) {
          .wm-hero { grid-template-columns: 1fr; }
          .wm-pedestal {
            position: absolute;
            top: -2px;
            right: 0;
            width: 92px;
            margin: 0;
          }
          .wm-hero h2 { padding-right: 100px; }
          .wm-intro { padding-right: 0; }
          .wm-option {
            grid-template-columns: auto 1fr;
            grid-template-areas:
              "icon copy"
              "badge badge";
            row-gap: 10px;
          }
          .wm-badge { justify-self: start; }
        }

        @container wm (max-width: 330px) {
          .wm-pedestal { display: none; }
          .wm-hero h2 { padding-right: 0; }
          .wm-tab-text { font-size: 12px; }
        }

        @media (max-height: 600px) {
          .wm-pedestal { display: none; }
          .wm-hero h2 { padding-right: 0; }
        }

        @media (prefers-reduced-motion: reduce) {
          .wm-backdrop, .wm-dialog, .wm-rise, .wm-pedestal,
          .wm-option.primary, .wm-option.primary::after { animation: none !important; }
          .wm-close svg, .wm-option, .wm-close { transition: none; }
        }
      `}</style>

      <div
        className={`wm-backdrop${closing ? " is-closing" : ""}`}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) requestClose();
        }}
      >
        <section
          ref={dialogRef}
          className="wm-dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wallet-modal-title"
          tabIndex={-1}
        >
          <div className="wm-shell">
            <div className="wm-inner">
              <div className="wm-top wm-rise" style={{ "--d": 0 }}>
                <div className="wm-tab-shell">
                  <div className="wm-tab">
                    <span className="wm-tab-icon">
                      <Wallet size={20} />
                    </span>
                    <span className="wm-tab-text">
                      <i>BRIDDER</i> <b>WALLET</b>
                    </span>
                  </div>
                </div>

                <button
                  className="wm-close"
                  onClick={requestClose}
                  aria-label="Close wallet selection"
                >
                  <X size={22} strokeWidth={3} />
                </button>
              </div>

              <div className="wm-hero">
                <div className="wm-hero-copy wm-rise" style={{ "--d": 1 }}>
                  <h2 id="wallet-modal-title">
                    <span className="w">Choose a</span> <span className="g">Wallet</span>
                  </h2>
                  <span className="wm-underline" aria-hidden="true" />
                  <p className="wm-intro">
                    Connect a wallet to view your account. This preview will not send
                    transactions or request approvals.
                  </p>
                </div>
                <img
                  className="wm-pedestal wm-rise"
                  style={{ "--d": 2 }}
                  src={walletPedestal}
                  alt=""
                  aria-hidden="true"
                />
              </div>

              <div className="wm-options">
                <button
                  className="wm-option primary wm-rise"
                  style={{ "--d": 3 }}
                  onClick={onConnect}
                >
                  <span className="wm-option-icon">
                    <FoxIcon />
                  </span>
                  <span className="wm-option-copy">
                    <strong>MetaMask / Browser Wallet</strong>
                    <small>Use an installed compatible wallet.</small>
                  </span>
                  <span className="wm-badge gold">
                    <Check size={16} strokeWidth={3} /> INJECTED
                  </span>
                </button>

                <button className="wm-option wm-rise" style={{ "--d": 4 }} disabled>
                  <span className="wm-option-icon">
                    <WaveIcon />
                  </span>
                  <span className="wm-option-copy">
                    <strong>WalletConnect</strong>
                    <small>Mobile wallet connection.</small>
                  </span>
                  <span className="wm-badge cyan">
                    <Clock size={16} strokeWidth={2.6} /> COMING SOON
                  </span>
                </button>
              </div>

              {walletError && (
                <p className="wm-msg error" role="alert">
                  {walletError}
                </p>
              )}
              {walletAddress && (
                <p className="wm-msg ok">
                  <Check size={16} /> Connected · {shortenedAddress}
                </p>
              )}

              <div className="wm-foot wm-rise" style={{ "--d": 5 }}>
                <ShieldCheck size={28} />
                <span>
                  Never share your recovery phrase. Wallet connection only requests
                  account access.
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}