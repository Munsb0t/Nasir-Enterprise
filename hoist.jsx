/* global React */
const { useRef: $hRef, useState: $hSt, useEffect: $hFx } = React;

/* ----------------------------------------------------------------
   HOIST — scroll-driven crane lift of a shipping container.
   Sits right under Hero. As the user scrolls through the tall
   section, the rig (cable + hook + container) translates up
   and scales larger — like a crane is hoisting it into frame.
   ---------------------------------------------------------------- */

const HOIST_COPY = {
  en: {
    mark: "INDUSTRIAL SOLUTIONS",
    stats: [
    { v: "35+", k: "Years\nin business" },
    { v: "15k", k: "Containers\ncleared" },
    { v: "24/7", k: "Trade desk\nopen" }],

    tag: ["Solve delivery", "challenges with", "seamless logistics."],
    sideL: { k: "Est. 1991", v: "Dhaka \u2192 Chattogram \u2192 the world" },
    sideR: { k: "Bonded \u00b7 CNF Certified", v: "C&F licence #CNF-1287" }
  },
  zh: {
    mark: "INDUSTRIAL SOLUTIONS",
    stats: [
    { v: "35+", k: "年\n经营" },
    { v: "15k+", k: "集装箱\n清关" },
    { v: "24/7", k: "贸易\n在线" }],

    tag: ["以无缝物流", "解决", "交付难题。"],
    sideL: { k: "1991 起", v: "达卡 → 吉大港 → 世界" },
    sideR: { k: "保税 · 持牌清关", v: "C&F 牌照 #CNF-1287" }
  },
  bn: {
    mark: "INDUSTRIAL SOLUTIONS",
    stats: [
    { v: "৩৫+", k: "বছরের\nব্যবসা" },
    { v: "১৫k+", k: "কন্টেইনার\nক্লিয়ার্ড" },
    { v: "২৪/৭", k: "ট্রেড\nডেস্ক" }],

    tag: ["নিরবচ্ছিন্ন লজিস্টিকসে", "ডেলিভারি", "সমস্যার সমাধান।"],
    sideL: { k: "১৯৯১ থেকে", v: "ঢাকা → চট্টগ্রাম → বিশ্ব" },
    sideR: { k: "বন্ডেড · সিএনএফ লাইসেন্সড", v: "লাইসেন্স #CNF-1287" }
  }
};

