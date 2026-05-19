/* global React, I */
const { useState } = React;

/* ---------------- HOW WE WORK — Venn diagram with 3 hexagons ---------------- */
function HowWeWork({ lang }) {
  const T = {
    en: {
      eye: "How we work",
      titlePill: "A simple, dependable process.",
      sideK: "What you can expect",
      sideH: "Every shipment, one specialist.",
      sideP: "From your first call to delivery, one person owns your order — and answers your phone.",
      core: "You",
      coreSub: "the customer",
      nodes: [
        { n: "01", label: "We listen", d: "Phone, WhatsApp, email." },
        { n: "02", label: "We source", d: "Verified suppliers in BD · CN · HK." },
        { n: "03", label: "We deliver", d: "Cleared, inspected, on time." },
      ],
    },
    zh: {
      eye: "工作流程",
      titlePill: "简单、可靠、有据可查。",
      sideK: "您可以期待",
      sideH: "每一票货，一位负责人。",
      sideP: "从来电到交付，专人负责，专人接听。",
      core: "您",
      coreSub: "客户",
      nodes: [
        { n: "01", label: "倾听", d: "电话 / WhatsApp / 邮件" },
        { n: "02", label: "采购", d: "孟 · 中 · 港 核验供应商" },
        { n: "03", label: "交付", d: "清关、检验、准时" },
      ],
    },
    bn: {
      eye: "আমাদের প্রক্রিয়া",
      titlePill: "সহজ, নির্ভরযোগ্য, স্বচ্ছ।",
      sideK: "যা আশা করতে পারেন",
      sideH: "প্রতিটি অর্ডারে একজন দায়িত্বশীল।",
      sideP: "প্রথম কল থেকে ডেলিভারি — একজনই ফোন ধরেন, একজনই দায়িত্বে।",
      core: "আপনি",
      coreSub: "গ্রাহক",
      nodes: [
        { n: "০১", label: "শুনি", d: "ফোন / হোয়াটসঅ্যাপ / ইমেইল" },
        { n: "০২", label: "সংগ্রহ", d: "BD · CN · HK যাচাইকৃত" },
        { n: "০৩", label: "ডেলিভারি", d: "ক্লিয়ার, পরিদর্শন, সময়মতো" },
      ],
    },
  }[lang];

  return (
    <section id="process" className="section how">
      <div className="wrap">
        <div className="how__head reveal">
          <div>
            <span className="eyebrow">{T.eye}</span>
            <div className="how__title-pill" style={{marginTop:"18px"}}>{T.titlePill}</div>
          </div>
          <div className="how__side reveal reveal--d1">
            <div className="k">{T.sideK}</div>
            <h3>{T.sideH}</h3>
            <p>{T.sideP}</p>
          </div>
        </div>

        <div className="venn reveal reveal--d1">
          <VennDiagram nodes={T.nodes} core={T.core} coreSub={T.coreSub} />
        </div>
      </div>
    </section>
  );
}

