import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ModelStrip from "./components/ModelStrip";
import About from "./components/About";
import Process from "./components/Process";
import Pools from "./components/Pools";
import SingleIncome from "./components/SingleIncome";
import Faq from "./components/Faq";
import WalletConnect from "./components/WalletConnect";
import WalletModal from "./components/WalletModal";
import RiskNotice from "./components/RiskNotice";
import Footer from "./components/Footer";
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");
  const [walletError, setWalletError] = useState("");
  const [network, setNetwork] = useState("");
  const [walletModalOpen, setWalletModalOpen] = useState(false);

  function openWalletModal() {
    setWalletError("");
    setWalletModalOpen(true);
  }

  const shortenedAddress = walletAddress
    ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`
    : "";

  async function connectWallet() {
    setWalletError("");
    if (!window.ethereum) {
      setWalletError("No browser wallet detected. Open this page with a compatible wallet or install MetaMask.");
      return;
    }
    try {
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      const chainId = await window.ethereum.request({ method: "eth_chainId" });
      setWalletAddress(accounts?.[0] || "");
      setNetwork(chainId === "0x38" ? "BNB Smart Chain" : `Other network (${chainId})`);
      setWalletModalOpen(false);
    } catch (error) {
      if (error?.code === 4001) setWalletError("Wallet connection was cancelled.");
      else setWalletError("Could not connect to the wallet. Please try again.");
    }
  }

  useEffect(() => {
    if (!window.ethereum) return;
    const onAccountsChanged = (accounts) => setWalletAddress(accounts?.[0] || "");
    const onChainChanged = (chainId) => setNetwork(chainId === "0x38" ? "BNB Smart Chain" : `Other network (${chainId})`);
    window.ethereum.on?.("accountsChanged", onAccountsChanged);
    window.ethereum.on?.("chainChanged", onChainChanged);
    return () => {
      window.ethereum.removeListener?.("accountsChanged", onAccountsChanged);
      window.ethereum.removeListener?.("chainChanged", onChainChanged);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.documentElement.classList.add("scroll-motion");

    const elements = [];
    const selectors = [
      "main section h1",
      "main section h2",
      "main section h3",
      "main section p",
      "main section img",
      "main section button",
      "main section article",
      "main section [class*=\"-card\"]",
      "main section [class*=\"-panel\"]",
      "main section [class*=\"-point\"]",
      "main section [class*=\"-item\"]",
      "main section [class*=\"-cell\"]",
      "main section [class*=\"-step\"]",
      "main section [class*=\"-visual\"]",
      "main section [class*=\"-notice\"]",
      ".hero-copy",
      ".hero-visual",
      ".hero-visual .coin",
    ];

    document.querySelectorAll(selectors.join(",")).forEach((element, index) => {
      if (element.closest(".faq-section")) return;
      if (element.closest("[aria-hidden='true']") && !element.classList.contains("hero-visual")) return;

      element.setAttribute("data-scroll-reveal", "");
      element.style.setProperty("--scroll-delay", `${(index % 6) * 55}ms`);
      elements.push(element);
    });

    const sections = document.querySelectorAll("main section");
    sections.forEach((section) => {
      const content = section.querySelectorAll("[data-scroll-reveal]");
      content.forEach((element, index) => {
        element.style.setProperty("--scroll-delay", `${(index % 8) * 45}ms`);
      });
    });

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-scroll-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-scroll-visible", entry.isIntersecting);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );

    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("scroll-motion");
    };
  }, []);

  return (
    <>
      <style>{`
        :root { font-family:"Inter",sans-serif; color:#F5F7FF; background:#060817; font-synthesis:none; text-rendering:optimizeLegibility; --bg:#060817; --panel:#080D23; --panel-2:#101B42; --line:rgba(24,58,131,.72); --muted:#AAB5D0; --gold:#FFB800; --gold-2:#ffd45c; --blue:#123CFF; --cyan:#00C8FF; --mono:"DM Mono",monospace; }
        * { box-sizing:border-box; } html { scroll-behavior:smooth; } body { margin:0; min-width:320px; background:var(--bg); font-family:"Inter",sans-serif; } a { color:inherit; text-decoration:none; } button { font:inherit; }
        .container { width:min(1180px,calc(100% - 48px)); margin:0 auto; } .status-dot { display:inline-block; width:7px; height:7px; border-radius:50%; background:#38e4a3; box-shadow:0 0 12px #38e4a3; flex:0 0 auto; }
        .section { padding-top:10px; padding-bottom:105px; } .section-tag,.eyebrow,.mini-label { font:10px var(--mono); letter-spacing:1.65px; color:#94baff; }
        .section-tag { display:flex; align-items:center; gap:12px; color:#9ab0d9; font-size:9px; } .section-tag span { color:var(--gold); }
        .about-layout h2,.section-heading h2,.single-income-layout h2,.connect-copy h2 { margin:0; font-family:"Space Grotesk",sans-serif; font-size:clamp(38px,4.8vw,58px); line-height:1.1; letter-spacing:-3px; font-weight:700; }
        .about-layout h2 em,.section-heading h2 em,.single-income-layout h2 em,.connect-copy h2 em { font-style:normal; color:var(--gold); }
        .button { display:inline-flex; align-items:center; justify-content:center; gap:10px; padding:14px 18px; border-radius:6px; border:1px solid transparent; font-family:"Inter",sans-serif; font-size:11px; font-weight:700; cursor:pointer; transition:transform .2s,box-shadow .2s,background .2s; }
        .button:hover { transform:translateY(-2px); } .button-small { padding:11px 13px; }
        .button-outline { background:#080D23; color:#F5F7FF; border-color:var(--cyan); } .button-outline:hover { box-shadow:0 0 24px #00c8ff35; }
        .button-primary { color:#fff; background:linear-gradient(110deg,#082C9B,#075BFF,#00C8FF); border-color:var(--gold); box-shadow:0 7px 26px #075bff38; } .button-primary:hover { box-shadow:0 8px 32px #075bff70,0 0 18px #ffb80035; }
        .button-quiet { color:#F5F7FF; background:#080D23; border-color:var(--cyan); }
        .wallet-message { margin-top:16px; max-width:490px; padding:10px 12px; border-radius:5px; font-size:9px; line-height:1.6; }
        .error-message,.connect-error { color:#ffc1ba; border:1px solid #a44e4e55; background:#38181866; } .success-message,.connect-success { display:flex; align-items:center; gap:7px; color:#aaf2d1; border:1px solid #348b6755; background:#14352677; }
        .connect-error,.connect-success { margin-top:12px; padding:8px 10px; border-radius:4px; font-size:9px; line-height:1.5; }
        @media (max-width:960px) { .nav { gap:16px; } .brand { width:170px; } .hero { grid-template-columns:1fr .9fr; gap:15px; } .hero h1 { font-size:61px; } }
        @media (max-width:680px) {
          .container { width:min(100% - 34px,520px); } .header { height:70px; } .brand { width:145px; }
          .menu-toggle { display:block; margin-left:auto; margin-right:12px; } .nav { display:none; position:absolute; top:70px; left:0; right:0; flex-direction:column; align-items:stretch; gap:0; padding:8px 17px; border:1px solid var(--line); border-radius:7px; background:#0a1228; box-shadow:0 20px 35px #0008; }
          .nav-open { display:flex; } .nav a { padding:14px 5px; border-bottom:1px solid var(--line); } .nav a:last-child { border-bottom:0; } .header-connect { padding:9px 10px; font-size:0; gap:5px; } .header-connect svg { width:16px; }
          .about-layout h2,.section-heading h2,.single-income-layout h2 { font-size:43px; letter-spacing:-2.5px; } .section { padding-bottom:75px; }
        }
        @media (prefers-reduced-motion:reduce) { *,*::before,*::after { scroll-behavior:auto!important; animation-duration:.01ms!important; animation-iteration-count:1!important; transition-duration:.01ms!important; } }
      `}</style>
      <div className="site-shell">
      <Header
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        walletAddress={walletAddress}
        shortenedAddress={shortenedAddress}
        connectWallet={openWalletModal}
      />
      <main>
        <Hero walletAddress={walletAddress} shortenedAddress={shortenedAddress} walletError={walletError} network={network} />
        <ModelStrip />
        <About />
        <Process />
        <Pools />
        <SingleIncome />
        <Faq />
        <WalletConnect
          walletAddress={walletAddress}
          shortenedAddress={shortenedAddress}
          walletError={walletError}
          network={network}
          connectWallet={openWalletModal}
        />
        <RiskNotice />
      </main>
      <Footer />
      <WalletModal
        open={walletModalOpen}
        onClose={() => setWalletModalOpen(false)}
        onConnect={connectWallet}
        walletError={walletError}
        walletAddress={walletAddress}
        shortenedAddress={shortenedAddress}
      />
    </div>
    <style>{`
      :root { color-scheme:dark; }
      body, #root, .site-shell { background-color:#060817; color:#F5F7FF; }
      h1, h2, h3, h4 { font-family:"Space Grotesk",sans-serif; }
      p, a, button, input, select, textarea { font-family:"Inter",sans-serif; }
      .button-primary, .hero .button-primary, .header-connect, .f-top {
        color:#fff !important;
        border:1px solid #FFB800 !important;
        background:linear-gradient(110deg,#082C9B,#075BFF,#00C8FF) !important;
        box-shadow:0 7px 26px #075bff45,0 0 16px #ffb80020 !important;
      }
      .button-primary:hover, .hero .button-primary:hover, .header-connect:hover, .f-top:hover {
        box-shadow:0 8px 32px #075bff80,0 0 22px #ffb80045 !important;
      }
      .button-primary::before, .hero .button-primary::before, .header-connect::before {
        background:linear-gradient(100deg,transparent,#ffffff70,transparent);
      }
      .button-outline, .button-quiet {
        color:#F5F7FF !important;
        border-color:#00C8FF !important;
        background:#080D23 !important;
      }
      .button-outline:hover, .button-quiet:hover { box-shadow:0 0 22px #00c8ff38; }
      .nav-link:hover, .nav-link.active { color:#FFB800; }
      .dropdown a:hover, .faq-question:hover strong { color:#00C8FF; }
      .income-panel, .pool-config-note {
        background:linear-gradient(145deg,#101B42,#080D23);
        border-color:#183A83;
      }
      .wallet-modal { background:linear-gradient(150deg,#101B42,#080D23); border-color:#183A83; }

      html { scroll-behavior:smooth; }
      html.scroll-motion [data-scroll-reveal] {
        opacity:0;
        transform:translate3d(0,18px,0);
        transition:
          opacity .75s cubic-bezier(.22,.61,.36,1) var(--scroll-delay,0ms),
          transform .75s cubic-bezier(.22,.61,.36,1) var(--scroll-delay,0ms);
        will-change:opacity,transform;
        backface-visibility:hidden;
      }
      html.scroll-motion [data-scroll-reveal].is-scroll-visible {
        opacity:1;
        transform:translate3d(0,0,0);
      }
      html.scroll-motion main section [data-scroll-reveal]:nth-of-type(even) {
        transform:translate3d(14px,18px,0);
      }
      html.scroll-motion main section [data-scroll-reveal]:nth-of-type(even).is-scroll-visible {
        transform:translate3d(0,0,0);
      }
      html.scroll-motion [data-scroll-reveal=""].hero-copy {
        transform:translate3d(-18px,0,0);
      }
      html.scroll-motion [data-scroll-reveal=""].hero-copy.is-scroll-visible {
        transform:translate3d(0,0,0);
      }
      html.scroll-motion [data-scroll-reveal=""].hero-visual {
        transform:translate3d(18px,0,0);
      }
      html.scroll-motion [data-scroll-reveal=""].hero-visual.is-scroll-visible {
        transform:translate3d(0,0,0);
      }
      html.scroll-motion .button,
      html.scroll-motion button,
      html.scroll-motion a {
        transition-property:transform,box-shadow,background-color,border-color,color,opacity;
        transition-duration:.25s;
        transition-timing-function:cubic-bezier(.22,.61,.36,1);
      }
      @media (hover:hover) {
        html.scroll-motion .button:hover,
        html.scroll-motion .header-connect:hover,
        html.scroll-motion .fq-q:hover,
        html.scroll-motion .faq-section button:hover {
          transform:translate3d(0,-2px,0);
        }
      }
      @media (max-width:680px) {
        html.scroll-motion [data-scroll-reveal] {
          transform:translate3d(0,12px,0);
          transition-duration:.65s;
        }
        html.scroll-motion [data-scroll-reveal].is-scroll-visible {
          transform:translate3d(0,0,0);
        }
      }
      @media (prefers-reduced-motion:reduce) {
        html { scroll-behavior:auto; }
        html.scroll-motion [data-scroll-reveal] {
          opacity:1;
          transform:none;
          transition:none;
          will-change:auto;
        }
      }
      @media (prefers-reduced-motion:reduce) {
        .button-primary, .hero .button-primary, .header-connect, .f-top { transition:none !important; }
      }
    `}</style>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