function CraneContainer() {
  // Vertical corrugated ribs
  const ribs = [];
  const ribStart = 60;
  const ribEnd = 740;
  const ribCount = 28;
  const ribStep = (ribEnd - ribStart) / (ribCount - 1);
  for (let i = 0; i < ribCount; i++) {
    const x = ribStart + i * ribStep;
    ribs.push(
      <g key={i}>
        <line x1={x} y1="360" x2={x} y2="660" stroke="rgba(0,0,0,.22)" strokeWidth="1.4" />
        <line x1={x + 1.4} y1="360" x2={x + 1.4} y2="660" stroke="rgba(255,255,255,.16)" strokeWidth="1.2" />
      </g>
    );
  }

  return (
    <svg viewBox="0 0 800 760" className="hoist__svg" xmlns="http://www.w3.org/2000/svg">
      {/* Drop shadow under container */}
      <ellipse cx="400" cy="700" rx="240" ry="14" fill="rgba(22,22,22,.22)" />

      {/* Single cable from above */}
      <line x1="400" y1="0" x2="400" y2="180" stroke="#161616" strokeWidth="3" strokeLinecap="round" />

      {/* Cable shackle */}
      <circle cx="400" cy="180" r="8" fill="#161616" />

      {/* Hook (rounded U) */}
      <path d="M 380 190 L 380 230 Q 380 252 400 252 Q 420 252 420 230 L 420 190"
      fill="none" stroke="#1a1a1a" strokeWidth="6" strokeLinecap="round" />
      <rect x="376" y="186" width="48" height="10" rx="3" fill="#1a1a1a" />

      {/* Twin ropes from hook to spreader corners */}
      <line x1="400" y1="252" x2="160" y2="318" stroke="#222" strokeWidth="2.5" />
      <line x1="400" y1="252" x2="640" y2="318" stroke="#222" strokeWidth="2.5" />

      {/* Spreader (lifting) bar */}
      <rect x="120" y="316" width="560" height="16" rx="3" fill="#2a2a2a" />
      <rect x="120" y="316" width="560" height="5" rx="3" fill="#3d3d3d" />

      {/* Short ropes from spreader to container top corners */}
      <line x1="180" y1="332" x2="200" y2="356" stroke="#222" strokeWidth="2.5" />
      <line x1="620" y1="332" x2="600" y2="356" stroke="#222" strokeWidth="2.5" />
      <line x1="380" y1="332" x2="380" y2="356" stroke="#222" strokeWidth="2.5" />
      <line x1="420" y1="332" x2="420" y2="356" stroke="#222" strokeWidth="2.5" />

      {/* Container body */}
      <defs>
        <linearGradient id="hoistBlue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A8DDE" />
          <stop offset="50%" stopColor="#1E78D6" />
          <stop offset="100%" stopColor="#155A9F" />
        </linearGradient>
      </defs>
      <rect x="180" y="356" width="440" height="320" rx="6" fill="url(#hoistBlue)" />

      {/* Top + bottom rails */}
      <rect x="180" y="356" width="440" height="16" rx="3" fill="#1664B8" />
      <rect x="180" y="660" width="440" height="16" rx="3" fill="#0F4E84" />

      {/* Corrugations */}
      {ribs}

      {/* Door seam right edge */}
      <line x1="618" y1="376" x2="618" y2="660" stroke="#0F4E84" strokeWidth="2" />
      <line x1="182" y1="376" x2="182" y2="660" stroke="#0F4E84" strokeWidth="2" />

      {/* Top corner castings */}
      <rect x="178" y="354" width="40" height="22" rx="2" fill="#0F4E84" />
      <rect x="582" y="354" width="40" height="22" rx="2" fill="#0F4E84" />
      {/* Bottom corner castings */}
      <rect x="178" y="656" width="40" height="22" rx="2" fill="#0B3E69" />
      <rect x="582" y="656" width="40" height="22" rx="2" fill="#0B3E69" />

      {/* Side label */}
      <text x="400" y="520" textAnchor="middle"
      fontFamily="Geist, sans-serif" fontSize="46" fontWeight="700"
      fill="rgba(255,255,255,.92)" letterSpacing="5">NASHIR</text>
      <text x="400" y="552" textAnchor="middle"
      fontFamily="JetBrains Mono, monospace" fontSize="13"
      fill="rgba(255,255,255,.55)" letterSpacing="5">ENTERPRISE · DHAKA</text>

      {/* Small spec mark */}
      <rect x="206" y="610" width="80" height="22" rx="2" fill="rgba(0,0,0,.18)" />
      <text x="246" y="625" textAnchor="middle"
      fontFamily="JetBrains Mono, monospace" fontSize="10"
      fill="rgba(255,255,255,.7)" letterSpacing="2">NSHR · 40HC</text>
    </svg>);

}