function VennDiagram({ nodes, core, coreSub }) {
  // viewBox 800 x 540
  // Three overlapping dashed circles + 3 hexagons at outer points + center node
  const HEX = (cx, cy, r) => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    return pts.map(p => p.map(v => v.toFixed(1)).join(",")).join(" ");
  };

  // Layout
  const cx = 400, cy = 320;
  // Three big dashed circles overlapping
  const circles = [
    { cx: 400, cy: 240, r: 180 }, // top
    { cx: 290, cy: 360, r: 180 }, // bottom-left
    { cx: 510, cy: 360, r: 180 }, // bottom-right
  ];
  // Hexagons at outer points (slightly outside the circles)
  const hexes = [
    { cx: 400, cy: 70,  r: 58, ...nodes[0] },
    { cx: 110, cy: 430, r: 58, ...nodes[1] },
    { cx: 690, cy: 430, r: 58, ...nodes[2] },
  ];

  return (
    <svg viewBox="0 0 800 540" xmlns="http://www.w3.org/2000/svg">
      {/* Dashed circles */}
      {circles.map((c, i) => (
        <circle key={i} className="circle" cx={c.cx} cy={c.cy} r={c.r} />
      ))}

      {/* Arms (lines from hexagons to center) */}
      {hexes.map((h, i) => (
        <line key={i} className="arm" x1={h.cx} y1={h.cy} x2={cx} y2={cy} />
      ))}

      {/* Center node */}
      <circle className="ring" cx={cx} cy={cy} r="38" />
      <circle className="center" cx={cx} cy={cy} r="9" />
      <text className="core-label" x={cx} y={cy - 50}>{core}</text>
      <text className="core-sub" x={cx} y={cy - 50 + 18}>{coreSub}</text>

      {/* Hexagons */}
      {hexes.map((h, i) => {
        // Position labels OUTSIDE the hex (away from center)
        const isTop = i === 0;
        const isLeft = i === 1;
        const labelAnchor = isTop ? "middle" : isLeft ? "end" : "start";
        const labelX = isTop ? h.cx : isLeft ? h.cx - h.r - 14 : h.cx + h.r + 14;
        const labelY = isTop ? h.cy - h.r - 22 : h.cy - 6;
        const descY  = isTop ? h.cy - h.r - 4  : h.cy + 14;

        return (
          <g key={i} className="hex-group">
            <polygon className="hex-fill" points={HEX(h.cx, h.cy, h.r)} />
            <text className="hex-num" x={h.cx} y={h.cy - 14} textAnchor="middle">{h.n}</text>
            <g transform={`translate(${h.cx - 14},${h.cy - 4})`}>
              {/* Inline icons inside the hex */}
              {i === 0 && (
                <path className="hex-icon" d="M14 22 L14 16 M8 24 L20 24 M3 12 L25 12 L23 24 L5 24 Z" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(-6,-2)"/>
              )}
              {i === 1 && (
                <path className="hex-icon" d="M4 16 L14 6 L24 16 M7 14 L7 24 L21 24 L21 14" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(-3,-2)"/>
              )}
              {i === 2 && (
                <path className="hex-icon" d="M3 20 c4 -3 8 -3 12 0 c4 3 8 3 12 0 M5 15 l1 -7 h16 l1 7 M14 8 v-4 M11 4 h6" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(-3,-2)"/>
              )}
            </g>
            <text className="hex-label" x={labelX} y={labelY} textAnchor={labelAnchor}>{h.label}</text>
            <text className="hex-desc"  x={labelX} y={descY}  textAnchor={labelAnchor}>{h.d}</text>
          </g>
        );
      })}
    </svg>
  );
}

/* ---------------- MARQUEE ---------------- */
function Marquee({ lang }) {
  const words = {
    en: ["Trusted since 1991","Hardware","Imports","CNF","Chattogram","Hong Kong","Dhaka","Spare Parts","On-time","Bonded"],
    zh: ["1991 起信赖","五金","进口","清关","吉大港","香港","达卡","配件","准时","保税"],
    bn: ["১৯৯১ থেকে বিশ্বস্ত","হার্ডওয়্যার","আমদানি","সিএনএফ","চট্টগ্রাম","হংকং","ঢাকা","স্পেয়ার পার্টস","সময়মতো","বন্ডেড"],
  }[lang];
  const all = [...words, ...words];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {all.map((w, i) => <span key={i}>{w}</span>)}
      </div>
    </div>
  );
}

