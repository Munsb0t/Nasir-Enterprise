/* global React, I, useCounter */
const { useEffect, useState, useRef } = React;

/* ---------- Translations ---------- */
const HERO_COPY = {
  en: { since: "Trusted Since", h1a: "Hardware, Imports, and CNF Under", h1b: "One Roof", lede: "For over three decades, we've been the trusted partner for builders, businesses, and industries across Bangladesh.", primary: "Explore our services", ghost: "Talk to our team", findMore: "Find More" },
  zh: { since: "信赖始于", h1a: "五金、进口与清关代理——", h1b: "尽在一处", lede: "三十余年来，我们一直是孟加拉建筑商、贸易商与工业企业最值得信赖的伙伴。", primary: "查看业务范围", ghost: "联系我们", findMore: "了解更多" },
  bn: { since: "বিশ্বস্ত", h1a: "হার্ডওয়্যার, আমদানি ও সি-অ্যান্ড-এফ —", h1b: "একই ছাদের নিচে", lede: "তিন দশকের বেশি সময় ধরে বাংলাদেশের নির্মাতা, ব্যবসায়ী ও শিল্পের নির্ভরযোগ্য সহযোগী।", primary: "আমাদের সেবা দেখুন", ghost: "কথা বলুন", findMore: "আরও জানুন" }
};

const MODULE_COPY = {
  en: [
  { kicker: "01 / Hardware", title: "Samadhad Warehouse", desc: "Delivers reliable nuts, bolts, washers, and screws.",
    tailNum: "01", tailHead: "Reliable nuts, bolts, washers, and screws.",
    tailPoints: ["Trusted by builders and industries for over 30 years.", "Durable quality, always in stock, always dependable."] },
  { kicker: "02 / Imports", title: "Nasir Spare Parts", desc: "Imports everything from spare parts to heavy machinery.",
    tailNum: "02", tailHead: "From spare parts to heavy machinery — we import what your business needs.",
    tailPoints: ["Big or small, your requirements are our responsibility.", "Direct supplier relationships, transparent pricing."] },
  { kicker: "03 / CNF Services", title: "Rupali Traders", desc: "Provides seamless CNF services to keep your supply chain moving.",
    tailNum: "03", tailHead: "Seamless CNF solutions to keep your supply chain moving without delays.",
    tailPoints: ["Reliable paperwork, clear processes, on-time delivery.", "Bonded & approved — annual audits.", "Door-to-door coverage across Bangladesh."] }],

  zh: [
  { kicker: "01 / 五金", title: "Samadhad 仓库", desc: "可靠的螺丝、螺母、垫圈与紧固件。",
    tailNum: "01", tailHead: "可靠的螺丝、螺母、垫圈与紧固件。",
    tailPoints: ["建筑商与工厂信赖三十余年。", "质量稳定，长期备货。"] },
  { kicker: "02 / 进口", title: "Nasir 配件", desc: "从配件到重型机械，业务所需，全部进口。",
    tailNum: "02", tailHead: "从配件到重型机械——业务所需，全部进口。",
    tailPoints: ["无论大小，都是我们的责任。", "直供厂家，价格透明。"] },
  { kicker: "03 / 清关", title: "Rupali 贸易", desc: "清关代理服务，保障您的供应链畅通。",
    tailNum: "03", tailHead: "无延误的清关解决方案。",
    tailPoints: ["文件准确无误。", "持牌合规，年度审计。", "门到门覆盖孟加拉全境。"] }],

  bn: [
  { kicker: "০১ / হার্ডওয়্যার", title: "সামাধাদ ওয়্যারহাউস", desc: "নির্ভরযোগ্য নাট, বল্ট, ওয়াশার ও স্ক্রু।",
    tailNum: "০১", tailHead: "নির্ভরযোগ্য নাট, বল্ট, ওয়াশার ও স্ক্রু।",
    tailPoints: ["৩০+ বছর ধরে নির্মাতা ও শিল্পে বিশ্বস্ত।", "টেকসই মান, সবসময় মজুদ।"] },
  { kicker: "০২ / আমদানি", title: "নাশির স্পেয়ার পার্টস", desc: "স্পেয়ার পার্টস থেকে ভারী যন্ত্রপাতি — সরাসরি আমদানি।",
    tailNum: "০২", tailHead: "স্পেয়ার পার্টস থেকে ভারী যন্ত্রপাতি — আপনার যা দরকার।",
    tailPoints: ["ছোট হোক বা বড়, আমাদের দায়িত্ব।", "সরাসরি সরবরাহকারী, স্বচ্ছ দাম।"] },
  { kicker: "০৩ / সিএনএফ", title: "রূপালী ট্রেডার্স", desc: "সিএনএফ সেবা যাতে সাপ্লাই চেইন সচল থাকে।",
    tailNum: "০৩", tailHead: "নির্বিঘ্ন সিএনএফ সমাধান, বিলম্ব ছাড়াই।",
    tailPoints: ["নির্ভুল কাগজপত্র, স্পষ্ট প্রক্রিয়া।", "বন্ডেড ও অনুমোদিত — বার্ষিক অডিট।", "বাংলাদেশ জুড়ে দ্বার-থেকে-দ্বার।"] }]

};

