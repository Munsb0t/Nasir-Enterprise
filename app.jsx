/* global React, ReactDOM, Nav, Hero, Hoist, StatsBand, Services, Process, Customers, Contact, FooterMin, useReveal,
   useTweaks, TweaksPanel, TweakSection, TweakColor, TweakToggle */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "headBg": "#BBD5E2",
  "footBg": "#DDF4FF",
  "showHeadBg": true,
  "showFootBg": true,
  "accentColor": "#349DE0"
}/*EDITMODE-END*/;

function App() {
  const [lang, setLang] = React.useState("en");
  const [route, setRoute] = React.useState("home");
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  useReveal();

  React.useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty('--head-bg', t.showHeadBg ? t.headBg : 'transparent');
    r.setProperty('--foot-bg', t.showFootBg ? t.footBg : 'transparent');
    r.setProperty('--accent', t.accentColor);
  }, [t]);

  React.useEffect(() => {
    const sections = ["home","services","process","reviews","contact"];
    const io = new IntersectionObserver((entries) => {
      const visible = entries.filter(e => e.isIntersecting)
        .sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setRoute(visible.target.id);
    }, { rootMargin: "-40% 0px -50% 0px", threshold: [0, .25, .5, .75, 1] });
    sections.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Nav lang={lang} setLang={setLang} route={route} setRoute={setRoute}/>
      <main>
        <Hero lang={lang}/>
        <Hoist lang={lang}/>
        <Services lang={lang}/>
        <Process lang={lang}/>
        <Customers lang={lang}/>
        <Contact lang={lang}/>
      </main>
      <TweaksPanel>
        <TweakSection label="Info cards"/>
        <TweakToggle label="Show head background" value={t.showHeadBg}
                     onChange={(v) => setTweak('showHeadBg', v)}/>
        <TweakColor  label="Head color" value={t.headBg}
                     options={["#BBD5E2", "#DDE8E0", "#E8E2D2", "#FFFFFF", "#1A82C4"]}
                     onChange={(v) => setTweak('headBg', v)}/>
        <TweakToggle label="Show foot background" value={t.showFootBg}
                     onChange={(v) => setTweak('showFootBg', v)}/>
        <TweakColor  label="Foot color" value={t.footBg}
                     options={["#DDF4FF", "#F0EAE0", "#E8E2D2", "#FFFFFF", "#DCEAF4"]}
                     onChange={(v) => setTweak('footBg', v)}/>
        <TweakSection label="Headline accent"/>
        <TweakColor  label="One Roof color" value={t.accentColor}
                     options={["#349DE0", "#1A82C4", "#A88374", "#161616", "#E3B23C"]}
                     onChange={(v) => setTweak('accentColor', v)}/>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
