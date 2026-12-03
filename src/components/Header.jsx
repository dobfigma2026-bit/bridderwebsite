import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Wallet,
  X,
} from "lucide-react";

/* Edit navigation labels and section links here. */
const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "how-it-works", label: "How it Works" },
  { id: "pools", label: "Pool Levels" },
  { id: "faq", label: "FAQ" },
];

/* Slanted blue wedge + gold edge (defined outside the component so it never remounts) */
function Corner({ side }) {
  return (
    <svg
      className={`corner corner-${side}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`wedge-${side}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1f7dff" />
          <stop offset="1" stopColor="#06235a" />
        </linearGradient>
        <linearGradient id={`gold-${side}`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd84c" stopOpacity="0" />
          <stop offset="0.55" stopColor="#ffd84c" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffd84c" />
        </linearGradient>
      </defs>
      <polygon
        points="0,0 100,0 14,100 0,100"
        fill={`url(#wedge-${side})`}
        opacity="0.9"
      />
      <line
        x1="100"
        y1="0"
        x2="14"
        y2="100"
        stroke={`url(#gold-${side})`}
        strokeWidth="1.6"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export default function Header({
  menuOpen,
  setMenuOpen,
  walletAddress,
  shortenedAddress,
  connectWallet,
}) {
  const closeMenu = () => setMenuOpen(false);

  const headerRef = useRef(null);
  const navRef = useRef(null);
  const linkRefs = useRef([]);
  const scrollLock = useRef(false);
  const tapInfo = useRef({ touch: false, wasOpen: false });

  const [activeId, setActiveId] = useState("home");
  const [hoverId, setHoverId] = useState(null);
  const [openDd, setOpenDd] = useState(null); // desktop dropdown
  const [openGroup, setOpenGroup] = useState(null); // mobile accordion
  const [scrolled, setScrolled] = useState(false);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });

  /* ---------- Scroll state ---------- */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---------- Active section (paused while a click-scroll is running) ---------- */
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    );
    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (scrollLock.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /* ---------- Smooth scroll that accounts for the sticky header ---------- */
  const goTo = (e, href, id) => {
    if (id) setActiveId(id);
    setOpenDd(null);
    closeMenu();

    if (!href || !href.startsWith("#")) return;
    const el = document.getElementById(href.slice(1));
    if (!el) return; // let the browser handle it

    e.preventDefault();
    const offset = (headerRef.current?.offsetHeight || 80) + 24;
    const top =
      href === "#home"
        ? 0
        : Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    scrollLock.current = true;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    window.history.replaceState(null, "", href);
    window.setTimeout(() => (scrollLock.current = false), 900);
  };

  /* ---------- Sliding pill ---------- */
  const targetId = hoverId || activeId;

  const measurePill = () => {
    const index = NAV_LINKS.findIndex((l) => l.id === targetId);
    const el = linkRefs.current[index];
    const nav = navRef.current;
    if (!el || !nav || el.offsetParent === null) return;
    const a = el.getBoundingClientRect();
    const n = nav.getBoundingClientRect();
    setPill({ left: a.left - n.left, width: a.width, ready: true });
  };

  useLayoutEffect(measurePill, [targetId]);

  useEffect(() => {
    window.addEventListener("resize", measurePill);
    if (document.fonts?.ready) document.fonts.ready.then(measurePill);
    return () => window.removeEventListener("resize", measurePill);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetId]);

  /* ---------- Outside click, Escape ---------- */
  useEffect(() => {
    const closeAll = () => {
      setOpenDd(null);
      setMenuOpen(false);
    };
    const onDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) closeAll();
    };
    const onKey = (e) => e.key === "Escape" && closeAll();
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown, { passive: true });
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [setMenuOpen]);

  /* ---------- Lock page scroll while the mobile panel is open ---------- */
  useEffect(() => {
    if (!menuOpen || window.innerWidth > 768) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  /* Reset the accordion when the panel closes */
  useEffect(() => {
    if (!menuOpen) setOpenGroup(null);
  }, [menuOpen]);

  const walletLabel = walletAddress ? shortenedAddress : null;

  return (
    <>
      <style>{`
        .header-wrap {
          position: sticky;
          top: 0;
          z-index: 100;
          padding-top: calc(12px + env(safe-area-inset-top, 0px));
          padding-left: clamp(10px, 1.5vw, 24px);
          padding-right: clamp(10px, 1.5vw, 24px);
          pointer-events: none;
        }

        .header {
          --corner: 96px;
          --blue: 0, 132, 255;

          pointer-events: auto;
          position: relative;
          width: 100%;
          min-height: 78px;
          padding: 0 clamp(18px, 2.25vw, 34px);
          display: flex;
          align-items: center;
          gap: 18px;
          background:
            radial-gradient(ellipse at 8% 0%, rgba(20, 100, 255, .34), transparent 46%),
            radial-gradient(ellipse at 88% 100%, rgba(0, 110, 255, .24), transparent 55%),
            #060817;
          border: 1px solid rgba(var(--blue), 0.4);
          border-radius: 22px;
          box-shadow:
            0 10px 30px rgba(0, 90, 255, 0.28),
            0 0 22px rgba(0, 110, 255, 0.14);
          transition: min-height .35s cubic-bezier(.4, 0, .2, 1), box-shadow .35s ease;
          animation: headerIn .8s cubic-bezier(.2, .8, .2, 1) backwards;
        }

        .header.is-scrolled {
          min-height: 62px;
          box-shadow:
            0 16px 40px rgba(0, 0, 0, 0.5),
            0 8px 34px rgba(0, 100, 255, 0.4);
        }

        @keyframes headerIn {
          from { opacity: 0; transform: translateY(-18px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* One orchestrated load sequence: pieces settle in left to right */
        .brand, .nav-item, .actions > * {
          animation: itemIn .6s cubic-bezier(.2, .8, .2, 1) backwards;
          animation-delay: calc(var(--d, 0) * 70ms + 250ms);
        }
        @keyframes itemIn {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ---------- Background art ---------- */
        .header-bg {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          overflow: hidden;
          pointer-events: none;
        }

        .corner {
          position: absolute;
          top: 0;
          height: 100%;
          width: var(--corner);
        }
        .corner-l { left: 0; }
        .corner-r { right: 0; transform: scaleX(-1); }

        .glow-line {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 3px;
          background: linear-gradient(
            90deg,
            rgba(0, 120, 255, 0) 0%,
            rgba(0, 130, 255, 0.85) 18%,
            #4cc3ff 50%,
            rgba(0, 130, 255, 0.85) 82%,
            rgba(0, 120, 255, 0) 100%
          );
          box-shadow: 0 0 18px 2px rgba(0, 140, 255, 0.7);
          animation: glowPulse 4s ease-in-out infinite;
        }

        .glow-line::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.9),
            transparent
          );
          background-size: 22% 100%;
          background-repeat: no-repeat;
          animation: beam 5.5s ease-in-out infinite;
        }

        @keyframes glowPulse {
          0%, 100% { opacity: .85; }
          50%      { opacity: 1; }
        }
        @keyframes beam {
          0%   { background-position: -40% 0; }
          100% { background-position: 140% 0; }
        }

        /* ---------- Brand ---------- */
        .brand {
          position: relative;
          display: block;
          flex-shrink: 0;
          width: 230px;
          min-width: 90px;
          line-height: 0;
          border-radius: 8px;
          transition: width .35s ease, transform .3s ease, filter .3s ease;
        }
        .header.is-scrolled .brand { width: 205px; }
        .brand:hover {
          transform: scale(1.03);
          filter: drop-shadow(0 0 12px rgba(0, 140, 255, 0.55));
        }
        .brand img { width: 100%; height: auto; display: block; object-fit: contain; }

        .divider {
          width: 1px;
          height: 38px;
          flex-shrink: 0;
          margin: 0 6px;
          background: linear-gradient(180deg, transparent, rgba(80, 150, 255, 0.55), transparent);
        }

        /* ---------- Nav ---------- */
        .nav {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 4px;
          flex: 1;
          min-width: 0;
        }

        .nav-pill {
          position: absolute;
          top: 50%;
          left: 0;
          height: 40px;
          margin-top: -20px;
          border-radius: 30px;
          background: linear-gradient(180deg, #0b7bf0 0%, #054aa8 100%);
          border: 1px solid rgba(110, 190, 255, 0.7);
          box-shadow:
            0 0 18px rgba(0, 130, 255, 0.55),
            inset 0 1px 0 rgba(255, 255, 255, 0.35);
          opacity: 0;
          pointer-events: none;
          transition:
            transform .45s cubic-bezier(.3, 1.2, .4, 1),
            width .45s cubic-bezier(.3, 1.2, .4, 1),
            opacity .3s ease;
        }
        .nav-pill.is-ready { opacity: 1; }

        .nav-item { position: relative; display: flex; }

        .nav-link {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          height: 40px;
          padding: 0 16px;
          color: #dbe6fb;
          text-decoration: none;
          font-size: 14.5px;
          font-weight: 600;
          border-radius: 30px;
          white-space: nowrap;
          transition: color .25s ease;
        }
        .nav-link:hover, .nav-link.active,
        .nav-link:focus-visible { color: #ffb800; }

        .chev { transition: transform .3s ease; opacity: .85; flex-shrink: 0; }
        .nav-item.is-open .chev { transform: rotate(180deg); }

        /* ---------- Dropdowns ---------- */
        .dropdown {
          position: absolute;
          top: calc(100% + 14px);
          left: 50%;
          min-width: 230px;
          padding: 8px;
          display: flex;
          flex-direction: column;
          gap: 2px;
          background: rgba(6, 14, 36, 0.97);
          -webkit-backdrop-filter: blur(14px);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(var(--blue), 0.45);
          border-radius: 14px;
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.55), 0 0 22px rgba(0, 110, 255, 0.18);
          opacity: 0;
          visibility: hidden;
          transform: translate(-50%, -8px) scale(.97);
          transform-origin: top center;
          transition: opacity .25s ease, transform .3s cubic-bezier(.2, .8, .2, 1), visibility 0s linear .25s;
        }

        /* hover bridge so the menu stays open while the pointer crosses the gap */
        .dropdown::before {
          content: "";
          position: absolute;
          left: 0; right: 0; top: -16px; height: 16px;
        }

        .nav-item.is-open > .dropdown,
        .dropdown.is-open {
          opacity: 1;
          visibility: visible;
          transform: translate(-50%, 0) scale(1);
          transition-delay: 0s;
        }

        .dropdown a,
        .dropdown button {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          width: 100%;
          padding: 11px 14px;
          color: #cdd9f1;
          background: none;
          border: 0;
          border-radius: 9px;
          font: inherit;
          font-size: 13.5px;
          font-weight: 600;
          text-align: left;
          text-decoration: none;
          cursor: pointer;
          transition: background .2s ease, color .2s ease, padding-left .2s ease;
        }
        .dropdown a:hover,
        .dropdown button:hover,
        .dropdown a:focus-visible,
        .dropdown button:focus-visible {
          color: #fff;
          background: rgba(0, 119, 255, 0.2);
          padding-left: 18px;
        }

        .is-open > a,
        .is-open > button { animation: ddIn .35s cubic-bezier(.2, .8, .2, 1) backwards; animation-delay: calc(var(--k, 0) * 45ms + 60ms); }
        @keyframes ddIn {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ---------- Right side ---------- */
        .actions {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-left: auto;
          flex-shrink: 0;
        }

        .lang { position: relative; }

        .lang .dropdown {
          left: auto;
          right: 0;
          min-width: 180px;
          transform: translate(0, -8px) scale(.97);
          transform-origin: top right;
        }
        .dropdown.is-open { transform: translate(0, 0) scale(1); }

        .menu-toggle {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          background: rgba(10, 30, 80, 0.55);
          border: 1px solid rgba(var(--blue), 0.55);
          cursor: pointer;
          transition: background .25s ease, border-color .25s ease, box-shadow .25s ease;
        }
        .menu-toggle:hover {
          background: rgba(0, 119, 255, 0.25);
          border-color: rgba(90, 180, 255, 0.8);
          box-shadow: 0 0 16px rgba(0, 119, 255, 0.35);
        }

        .header-connect {
          position: relative;
          overflow: hidden;
          height: 46px;
          padding: 0 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          white-space: nowrap;
          border: 1px solid #f3c845;
          border-radius: 12px;
          background: linear-gradient(135deg, #ffe066 0%, #f0b416 55%, #c98a05 100%);
          color: #1a1405;
          font: inherit;
          font-size: 14px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 0 20px rgba(255, 190, 30, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.5);
          transition: transform .3s ease, box-shadow .3s ease;
        }
        .header-connect::before {
          content: "";
          position: absolute;
          top: 0; bottom: 0;
          left: -60%;
          width: 40%;
          background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.6), transparent);
          transform: skewX(-20deg);
          transition: left .7s ease;
        }
        .header-connect:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 28px rgba(255, 190, 30, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.5);
        }
        .header-connect:hover::before { left: 130%; }
        .header-connect:active { transform: translateY(0) scale(.97); }
        .header-connect svg { flex-shrink: 0; transition: transform .3s ease; }
        .header-connect:hover .arrow { transform: translateX(4px); }
        .label-short { display: none; }

        .status-dot {
          width: 9px; height: 9px;
          border-radius: 50%;
          background: #16a34a;
          animation: ping 2s ease-out infinite;
          flex-shrink: 0;
        }
        @keyframes ping {
          0%   { box-shadow: 0 0 0 0 rgba(22, 163, 74, 0.6); }
          80%, 100% { box-shadow: 0 0 0 8px rgba(22, 163, 74, 0); }
        }

        .menu-toggle {
          position: relative;
          width: 46px;
          height: 46px;
          border-radius: 12px;
        }
        .menu-toggle svg {
          position: absolute;
          transition: transform .35s cubic-bezier(.4, 0, .2, 1), opacity .25s ease;
        }
        .menu-toggle .icon-menu  { opacity: 1; transform: rotate(0) scale(1); }
        .menu-toggle .icon-close { opacity: 0; transform: rotate(-90deg) scale(.5); }
        .menu-toggle.is-open .icon-menu  { opacity: 0; transform: rotate(90deg) scale(.5); }
        .menu-toggle.is-open .icon-close { opacity: 1; transform: rotate(0) scale(1); }

        /* ---------- Menu panel (hamburger) ---------- */
        .menu-panel {
          position: absolute;
          top: calc(100% + 12px);
          right: 0;
          width: 320px;
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          background: rgba(6, 14, 36, 0.97);
          -webkit-backdrop-filter: blur(14px);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(var(--blue), 0.45);
          border-radius: 16px;
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.55), 0 0 22px rgba(0, 110, 255, 0.18);
          max-height: calc(100vh - 120px);
          max-height: calc(100dvh - 120px);
          overflow-y: auto;
          overscroll-behavior: contain;
          opacity: 0;
          visibility: hidden;
          transform: translateY(-10px) scale(.98);
          transform-origin: top right;
          transition: opacity .3s ease, transform .3s cubic-bezier(.2, .8, .2, 1), visibility 0s linear .3s;
        }
        .menu-panel.is-open {
          opacity: 1;
          visibility: visible;
          transform: translateY(0) scale(1);
          transition-delay: 0s;
        }

        .panel-item {
          opacity: 0;
          transform: translateX(-12px);
          transition: opacity .3s ease, transform .3s ease;
        }
        .menu-panel.is-open .panel-item {
          opacity: 1;
          transform: translateX(0);
          transition-delay: calc(var(--i) * 45ms + 70ms);
        }

        .panel-row { display: flex; align-items: stretch; gap: 4px; }

        .panel-link {
          flex: 1;
          display: block;
          padding: 13px 16px;
          color: #dbe6fb;
          text-decoration: none;
          font-size: 15px;
          font-weight: 600;
          border-radius: 10px;
          transition: background .25s ease, color .25s ease;
        }
        .panel-link:hover { background: rgba(0, 119, 255, 0.16); color: #fff; }
        .panel-link.active {
          color: #fff;
          background: rgba(0, 119, 255, 0.22);
          box-shadow: inset 3px 0 0 #3da0ff;
        }

        .panel-toggle {
          width: 46px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #cdd9f1;
          background: rgba(10, 30, 80, 0.45);
          border: 1px solid rgba(var(--blue), 0.35);
          border-radius: 10px;
          cursor: pointer;
          transition: background .25s ease;
        }
        .panel-toggle:hover { background: rgba(0, 119, 255, 0.25); }
        .panel-toggle svg { transition: transform .3s ease; }
        .panel-toggle[aria-expanded="true"] svg { transform: rotate(180deg); }

        /* Accordion body: animates height without measuring */
        .panel-sub {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows .35s cubic-bezier(.4, 0, .2, 1);
        }
        .panel-sub.is-open { grid-template-rows: 1fr; }
        .panel-sub > div { overflow: hidden; display: flex; flex-direction: column; }

        .panel-sub a {
          padding: 10px 16px 10px 32px;
          color: #9fb2d6;
          font-size: 13.5px;
          font-weight: 500;
          text-decoration: none;
          border-radius: 9px;
          transition: background .2s ease, color .2s ease;
        }
        .panel-sub a:first-child { margin-top: 4px; }
        .panel-sub a:hover { background: rgba(0, 119, 255, 0.16); color: #fff; }

        /* ---------- Focus ---------- */
        .nav-link:focus-visible,
        .brand:focus-visible,
        .header-connect:focus-visible,
        .menu-toggle:focus-visible,
        .panel-link:focus-visible,
        .panel-toggle:focus-visible,
        .panel-sub a:focus-visible {
          outline: 2px solid #5bb4ff;
          outline-offset: 3px;
        }

        /* Hamburger + panel are mobile/tablet only */
        .menu-toggle, .menu-panel { display: none; }

        /* ---------- Responsive ---------- */
        @media (max-width: 1280px) {
          .header { --corner: 80px; gap: 14px; }
          .brand { width: 200px; }
          .header.is-scrolled .brand { width: 182px; }
          .nav-link { padding: 0 14px; font-size: 14px; }
        }

        @media (max-width: 1180px) {
          .header { --corner: 64px; gap: 10px; }
          .brand, .header.is-scrolled .brand { width: 160px; }
          .nav { gap: 2px; }
          .nav-link { padding: 0 11px; font-size: 13.5px; gap: 5px; }
          .divider { margin: 0 2px; }
          .actions { gap: 10px; }
          .header-connect { padding: 0 14px; }
        }

        @media (max-width: 1100px) {
          .nav, .divider { display: none; }
          .menu-toggle { display: inline-flex; }
          .menu-panel { display: flex; }
          .brand, .header.is-scrolled .brand { width: 180px; }
        }

        @media (max-width: 768px) {
          .header { --corner: 34px; height: 64px; min-height: 64px; border-radius: 16px; }
          .header.is-scrolled { height: 58px; min-height: 58px; }
          .brand, .header.is-scrolled .brand { width: 150px; }
          .menu-panel { left: 0; width: auto; }
          .header-connect { height: 42px; font-size: 12.5px; padding: 0 12px; }
          .menu-toggle { width: 42px; height: 42px; }
        }

        @media (max-width: 640px) {
          .lang { display: none; }
        }

        @media (max-width: 480px) {
          .header { --corner: 26px; gap: 8px; }
          .brand, .header.is-scrolled .brand { width: 118px; }
          .actions { gap: 8px; }
          .header-connect { gap: 6px; padding: 0 9px; font-size: 11.5px; }
          .header-connect .arrow { display: none; }
          .menu-toggle { width: 40px; height: 40px; }
        }

        @media (max-width: 400px) {
          .label-full { display: none; }
          .label-short { display: inline; }
          .brand, .header.is-scrolled .brand { width: 105px; }
        }

        @media (max-width: 350px) {
          .brand, .header.is-scrolled .brand { width: 88px; }
          .header-connect { font-size: 10.5px; padding: 0 7px; }
          .header-connect > svg:first-child { display: none; }
        }

        @media (prefers-reduced-motion: reduce) {
          .header, .brand, .nav-item, .actions > *,
          .glow-line, .glow-line::after, .status-dot,
          .nav-pill, .nav-link, .chev, .dropdown, .dropdown a, .dropdown button,
          .menu-panel, .panel-item, .panel-sub, .panel-toggle svg,
          .header-connect, .header-connect::before, .menu-toggle svg {
            animation: none !important;
            transition-duration: .01ms !important;
            transition-delay: 0s !important;
          }
        }
      `}</style>

      <div className="header-wrap">
        <header
          ref={headerRef}
          className={`header container${scrolled ? " is-scrolled" : ""}`}
        >
          {/* Background artwork */}
          <div className="header-bg" aria-hidden="true">
            <Corner side="l" />
            <Corner side="r" />
            <span className="glow-line" />
          </div>

          {/* Logo */}
          <a
            className="brand"
            href="#home"
            aria-label="BRIDDER Home"
            style={{ "--d": 0 }}
            onClick={(e) => goTo(e, "#home", "home")}
          >
            <img src="/bridder-logo.webp" alt="BRIDDER Logo" />
          </a>

          <span className="divider" aria-hidden="true" />

          {/* Desktop navigation */}
          <nav
            ref={navRef}
            className="nav"
            aria-label="Primary navigation"
            onMouseLeave={() => setHoverId(null)}
          >
            <span
              className={`nav-pill${pill.ready ? " is-ready" : ""}`}
              style={{
                width: pill.width,
                transform: `translateX(${pill.left}px)`,
              }}
              aria-hidden="true"
            />
            {NAV_LINKS.map((link, i) => {
              const hasMenu = !!link.children;
              const isOpen = openDd === link.id;
              return (
                <div
                  key={link.id}
                  className={`nav-item${isOpen ? " is-open" : ""}`}
                  style={{ "--d": i + 1 }}
                  onMouseEnter={() => hasMenu && setOpenDd(link.id)}
                  onMouseLeave={() => setOpenDd(null)}
                  onFocus={() => hasMenu && setOpenDd(link.id)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) setOpenDd(null);
                  }}
                >
                  <a
                    href={`#${link.id}`}
                    ref={(el) => (linkRefs.current[i] = el)}
                    className={`nav-link${activeId === link.id ? " active" : ""}`}
                    aria-current={activeId === link.id ? "true" : undefined}
                    aria-haspopup={hasMenu ? "true" : undefined}
                    aria-expanded={hasMenu ? isOpen : undefined}
                    onMouseEnter={() => setHoverId(link.id)}
                    onFocus={() => setHoverId(link.id)}
                    onBlur={() => setHoverId(null)}
                    onPointerDown={(e) => {
                      tapInfo.current = {
                        touch: e.pointerType === "touch",
                        wasOpen: isOpen,
                      };
                    }}
                    onClick={(e) => {
                      // Touch: first tap opens the dropdown, second tap navigates
                      if (hasMenu && tapInfo.current.touch && !tapInfo.current.wasOpen) {
                        e.preventDefault();
                        setOpenDd(link.id);
                        return;
                      }
                      goTo(e, `#${link.id}`, link.id);
                    }}
                  >
                    {link.label}
                    {hasMenu && <ChevronDown className="chev" size={16} />}
                  </a>

                  {hasMenu && (
                    <div className={`dropdown${isOpen ? " is-open" : ""}`} role="menu">
                      {link.children.map((c, k) => (
                        <a
                          key={c.label}
                          href={c.href}
                          role="menuitem"
                          style={{ "--k": k }}
                          onClick={(e) => goTo(e, c.href, link.id)}
                        >
                          {c.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right-side actions */}
          <div className="actions">
            <button
              className="header-connect"
              style={{ "--d": NAV_LINKS.length + 2 }}
              onClick={connectWallet}
            >
              {walletAddress ? (
                <span className="status-dot" aria-hidden="true" />
              ) : (
                <Wallet size={18} />
              )}
              <span className="label-full">{walletLabel || "Connect Wallet"}</span>
              <span className="label-short">{walletLabel || "Connect"}</span>
              <ArrowRight className="arrow" size={17} />
            </button>

            <button
              className={`menu-toggle${menuOpen ? " is-open" : ""}`}
              style={{ "--d": NAV_LINKS.length + 3 }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="menu-panel"
            >
              <Menu className="icon-menu" size={22} />
              <X className="icon-close" size={22} />
            </button>
          </div>

          {/* Hamburger panel: accordion groups for dropdown links */}
          <div
            id="menu-panel"
            className={`menu-panel${menuOpen ? " is-open" : ""}`}
          >
            {NAV_LINKS.map((link, i) => {
              const hasMenu = !!link.children;
              const groupOpen = openGroup === link.id;
              return (
                <div className="panel-item" style={{ "--i": i }} key={link.id}>
                  <div className="panel-row">
                    <a
                      href={`#${link.id}`}
                      className={`panel-link${activeId === link.id ? " active" : ""}`}
                      aria-current={activeId === link.id ? "true" : undefined}
                      onClick={(e) => goTo(e, `#${link.id}`, link.id)}
                    >
                      {link.label}
                    </a>
                    {hasMenu && (
                      <button
                        className="panel-toggle"
                        aria-label={`${groupOpen ? "Collapse" : "Expand"} ${link.label}`}
                        aria-expanded={groupOpen}
                        aria-controls={`panel-sub-${link.id}`}
                        onClick={() => setOpenGroup(groupOpen ? null : link.id)}
                      >
                        <ChevronDown size={18} />
                      </button>
                    )}
                  </div>

                  {hasMenu && (
                    <div
                      id={`panel-sub-${link.id}`}
                      className={`panel-sub${groupOpen ? " is-open" : ""}`}
                    >
                      <div>
                        {link.children.map((c) => (
                          <a
                            key={c.label}
                            href={c.href}
                            tabIndex={groupOpen ? 0 : -1}
                            onClick={(e) => goTo(e, c.href, link.id)}
                          >
                            {c.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

          </div>
        </header>
      </div>
    </>
  );
}