/* ---------- NAV ---------- */
function Nav({ lang, setLang, route, setRoute }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // Lock body scroll while drawer open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  const items = [
  { id: "home", label: { en: "Home", zh: "首页", bn: "হোম" } },
  { id: "services", label: { en: "Services", zh: "业务", bn: "সেবা" } },
  { id: "process", label: { en: "How we work", zh: "流程", bn: "প্রক্রিয়া" } },
  { id: "reviews", label: { en: "Customers", zh: "客户", bn: "গ্রাহক" } },
  { id: "contact", label: { en: "Contact", zh: "联系", bn: "যোগাযোগ" } }];

  const scrollTo = (id) => {
    setRoute(id);
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <>
    <header className={"nav " + (scrolled ? "is-scrolled" : "") + (open ? " is-open" : "")}>
      <div className="wrap nav__inner">
        <a href="#home" className="brand" onClick={(e) => {e.preventDefault();scrollTo("home");}}>
          <img src="logo.png" alt="Nasir Enterprise" className="brand__logo" />
        </a>
        <nav className="nav__menu" aria-label="Primary">
          {items.map((it) =>
          <a key={it.id} href={"#" + it.id}
          className={"nav__link " + (route === it.id ? "is-active" : "")}
          onClick={(e) => {e.preventDefault();scrollTo(it.id);}}>
              {it.label[lang]}
            </a>
          )}
        </nav>
        <div className="nav__right">
          <div className="lang" role="group" aria-label="Language">
            {["en", "zh", "bn"].map((l) =>
            <button key={l} className={lang === l ? "is-on" : ""} onClick={() => setLang(l)}>
                {l === "en" ? "EN" : l === "zh" ? "中文" : "বাং"}
              </button>
            )}
          </div>
          <button
            className={"nav__burger " + (open ? "is-open" : "")}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
    {/* Drawer is a sibling of <header>, NOT a child — otherwise the nav's
        backdrop-filter creates a containing block and clips position:fixed to
        the 64px-tall header instead of the viewport. */}
    <div className={"nav__drawer " + (open ? "is-open" : "")} aria-hidden={!open}>
      <nav className="nav__drawer-menu" aria-label="Mobile primary">
        {items.map((it, i) =>
        <a key={it.id} href={"#" + it.id}
        className={"nav__drawer-link " + (route === it.id ? "is-active" : "")}
        style={{ transitionDelay: open ? `${0.08 + i * 0.05}s` : "0s" }}
        onClick={(e) => {e.preventDefault();scrollTo(it.id);}}>
            <span className="nav__drawer-num">0{i + 1}</span>
            <span className="nav__drawer-label">{it.label[lang]}</span>
            <span className="nav__drawer-arr" aria-hidden="true">→</span>
          </a>
        )}
      </nav>
    </div>
    </>);

}

/* ---------- Number Reel — slot-machine vertical scroll for stats ---------- */
function Reel({ digit, delay = 0, startDelayMs = 0 }) {
  const [show, setShow] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    let timer;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        // Hold off the spin until the tiles have finished forming.
        timer = setTimeout(() => setShow(true), startDelayMs);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => {io.disconnect();if (timer) clearTimeout(timer);};
  }, [startDelayMs]);
  return (
    <span ref={ref} className="reel">
      <span className="reel__strip" style={{
        transform: `translateY(-${(show ? digit : 0) * 10}%)`,
        transitionDelay: `${delay}s`
      }}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <span key={n} className="reel__digit">{n}</span>)}
      </span>
    </span>);

}