function Hoist({ lang }) {
  const T = HOIST_COPY[lang];
  const sectionRef = $hRef(null);
  const targetRef = $hRef(0); // raw scroll-derived progress
  const [pSmooth, setPSmooth] = $hSt(0); // lerp-smoothed progress used by render
  // Tablet view (and below): the side notes shouldn't slide horizontally.
  const [isTablet, setIsTablet] = $hSt(
    typeof window !== "undefined" && window.innerWidth <= 980
  );
  // Mobile: the scroll-driven crane animation is replaced by a clean,
  // static, CSS-driven layout — so we drop the inline transforms entirely.
  const [isMobile, setIsMobile] = $hSt(
    typeof window !== "undefined" && window.innerWidth <= 600
  );

  /* --------- Update raw target whenever scroll/resize happens --------- */
  $hFx(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!sectionRef.current) return;
      const r = sectionRef.current.getBoundingClientRect();
      const ih = window.innerHeight;
      // Animation runs in 1 viewport of scroll, while the section is
      // transitioning from "just entering" to "top hits the top".
      // By the time the section pins, the animation is already complete,
      // so the user never feels the page "stuck" during the sticky hold.
      const totalRange = ih;
      const distance = ih - r.top;
      const prog = Math.max(0, Math.min(1, distance / totalRange));
      targetRef.current = prog;
      setIsTablet(window.innerWidth <= 980);
      setIsMobile(window.innerWidth <= 600);
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* --------- Continuous lerp loop: gives the "weight" of a real lift --------- */
  $hFx(() => {
    let raf;
    const loop = () => {
      setPSmooth((prev) => {
        const target = targetRef.current;
        const next = prev + (target - prev) * 0.16;
        return Math.abs(target - next) < 0.0005 ? target : next;
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // easeOutCubic — fast initial pull, gentle settle. Reads as decisive.
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const e = easeOutCubic(pSmooth);

  // Container is BIG from the moment it enters and gets pulled UP
  // by a meaningful amount as user scrolls. Scale grows subtly so it
  // also feels like it's coming closer.
  const liftY = -e * 22; // vh — large upward translation
  const scale = 1.02 + e * 0.10;
  const rigStyle = {
    transform: `translate(-50%, ${liftY}vh) scale(${scale})`
  };

  // Copy fades/lifts in as the rig settles
  const copyOpacity = Math.max(0, Math.min(1, (e - 0.18) / 0.55));
  const copyY = (1 - copyOpacity) * 24;
  const copyStyle = { opacity: copyOpacity, transform: `translateY(${copyY}px)` };

  // Top side notes — fade in earlier so they're already there as user enters
  // and gently slide INWARD (toward center) as the rig lifts.
  const sideOpacity = Math.max(0, Math.min(1, (e - 0.04) / 0.4));
  const sideY = (1 - sideOpacity) * 12;
  // In tablet view (and below) the side notes stay put — no horizontal slide.
  const sideInset = isTablet ? 0 : e * 70; // px — how far the side notes slide toward center
  const sideStyleL = { opacity: sideOpacity, transform: `translate(${sideInset}px, ${sideY}px)` };
  const sideStyleR = { opacity: sideOpacity, transform: `translate(${-sideInset}px, ${sideY}px)` };

  // Watermark drifts slightly opposite for parallax
  const markStyle = {
    transform: `translateY(${(1 - e) * 36}px)`,
    opacity: 0.55 + e * 0.45
  };

  // On mobile we hand the whole section over to CSS — a clean static
  // layout with its own smooth entrance transitions. Strip every
  // scroll-derived inline style so nothing fights the stylesheet.
  const rigS = isMobile ? undefined : rigStyle;
  const copyS = isMobile ? undefined : copyStyle;
  const sideSL = isMobile ? undefined : sideStyleL;
  const sideSR = isMobile ? undefined : sideStyleR;
  const markS = isMobile ? undefined : markStyle;

  return (
    <section ref={sectionRef} className="hoist" id="hoist">
      <div className="hoist__sticky" style={{ backgroundColor: "rgb(237, 237, 237)" }}>
        <div className="hoist__mark hoist__mark--l" style={markS} aria-hidden="true">INDUSTRIAL</div>
        <div className="hoist__mark hoist__mark--r" style={markS} aria-hidden="true">SOLUTIONS</div>

        <div className="hoist__rig" style={rigS}>
          <img src="container.png" alt="Blue shipping container being lifted by a crane hook and rigging" className="hoist__img" draggable="false" />
        </div>

        <div className="hoist__side hoist__side--l" style={sideSL}>
          <span className="hoist__side-k">{T.sideL.k}</span>
          <span className="hoist__side-v">{T.sideL.v}</span>
        </div>
        <div className="hoist__side hoist__side--r" style={sideSR}>
          <span className="hoist__side-k">{T.sideR.k}</span>
          <span className="hoist__side-v">{T.sideR.v}</span>
        </div>

        <div className="hoist__stats" style={copyS}>
          {T.stats.map((s, i) =>
          <div key={i} className="hoist__stat">
              <div className="hoist__stat-v">{s.v}</div>
              <div className="hoist__stat-k">{s.k}</div>
            </div>
          )}
        </div>

        <div className="hoist__tag" style={copyS}>
          {T.tag.map((line, i) => <div key={i}>{line}</div>)}
        </div>
      </div>
    </section>);

}

window.Hoist = Hoist;