/* ---------------- REVIEWS (staircase with L-blob avatars + clay cards) ---------------- */
const REVIEWS = {
  en: [
    { name: "Md. Rafiqul Karim", role: "Owner · Karim Construction", body: "Three decades and not one delayed pickup. When my site needs 400 anchor bolts by lunch, Samadhad has them on the truck by 10.", tag: "Samadhad · Hardware", bg: "" },
    { name: "Chen Wei (陈伟)",   role: "Sourcing Manager · Shenzhen",  body: "Our LC documentation was processed faster than our HK partners promised. Rupali's team in Chattogram is unusually competent.", tag: "Rupali · CNF", bg: "blue" },
    { name: "Farhana Akter",    role: "Procurement Head · BSRM Steel",body: "Heavy-machinery bearings, transparent pricing, and a real person who picks up the phone in Dhaka. Hard to find — we kept them.", tag: "Nasir · Imports", bg: "paper" },
  ],
  zh: [
    { name: "卡里姆先生", role: "Karim Construction 老板", body: "三十年合作，没有一次延误。中午前要 400 个螺栓？十点就在卡车上。", tag: "Samadhad · 五金", bg: "" },
    { name: "陈伟", role: "深圳采购经理", body: "信用证文件比香港伙伴承诺得还快。Rupali 吉大港团队水平令人惊艳。", tag: "Rupali · 清关", bg: "blue" },
    { name: "Farhana Akter", role: "BSRM 钢铁采购主管", body: "重型机械轴承，价格透明，达卡有真人接电话——难得的伙伴，我们留了下来。", tag: "Nasir · 进口", bg: "paper" },
  ],
  bn: [
    { name: "মো. রফিকুল করিম", role: "মালিক · করিম কন্সট্রাকশন", body: "তিন দশকে একবারও পিকআপ দেরিতে হয়নি। সাইটে দুপুর আগে ৪০০ অ্যাঙ্কর বোল্ট দরকার? সকাল ১০টায় ট্রাকে।", tag: "সামাধাদ · হার্ডওয়্যার", bg: "" },
    { name: "চেন ওয়েই", role: "সোর্সিং ম্যানেজার · শেনঝেন", body: "আমাদের LC ডকুমেন্ট হংকং পার্টনারদের প্রতিশ্রুতির চেয়েও দ্রুত। চট্টগ্রামে রূপালীর টিম অসাধারণ।", tag: "রূপালী · সিএনএফ", bg: "blue" },
    { name: "ফারহানা আক্তার", role: "BSRM স্টিল · প্রকিউরমেন্ট হেড", body: "ভারী যন্ত্রপাতির বিয়ারিং, স্বচ্ছ দাম, ঢাকায় আসল মানুষ ফোন ধরে — এমন পার্টনার সহজে মেলে না।", tag: "নাশির · আমদানি", bg: "paper" },
  ],
};