function StatReel({ value, suffix = "", startDelayMs = 0 }) {
  const str = value.toLocaleString();
  let digitIdx = 0;
  return (
    <span className="stat-reel">
      {str.split("").map((c, i) => {
        if (/[0-9]/.test(c)) {
          const d = parseInt(c, 10);
          const delay = digitIdx * 0.09;
          digitIdx++;
          return <Reel key={i} digit={d} delay={delay} startDelayMs={startDelayMs} />;
        }
        return <span key={i} className="stat-reel__sep">{c}</span>;
      })}
      {suffix && <span className="stat-reel__suffix">{suffix}</span>}
    </span>);

}

/* ---------- HERO ---------- */
function HeroHeading({ h1a, h1b }) {
  // Split into words for the staggered slide-up reveal.
  const wordsA = h1a.split(/(\s+)/);
  const wordsB = h1b.split(/(\s+)/);
  // Continuous index across both lines so the stagger flows through
  let idx = 0;
  const renderWord = (w, i, accent = false) => {
    if (/^\s+$/.test(w)) return <span key={"s" + i}>{w}</span>;
    const myIdx = idx++;
    return (
      <span key={i} className="hero-word">
        <span className="hero-word__inner" style={{ animationDelay: `${0.18 + myIdx * 0.07}s` }}>
          {accent ? <span className="hero__h-accent">{w}</span> : w}
        </span>
      </span>
    );
  };
  return (
    <h1 className="hero__h">
      <span className="hero__h-line">
        {wordsA.map((w, i) => renderWord(w, i, false))}
      </span>
      <span className="hero__h-line">
        {wordsB.map((w, i) => renderWord(w, i, true))}
      </span>
    </h1>);
}

