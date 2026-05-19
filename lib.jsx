/* global React */
const { useEffect, useRef, useState } = React;

/* ---------- Hooks ---------- */
function useReveal() {
  useEffect(() => {
    // Mark html as JS-ready so default visibility kicks in
    document.documentElement.classList.add("js-ready");
    const els = document.querySelectorAll(".reveal");
    // Fallback: mark everything is-in after a beat, in case observer never fires
    const safety = setTimeout(() => {
      els.forEach((el) => el.classList.add("is-in"));
    }, 2200);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => { io.disconnect(); clearTimeout(safety); };
  }, []);
}

function useCounter(target, duration = 1600, startWhen = true) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!startWhen) return;
    let raf, t0;
    const tick = (t) => {
      if (!t0) t0 = t;
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, startWhen]);
  return val;
}

/* ---------- Icons ---------- */
const I = {
  Arrow: (p) => (
    <svg className="arr" width="14" height="14" viewBox="0 0 14 14" fill="none" {...p}>
      <path d="M3 11L11 3M11 3H4.5M11 3V9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Check: (p) => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" {...p}>
      <path d="M2 7.5L5.5 11L12 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Phone: (p) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M22 16.92V20a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3.08a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.92Z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Mail: (p) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  ),
  Pin: (p) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M12 22s-7-6.5-7-12a7 7 0 1 1 14 0c0 5.5-7 12-7 12Z" stroke="currentColor" strokeWidth="1.4"/>
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.4"/>
    </svg>
  ),
  Bolt: (p) => (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" {...p}>
      <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  Ship: (p) => (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M3 17c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 6 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M5 14l1-5h12l1 5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M12 4v5M9 9h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  Box: (p) => (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M3 7l9-4 9 4-9 4-9-4Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M3 7v10l9 4 9-4V7" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M12 11v10" stroke="currentColor" strokeWidth="1.4"/>
    </svg>
  ),
  Hand: (p) => (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M8 11V5a1.5 1.5 0 1 1 3 0v5M11 10V4a1.5 1.5 0 1 1 3 0v6M14 10V6a1.5 1.5 0 1 1 3 0v7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M5 11c0-1 1.5-1.5 2.5-.5L9 12v3a6 6 0 0 0 6 6h0a6 6 0 0 0 6-6v-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Doc: (p) => (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M6 3h8l4 4v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M14 3v4h4M8 12h8M8 16h8M8 8h3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
};

window.I = I;
window.useReveal = useReveal;
window.useCounter = useCounter;