function Reviews({ lang }) {
  const T = {
    en: { eye: "Customer voices", h: "Trusted across Bangladesh, China and Hong Kong.", lede: "Three generations of customers. Most found us by word of mouth — and stayed.", more: "Read more stories" },
    zh: { eye: "客户之声", h: "孟加拉、中国与香港共同信赖。", lede: "三代客户。大多数是口碑相传找到我们，并一直合作至今。", more: "更多故事" },
    bn: { eye: "গ্রাহকদের কথা", h: "বাংলাদেশ, চীন ও হংকং জুড়ে বিশ্বস্ত।", lede: "তিন প্রজন্মের গ্রাহক। বেশিরভাগই মুখে মুখে শুনে এসেছেন — এবং থেকে গেছেন।", more: "আরও পড়ুন" },
  }[lang];

  const reviews = REVIEWS[lang];
  const [idx, setIdx] = useState(0);

  return (
    <section id="reviews" className="section reviews">
      <div className="wrap">
        <div className="reviews__head reveal">
          <div>
            <span className="eyebrow">{T.eye}</span>
            <h2 style={{marginTop:"14px"}}>{T.h}</h2>
          </div>
          <p>{T.lede}</p>
        </div>

        <div className="review-grid">
          {reviews.map((r, i) => (
            <article key={i} className={"review " + (r.bg ? "review--" + r.bg : "") + " reveal reveal--d" + (i+1)}>
              <div className="review__avatar" aria-hidden="true">
                <div className="blob b1"/>
                <div className="blob b2"/>
                <div className="blob b3"/>
                <div className="meta">
                  <div className="name">{r.name}</div>
                  <div className="role">{r.role}</div>
                </div>
                <div className="stars">
                  {[0,1,2,3,4].map(s => (
                    <svg key={s} width="12" height="12" viewBox="0 0 24 24"><path d="M12 2l3 7h7l-5.5 4.5L18 22l-6-4-6 4 1.5-8.5L2 9h7z" fill="currentColor"/></svg>
                  ))}
                </div>
              </div>
              <div className="review__body">
                <span className="quote-mark">"</span>
                <div className="text">
                  {r.body}
                  <div className="tag">— {r.tag}</div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="reviews__nav">
          <button aria-label="Previous review" onClick={() => setIdx(i => Math.max(0, i-1))}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <div className="reviews__dots">
            {[0,1,2].map(i => <span key={i} className={i === idx ? "on" : ""}/>)}
          </div>
          <button aria-label="Next review" onClick={() => setIdx(i => Math.min(2, i+1))}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>

        {/* Curved company name arching behind/below the reviews */}
        <div className="curve-wrap reveal" aria-hidden="true">
          <svg className="curve" viewBox="0 0 1100 240">
            <defs>
              <path id="arc" d="M 40 210 Q 550 -70 1060 210"/>
            </defs>
            <text>
              <textPath href="#arc" startOffset="50%" textAnchor="middle">NASHIR · ENTERPRISE</textPath>
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
function Contact({ lang }) {
  const T = {
    en: {
      eye: "Get in touch",
      h: ["Let's talk about what you ", "need."],
      lede: "Call, message, or drop into our Dhaka office. We answer in English, 中文 and বাংলা.",
      callKey: "Call us", mailKey: "Email", visitKey: "Visit", hoursKey: "Office hours",
      visit: "112 New Eskaton Road,\nRamna, Dhaka 1000, BD",
      hours: "Sat – Thu · 9:00 – 18:00\nFriday closed",
      formH: "Send us a request",
      formS: "Reply within one business day.",
      name: "Your name", company: "Company", email: "Email", svc: "Service needed",
      msg: "Tell us what you're looking for", submit: "Send request", sent: "✓ Got it — we'll be in touch shortly.",
      svcs: ["Hardware (Samadhad)","Imports (Nasir)","CNF services (Rupali)","Not sure yet"],
    },
    zh: {
      eye: "联系我们", h: ["让我们谈谈您的", "需求。"],
      lede: "电话、邮件，或亲临我们的达卡办公室。我们可使用 English、中文 和 বাংলা 沟通。",
      callKey:"电话", mailKey:"邮箱", visitKey:"地址", hoursKey:"营业时间",
      visit: "112 New Eskaton Road,\nRamna, Dhaka 1000",
      hours: "周六 – 周四 · 9:00 – 18:00\n周五休息",
      formH: "发送询盘", formS: "一个工作日内回复。",
      name:"姓名", company:"公司", email:"邮箱", svc:"业务类型",
      msg:"请说明您的需求", submit:"发送", sent:"✓ 已收到——我们会尽快回复。",
      svcs:["五金 (Samadhad)","进口 (Nasir)","清关 (Rupali)","暂未确定"],
    },
    bn: {
      eye: "যোগাযোগ", h: ["আপনার প্রয়োজন নিয়ে ", "কথা বলি।"],
      lede: "ফোন, ইমেল বা সরাসরি আমাদের ঢাকা অফিসে আসুন। আমরা ইংরেজি, 中文 ও বাংলায় সাড়া দিই।",
      callKey:"কল করুন", mailKey:"ইমেইল", visitKey:"অফিস", hoursKey:"অফিস সময়",
      visit: "১১২ নিউ এস্কাটন রোড,\nরমনা, ঢাকা ১০০০",
      hours: "শনি – বৃহঃ · ৯:০০ – ১৮:০০\nশুক্রবার বন্ধ",
      formH: "অনুরোধ পাঠান", formS: "এক কর্মদিবসের মধ্যে উত্তর।",
      name:"নাম", company:"প্রতিষ্ঠান", email:"ইমেইল", svc:"কোন সেবা",
      msg:"কী খুঁজছেন বলুন", submit:"পাঠান", sent:"✓ পেয়েছি — শীঘ্রই যোগাযোগ করব।",
      svcs:["হার্ডওয়্যার (সামাধাদ)","আমদানি (নাশির)","সিএনএফ (রূপালী)","এখনও নিশ্চিত নই"],
    },
  }[lang];

  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); setSent(true); setTimeout(()=>setSent(false), 4000); };

  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <div className="contact__grid">
          <div>
            <span className="eyebrow reveal" style={{color:"rgba(255,255,255,.55)"}}>{T.eye}</span>
            <h2 className="reveal reveal--d1" style={{marginTop:"14px"}}>
              {T.h[0]}<em>{T.h[1]}</em>
            </h2>
            <p className="reveal reveal--d2">{T.lede}</p>

            <div className="contact__list">
              <div className="contact__item reveal reveal--d1">
                <div className="k"><I.Phone/> {T.callKey}</div>
                <div className="v">+880 2 9332 198</div>
                <div className="x">+880 1713 045 921 (WhatsApp)</div>
              </div>
              <div className="contact__item reveal reveal--d2">
                <div className="k"><I.Mail/> {T.mailKey}</div>
                <div className="v">hello@nashir.com.bd</div>
                <div className="x">trade@nashir.com.bd</div>
              </div>
              <div className="contact__item reveal reveal--d3">
                <div className="k"><I.Pin/> {T.visitKey}</div>
                <div className="v" style={{fontSize:"18px",whiteSpace:"pre-line"}}>{T.visit}</div>
              </div>
              <div className="contact__item reveal reveal--d4">
                <div className="k">⏰ {T.hoursKey}</div>
                <div className="v" style={{fontSize:"18px",whiteSpace:"pre-line"}}>{T.hours}</div>
              </div>
            </div>
          </div>

          <form className="contact__card reveal reveal--d2" onSubmit={submit}>
            <h3>{T.formH}</h3>
            <div style={{color:"rgba(255,255,255,.6)",fontSize:"14px"}}>{T.formS}</div>
            <div className="row">
              <div className="field"><label>{T.name}</label><input required placeholder="Md. Karim" /></div>
              <div className="field"><label>{T.company}</label><input placeholder="Karim Construction Ltd." /></div>
              <div className="field field--wide"><label>{T.email}</label><input required type="email" placeholder="you@company.com" /></div>
              <div className="field field--wide">
                <label>{T.svc}</label>
                <select defaultValue="">
                  <option value="" disabled>—</option>
                  {T.svcs.map((s,i) => <option key={i}>{s}</option>)}
                </select>
              </div>
              <div className="field field--wide"><label>{T.msg}</label><textarea placeholder="Quantities, timelines, ports — anything we should know."/></div>
            </div>
            <button type="submit" className="btn btn--blue" style={{marginTop:"18px",alignSelf:"flex-start"}}>
              {sent ? T.sent : T.submit} {!sent && <I.Arrow/>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FOOTER (two-rectangle layout from sketch) ---------------- */
function Footer({ lang }) {
  const T = {
    en: { rights: "All rights reserved", tag: "Hardware, Imports & CNF · Since 1991",
          c1: "Companies", c2: "Quick links", c3: "Contact", c4: "Languages",
          links: { c1:[["Samadhad Warehouse","#services"],["Nasir Spare Parts","#services"],["Rupali Traders","#services"]],
                   c2:[["Services","#services"],["How we work","#process"],["Customers","#reviews"],["Contact","#contact"]],
                   c3:[["+880 2 9332 198","tel:+88029332198"],["hello@nashir.com.bd","mailto:hello@nashir.com.bd"],["Dhaka office","#contact"]],
                   c4:[["English","#"],["中文","#"],["বাংলা","#"]] } },
    zh: { rights: "保留所有权利", tag: "五金、进口与清关代理 · 始于 1991",
          c1: "子公司", c2: "快速导航", c3: "联系", c4: "语言",
          links: { c1:[["Samadhad 仓库","#services"],["Nasir 配件","#services"],["Rupali 贸易","#services"]],
                   c2:[["业务","#services"],["流程","#process"],["客户","#reviews"],["联系","#contact"]],
                   c3:[["+880 2 9332 198","tel:+88029332198"],["hello@nashir.com.bd","mailto:hello@nashir.com.bd"],["达卡办公室","#contact"]],
                   c4:[["English","#"],["中文","#"],["বাংলা","#"]] } },
    bn: { rights: "সর্বস্বত্ব সংরক্ষিত", tag: "হার্ডওয়্যার, আমদানি ও সিএনএফ · ১৯৯১ থেকে",
          c1: "প্রতিষ্ঠানসমূহ", c2: "দ্রুত লিঙ্ক", c3: "যোগাযোগ", c4: "ভাষা",
          links: { c1:[["সামাধাদ ওয়্যারহাউস","#services"],["নাশির স্পেয়ার পার্টস","#services"],["রূপালী ট্রেডার্স","#services"]],
                   c2:[["সেবা","#services"],["প্রক্রিয়া","#process"],["গ্রাহক","#reviews"],["যোগাযোগ","#contact"]],
                   c3:[["+880 2 9332 198","tel:+88029332198"],["hello@nashir.com.bd","mailto:hello@nashir.com.bd"],["ঢাকা অফিস","#contact"]],
                   c4:[["English","#"],["中文","#"],["বাংলা","#"]] } },
  }[lang];

  return (
    <footer className="footer-wrap">
      <div className="wrap">
        <div className="footer-blocks">
          <div className="footer-blocks__a">
            <div className="brand" style={{textDecoration:"none"}}>
              <div className="brand__mark"><span>N</span></div>
              <div>
                <div className="brand__name">Nashir Enterprise</div>
                <div className="brand__sub">Est. 1991 · Dhaka, BD</div>
              </div>
            </div>
            <div style={{marginTop:"24px",fontSize:"14px",color:"var(--ink-2)",lineHeight:1.55}}>{T.tag}</div>
            <a href="#contact" className="pill-cta" style={{alignSelf:"flex-start",marginTop:"18px"}}
               onClick={(e)=>{e.preventDefault();document.getElementById("contact").scrollIntoView({behavior:"smooth"})}}>
              {lang==="en"?"Talk to us":lang==="zh"?"联系我们":"কথা বলুন"} <I.Arrow/>
            </a>
          </div>
          <div className="footer-blocks__b">
            {[["c1",T.c1],["c2",T.c2],["c3",T.c3],["c4",T.c4]].map(([k,h]) => (
              <div className="foot-col" key={k}>
                <h4>{h}</h4>
                {T.links[k].map(([label, href], i) => (
                  <a key={i} href={href}
                     onClick={(e)=>{ if(href.startsWith("#")){e.preventDefault(); const el=document.querySelector(href); if(el) el.scrollIntoView({behavior:"smooth"});} }}>
                    {label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="footer-credit">
          <div>© {new Date().getFullYear()} Nashir Enterprise · {T.rights}.</div>
          <div style={{display:"flex",gap:"22px"}}>
            <span>TIN: 213-104-0921</span>
            <span>BIN: 002817394-0202</span>
            <span>C&F: CNF-1287</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

window.HowWeWork = HowWeWork;
window.Marquee = Marquee;
window.Reviews = Reviews;
window.Contact = Contact;
window.Footer = Footer;