function Hero({ lang }) {
  const T = HERO_COPY[lang];
  const M = MODULE_COPY[lang];

  const partnersTxt = { en: "Trusted Partners", zh: "信赖伙伴", bn: "বিশ্বস্ত অংশীদার" }[lang];
  const soldTxt = { en: "Units Sold", zh: "已交付件数", bn: "ইউনিট সরবরাহ" }[lang];
  const yearsTxt = { en: "Years Active", zh: "经营年份", bn: "বছরের অভিজ্ঞতা" }[lang];
  const overTxt = { en: "Over", zh: "超过", bn: "৩৫০+" }[lang];

  return (
    <section id="home" className="hero">
      <div className="wrap">
        <div className="hero__grid" style={{ textAlign: "left" }}>

          {/* LEFT — clean: heading, lede, two CTA buttons. */}
          <div className="hero__left">
            <HeroHeading h1a={T.h1a} h1b={T.h1b} />
            <p className="hero__lede hero__lede--reveal">{T.lede}</p>
            <div className="hero__cta hero__cta--reveal">
              <a href="#services" className="btn btn--blue"
              onClick={(e) => {e.preventDefault();document.getElementById("services").scrollIntoView({ behavior: "smooth" });}}>
                {T.primary} <I.Arrow />
              </a>
              <a href="#contact" className="btn btn--ghost"
              onClick={(e) => {e.preventDefault();document.getElementById("contact").scrollIntoView({ behavior: "smooth" });}}>
                {T.ghost} <I.Arrow />
              </a>
            </div>
          </div>

          {/* RIGHT — single continuous industrial structure */}
          <div className="hero__module">
            <a href="#services" className="hero__find"
            onClick={(e) => {e.preventDefault();document.getElementById("services").scrollIntoView({ behavior: "smooth" });}}>
              {T.findMore} <I.Arrow />
            </a>

            <div className="module__frame">
              {/* Image header — one rounded panel, divided into 3 vertical sub-panels */}
              <div className="module__image">
                <img src="yard-hero.png" alt="Nashir Enterprise port yard with stacked shipping containers, gantry crane, and rows of steel hardware stock" className="module__image-img" style={{ borderStyle: "solid", borderWidth: "0px" }} />
              </div>

              {/* Three columns — share borders, staggered depths */}
              <div className="module__columns">
                {M.map((m, i) =>
                <div key={i} className={"mcol mcol--" + (i + 1)}>
                    <div className="mcol__head" style={{ backgroundColor: "rgb(246, 243, 243)" }}>
                      <h3 className="mcol__title" style={{ fontFamily: "\"Geist Mono\"" }}>{m.title}</h3>
                      <p className="mcol__desc">{m.desc}</p>
                    </div>
                    <div className="mcol__gap" aria-hidden="true" style={{ opacity: "1" }}>
                      {i >= 1 &&
                        <div className="mcol__stat">
                          <span className="mcol__stat-v">
                            <StatReel value={i === 1 ? 350 : 15000} suffix="+" startDelayMs={300} />
                          </span>
                          <span className="mcol__stat-k">{i === 1 ? partnersTxt : soldTxt}</span>
                        </div>
                      }
                    </div>
                    <div className="mcol__foot" style={{ backgroundColor: "rgb(187, 213, 226)" }}>
                      <p className="mcol__foot-head">{m.tailHead}</p>
                      <ul className="mcol__foot-list">
                        {m.tailPoints.map((p, j) => <li key={j}>{p}</li>)}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Architectural grid extensions reaching LEFT from the module.
                         Cells "form" one by one, THEN the number reels spin. */}
            <div className="hero__strip hero__strip--upper" aria-hidden="true">
              <div className="hero__strip-cell" style={{ animationDelay: ".55s" }}></div>
              <div className="hero__strip-cell" style={{ animationDelay: ".68s" }}></div>
              <div className="hero__strip-cell hero__strip-cell--label" style={{ animationDelay: ".81s" }}>
                <StatReel value={350} suffix="+" startDelayMs={1200} />
                <span className="hero__strip-tag" style={{ fontWeight: "700" }}>Trusted Partners</span>
              </div>
            </div>
            <div className="hero__strip hero__strip--lower" aria-hidden="true">
              <div className="hero__strip-cell hero__strip-cell--label hero__strip-cell--stat" style={{ animationDelay: "1.05s" }}>
                <StatReel value={15000} suffix="+" startDelayMs={1500} />
                <span className="hero__strip-tag" style={{ fontWeight: "700" }}>Units Sold</span>
              </div>
              <div className="hero__strip-cell" style={{ animationDelay: "0.92s" }}></div>
              <div className="hero__strip-cell" style={{ animationDelay: "0.79s" }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}

function TrustCell({ className, cls, k, num, suffix = "", decimal = false }) {
  const ref = useRef(null);
  const [start, setStart] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {if (e.isIntersecting) {setStart(true);io.disconnect();}}, { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const v = useCounter(num, 1500, start);
  const display = decimal ? v.toFixed(1) : Math.round(v).toLocaleString();
  return (
    <div ref={ref} className={"trust__cell " + className + " " + cls}>
      <div className="marker" />
      <div className="k">{k}</div>
      <div className="v">{display}<span style={{ fontFamily: "var(--f-sans)", fontStyle: "normal", fontSize: ".5em", marginLeft: "2px", color: "var(--ink-3)" }}>{suffix}</span></div>
    </div>);

}

/* ---------- ONE COHESIVE IMAGE — container yard at dusk ---------- */
function ContainerYardImage() {
  return (
    <svg viewBox="0 0 900 320" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {/* Dusk sky gradient */}
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1A2530" />
          <stop offset=".55" stopColor="#243340" />
          <stop offset="1" stopColor="#2C3E4D" />
        </linearGradient>
        {/* Crane / horizon haze */}
        <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(255,180,120,.0)" />
          <stop offset="1" stopColor="rgba(255,180,120,.18)" />
        </linearGradient>
        {/* Red container body */}
        <linearGradient id="containerRed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B23C2C" />
          <stop offset=".5" stopColor="#7D2517" />
          <stop offset="1" stopColor="#3A0E07" />
        </linearGradient>
        {/* Blue container body */}
        <linearGradient id="containerBlue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1F4D6B" />
          <stop offset="1" stopColor="#0B2334" />
        </linearGradient>
        {/* Orange/teal container */}
        <linearGradient id="containerTeal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2E6A6B" />
          <stop offset="1" stopColor="#143437" />
        </linearGradient>
        {/* Vertical container ridges */}
        <pattern id="ridge" width="7" height="40" patternUnits="userSpaceOnUse">
          <line x1="3.5" y1="0" x2="3.5" y2="40" stroke="rgba(0,0,0,.35)" strokeWidth="1" />
          <line x1="7" y1="0" x2="7" y2="40" stroke="rgba(255,255,255,.06)" strokeWidth=".6" />
        </pattern>
        {/* Bottom vignette */}
        <linearGradient id="vignette" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(0,0,0,.35)" />
          <stop offset=".35" stopColor="rgba(0,0,0,0)" />
          <stop offset="1" stopColor="rgba(0,0,0,.55)" />
        </linearGradient>
        {/* Warm light pool from sodium-vapor lamp */}
        <radialGradient id="lamp" cx=".7" cy=".0" r=".55">
          <stop offset="0" stopColor="rgba(255,200,130,.28)" />
          <stop offset="1" stopColor="rgba(255,200,130,0)" />
        </radialGradient>
      </defs>

      {/* Sky + haze */}
      <rect width="900" height="320" fill="url(#sky)" />
      <rect width="900" height="160" fill="url(#haze)" />

      {/* Distant crane silhouettes on horizon */}
      <g fill="#0F1A22" opacity=".75">
        {/* Left ship-to-shore crane */}
        <rect x="80" y="38" width="2" height="98" />
        <rect x="148" y="38" width="2" height="98" />
        <rect x="78" y="36" width="74" height="3" />
        <rect x="60" y="56" width="120" height="2" />
        <polygon points="60,56 0,42 0,48 60,62" />
        <rect x="100" y="68" width="14" height="10" />
        {/* Right crane */}
        <rect x="700" y="48" width="2" height="88" />
        <rect x="760" y="48" width="2" height="88" />
        <rect x="698" y="46" width="66" height="3" />
        <rect x="680" y="62" width="106" height="2" />
        <polygon points="786,62 870,50 870,56 786,68" />
        <rect x="720" y="72" width="12" height="9" />
      </g>

      {/* Distant lit windows / dock lights */}
      <g fill="rgba(255,210,150,.55)">
        <rect x="22" y="118" width="2" height="2" />
        <rect x="38" y="124" width="2" height="2" />
        <rect x="220" y="116" width="2" height="2" />
        <rect x="240" y="120" width="2" height="2" />
        <rect x="608" y="114" width="2" height="2" />
        <rect x="638" y="120" width="2" height="2" />
        <rect x="824" y="118" width="2" height="2" />
        <rect x="848" y="124" width="2" height="2" />
      </g>

      {/* Lamp glow upper-right */}
      <rect width="900" height="320" fill="url(#lamp)" />

      {/* === MIDDLE GROUND — container stacks (continuous wall) === */}
      <g>
        {/* Top row */}
        <rect x="-10" y="138" width="170" height="62" fill="url(#containerRed)" />
        <rect x="-10" y="138" width="170" height="62" fill="url(#ridge)" />
        <rect x="160" y="138" width="160" height="62" fill="url(#containerBlue)" />
        <rect x="160" y="138" width="160" height="62" fill="url(#ridge)" />
        <rect x="320" y="138" width="150" height="62" fill="url(#containerRed)" />
        <rect x="320" y="138" width="150" height="62" fill="url(#ridge)" />
        <rect x="470" y="138" width="170" height="62" fill="url(#containerTeal)" />
        <rect x="470" y="138" width="170" height="62" fill="url(#ridge)" />
        <rect x="640" y="138" width="150" height="62" fill="url(#containerBlue)" />
        <rect x="640" y="138" width="150" height="62" fill="url(#ridge)" />
        <rect x="790" y="138" width="130" height="62" fill="url(#containerRed)" />
        <rect x="790" y="138" width="130" height="62" fill="url(#ridge)" />

        {/* Horizontal seam */}
        <rect x="-10" y="198" width="920" height="3" fill="rgba(0,0,0,.65)" />
        <rect x="-10" y="201" width="920" height="1.5" fill="rgba(255,255,255,.05)" />

        {/* Bottom row */}
        <rect x="-10" y="202" width="150" height="118" fill="url(#containerBlue)" />
        <rect x="-10" y="202" width="150" height="118" fill="url(#ridge)" />
        <rect x="140" y="202" width="170" height="118" fill="url(#containerRed)" />
        <rect x="140" y="202" width="170" height="118" fill="url(#ridge)" />
        <rect x="310" y="202" width="150" height="118" fill="url(#containerTeal)" />
        <rect x="310" y="202" width="150" height="118" fill="url(#ridge)" />
        <rect x="460" y="202" width="160" height="118" fill="url(#containerRed)" />
        <rect x="460" y="202" width="160" height="118" fill="url(#ridge)" />
        <rect x="620" y="202" width="170" height="118" fill="url(#containerBlue)" />
        <rect x="620" y="202" width="170" height="118" fill="url(#ridge)" />
        <rect x="790" y="202" width="130" height="118" fill="url(#containerRed)" />
        <rect x="790" y="202" width="130" height="118" fill="url(#ridge)" />

        {/* Door handles on a few bottom containers */}
        <g fill="rgba(0,0,0,.6)">
          <rect x="172" y="220" width="3" height="92" />
          <rect x="226" y="220" width="3" height="92" />
          <rect x="494" y="220" width="3" height="92" />
          <rect x="548" y="220" width="3" height="92" />
          <rect x="822" y="220" width="3" height="92" />
          <rect x="868" y="220" width="3" height="92" />
        </g>
        {/* Tiny amber lock seals */}
        <g fill="#E8B847">
          <rect x="172" y="252" width="3" height="3" />
          <rect x="494" y="252" width="3" height="3" />
          <rect x="822" y="252" width="3" height="3" />
        </g>

        {/* Container codes — subtle */}
        <g fontFamily="ui-monospace, monospace" fontSize="7" fill="rgba(255,255,255,.32)" letterSpacing="1.2">
          <text x="14" y="158">MAEU 4912 · 40HC</text>
          <text x="172" y="158">COSU 7184</text>
          <text x="486" y="158">HJMU 3320</text>
          <text x="650" y="158">MSCU 9907</text>
          <text x="16" y="222">NASIR · 2024</text>
          <text x="478" y="222">NASIR · 2024</text>
        </g>
      </g>

      {/* Subtle ground reflection */}
      <rect x="0" y="318" width="900" height="2" fill="rgba(255,255,255,.04)" />

      {/* Vignette */}
      <rect width="900" height="320" fill="url(#vignette)" />

      {/* === SINGLE BRAND PLAQUE — Nashir Enterprise === */}
      <g transform="translate(450,256)">
        {/* Plaque card */}
        <rect x="-110" y="-44" width="220" height="80" rx="4" fill="#F4F1EC" />
        {/* Top blue accent */}
        <rect x="-110" y="-44" width="220" height="6" fill="#1A82C4" />
        {/* Monogram square */}
        <g transform="translate(-78,0)">
          <rect x="-18" y="-18" width="36" height="36" fill="none" stroke="#161616" strokeWidth="1.6" />
          <text y="6" textAnchor="middle" fontFamily="serif" fontStyle="italic" fontSize="22" fontWeight="600" fill="#161616">N</text>
        </g>
        {/* Wordmark */}
        <g transform="translate(-44,0)">
          <text x="0" y="-3" fontFamily="ui-monospace, monospace" fontSize="13" fontWeight="700" fill="#161616" letterSpacing="2.4">NASHIR</text>
          <text x="0" y="13" fontFamily="ui-monospace, monospace" fontSize="9" fill="#161616" letterSpacing="2" opacity=".7">ENTERPRISE</text>
          <text x="0" y="26" fontFamily="ui-monospace, monospace" fontSize="6.5" fill="#1A82C4" letterSpacing="2.2">EST · 1991 · DHAKA</text>
        </g>
      </g>
    </svg>);

}

/* ---------- INDUSTRIAL IMAGE SVGs ---------- */

function SamadhadImage() {
  return (
    <svg viewBox="0 0 240 320" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="redCBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C44734" />
          <stop offset=".4" stopColor="#A2331F" />
          <stop offset="1" stopColor="#4E150B" />
        </linearGradient>
        <pattern id="redRidges" width="6" height="40" patternUnits="userSpaceOnUse">
          <line x1="3" y1="0" x2="3" y2="40" stroke="rgba(0,0,0,.32)" strokeWidth="1" />
          <line x1="6" y1="0" x2="6" y2="40" stroke="rgba(255,255,255,.08)" strokeWidth=".6" />
        </pattern>
        <linearGradient id="shadeBottom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(0,0,0,0)" />
          <stop offset="1" stopColor="rgba(0,0,0,.55)" />
        </linearGradient>
        <linearGradient id="shadeTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(0,0,0,.45)" />
          <stop offset="1" stopColor="rgba(0,0,0,0)" />
        </linearGradient>
      </defs>

      <rect width="240" height="320" fill="url(#redCBg)" />
      <rect width="240" height="320" fill="url(#redRidges)" />

      {/* Container horizontal seam */}
      <rect x="0" y="156" width="240" height="3" fill="rgba(0,0,0,.55)" />
      <rect x="0" y="159" width="240" height="2" fill="rgba(255,255,255,.06)" />

      {/* Door handles on lower container */}
      <rect x="56" y="210" width="3" height="60" fill="rgba(0,0,0,.5)" />
      <rect x="124" y="210" width="3" height="60" fill="rgba(0,0,0,.5)" />
      <rect x="56" y="234" width="3" height="3" fill="rgba(255,200,80,.7)" />
      <rect x="124" y="234" width="3" height="3" fill="rgba(255,200,80,.7)" />

      {/* SAMADHA yellow label */}
      <g>
        <rect x="14" y="16" width="96" height="26" fill="#E8B847" rx="2" />
        <rect x="14" y="42" width="96" height="2" fill="rgba(0,0,0,.3)" />
        <text x="62" y="34" fontFamily="ui-monospace, monospace" fontSize="12" fontWeight="700" fill="#3A2300" textAnchor="middle" letterSpacing="2.5">SAMADHA</text>
      </g>

      {/* Container ID */}
      <text x="14" y="62" fontFamily="ui-monospace, monospace" fontSize="8" fill="rgba(255,255,255,.5)" letterSpacing="1.4">CONT 4912 · 40HC</text>

      {/* Top and bottom shading */}
      <rect width="240" height="40" fill="url(#shadeTop)" />
      <rect width="240" height="80" y="240" fill="url(#shadeBottom)" />
    </svg>);

}

function NasirImage() {
  return (
    <svg viewBox="0 0 280 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="whBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1B2129" />
          <stop offset=".5" stopColor="#0F141A" />
          <stop offset="1" stopColor="#06090C" />
        </linearGradient>
        <radialGradient id="whLight" cx=".5" cy=".18" r=".55">
          <stop offset="0" stopColor="rgba(255,232,180,.45)" />
          <stop offset=".7" stopColor="rgba(255,232,180,.06)" />
          <stop offset="1" stopColor="rgba(255,232,180,0)" />
        </radialGradient>
        <linearGradient id="craneBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6E7A87" />
          <stop offset="1" stopColor="#2A323D" />
        </linearGradient>
      </defs>

      <rect width="280" height="360" fill="url(#whBg)" />

      {/* Vanishing-point perspective lines */}
      <g stroke="rgba(255,255,255,.06)" strokeWidth="1" fill="none">
        <line x1="0" y1="0" x2="140" y2="200" />
        <line x1="280" y1="0" x2="140" y2="200" />
        <line x1="0" y1="360" x2="140" y2="200" />
        <line x1="280" y1="360" x2="140" y2="200" />
      </g>

      {/* Light beam */}
      <ellipse cx="140" cy="60" rx="120" ry="120" fill="url(#whLight)" />

      {/* Side shelving (silhouettes that recede) */}
      <g fill="#0A0E13" stroke="rgba(255,255,255,.06)" strokeWidth=".6">
        <polygon points="0,140 60,160 60,300 0,320" />
        <polygon points="280,140 220,160 220,300 280,320" />
      </g>
      <g stroke="rgba(255,255,255,.07)" strokeWidth=".6">
        <line x1="6" y1="180" x2="56" y2="194" />
        <line x1="6" y1="220" x2="56" y2="232" />
        <line x1="6" y1="260" x2="56" y2="270" />
        <line x1="274" y1="180" x2="224" y2="194" />
        <line x1="274" y1="220" x2="224" y2="232" />
        <line x1="274" y1="260" x2="224" y2="270" />
      </g>

      {/* Overhead crane structure */}
      <g>
        <rect x="0" y="44" width="280" height="4" fill="url(#craneBeam)" />
        <rect x="0" y="40" width="280" height="2" fill="rgba(255,255,255,.18)" />
        <rect x="110" y="48" width="60" height="22" fill="#1B2128" stroke="rgba(255,255,255,.2)" strokeWidth=".8" />
        <rect x="114" y="52" width="52" height="3" fill="rgba(255,255,255,.4)" />
        <line x1="140" y1="70" x2="140" y2="118" stroke="rgba(180,190,200,.4)" strokeWidth="1.5" />
        <rect x="132" y="118" width="16" height="12" fill="#3A4350" stroke="rgba(255,255,255,.3)" strokeWidth=".8" />
      </g>

      {/* Nasir logo plaque */}
      <g transform="translate(140,228)">
        <rect x="-46" y="-42" width="92" height="74" rx="3" fill="#F4F1EC" />
        <rect x="-46" y="-42" width="92" height="6" fill="#1A82C4" />
        <g transform="translate(0,-12)" fill="none" stroke="#161616" strokeWidth="1.6" strokeLinejoin="round">
          <rect x="-13" y="-13" width="26" height="26" />
          <path d="M0,-9 L9,-4 L9,4 L0,9 L-9,4 L-9,-4 Z" />
        </g>
        <text y="14" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="7" fontWeight="700" fill="#161616" letterSpacing="1.6">NASIR</text>
        <text y="23" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="5.5" fill="#161616" letterSpacing="1.4">SPARE PARTS</text>
        <text y="30" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="5.5" fill="#161616" letterSpacing="1.4">INDUSTRIES</text>
      </g>

      {/* Floor reflection */}
      <rect x="0" y="320" width="280" height="40" fill="rgba(255,255,255,.03)" />
      <line x1="0" y1="320" x2="280" y2="320" stroke="rgba(255,255,255,.08)" strokeWidth=".8" />
    </svg>);

}

function RupaliImage() {
  return (
    <svg viewBox="0 0 240 320" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="rupBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A8392C" />
          <stop offset=".5" stopColor="#7B2418" />
          <stop offset="1" stopColor="#3F0E07" />
        </linearGradient>
        <pattern id="rupRidges" width="8" height="40" patternUnits="userSpaceOnUse">
          <line x1="4" y1="0" x2="4" y2="40" stroke="rgba(0,0,0,.35)" strokeWidth="1" />
          <line x1="8" y1="0" x2="8" y2="40" stroke="rgba(255,255,255,.07)" strokeWidth=".6" />
        </pattern>
        <linearGradient id="rupShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(0,0,0,.4)" />
          <stop offset=".5" stopColor="rgba(0,0,0,0)" />
          <stop offset="1" stopColor="rgba(0,0,0,.5)" />
        </linearGradient>
      </defs>

      <rect width="240" height="320" fill="url(#rupBg)" />
      <rect width="240" height="320" fill="url(#rupRidges)" />

      {/* Container seam */}
      <rect x="0" y="98" width="240" height="3" fill="rgba(0,0,0,.55)" />
      <rect x="0" y="101" width="240" height="2" fill="rgba(255,255,255,.06)" />

      {/* Rivets row */}
      <g fill="rgba(0,0,0,.5)">
        {[14, 40, 66, 92, 118, 144, 170, 196, 222].map((x) => <circle key={x} cx={x} cy="84" r="1.6" />)}
      </g>

      {/* Rupali plaque with anchor */}
      <g transform="translate(120,200)">
        <rect x="-52" y="-50" width="104" height="92" rx="3" fill="#F4F1EC" />
        <rect x="-52" y="-50" width="104" height="6" fill="#1A82C4" />
        {/* Anchor glyph */}
        <g transform="translate(0,-16)" fill="none" stroke="#161616" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="-8" r="3.6" />
          <line x1="0" y1="-4.4" x2="0" y2="16" />
          <line x1="-7" y1="2" x2="7" y2="2" />
          <path d="M-12 10 Q -2 22 0 22 Q 2 22 12 10" />
          <line x1="-12" y1="10" x2="-9" y2="14" />
          <line x1="12" y1="10" x2="9" y2="14" />
        </g>
        <text y="22" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="9" fontWeight="700" fill="#161616" letterSpacing="2">RUPALI</text>
        <text y="33" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="6" fill="#161616" letterSpacing="1.6">TRADERS · CNF</text>
      </g>

      {/* Top/bottom shading overlay */}
      <rect width="240" height="320" fill="url(#rupShade)" />
    </svg>);

}

window.Nav = Nav;
window.Hero = Hero;
window.ContainerYardImage = ContainerYardImage;