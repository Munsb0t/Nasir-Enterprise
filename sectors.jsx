/* global React, I */

const SECTORS = {
  en: [
    {
      key: "samadhad",
      kicker: "Hardware · Retail & Trade",
      name: "Samadhad Warehouse",
      desc: "Bangladesh's go-to source for reliable nuts, bolts, washers and fasteners. Bulk stocked, always available.",
      bullets: ["1,000+ SKUs in stock", "Trade & retail pricing", "Same-day pickup in Dhaka"],
      detail: {
        num: "01 / Hardware",
        head: "Reliable nuts, bolts, washers and screws.",
        items: [
          { b: "Trusted by builders & industries", t: "Serving construction firms across Bangladesh for over 30 years." },
          { b: "Durable quality, always in stock", t: "Tested grades, indexed inventory, dependable supply." },
        ],
      },
    },
    {
      key: "nasir",
      kicker: "Imports · Industrial Supply",
      name: "Nasir Spare Parts",
      desc: "From spare parts to heavy machinery — we source from China and Hong Kong and deliver to your floor.",
      bullets: ["China · HK · Taiwan sourcing", "OEM & after-market parts", "Custom procurement on request"],
      detail: {
        num: "02 / Imports",
        head: "From spare parts to heavy machinery.",
        items: [
          { b: "We import what your business needs", t: "Direct supplier relationships, transparent pricing." },
          { b: "Big or small, your requirement is ours", t: "From a single bearing to a full container, handled end-to-end." },
          { b: "Daily updates from origin", t: "You always know where your shipment is." },
        ],
      },
    },
    {
      key: "rupali",
      kicker: "Logistics · CNF Agency",
      name: "Rupali Traders",
      desc: "Clearing & forwarding services that keep your supply chain moving. Licensed, audited, on time.",
      bullets: ["C&F licence #CNF-1287", "Chattogram & Mongla ports", "End-to-end paperwork"],
      detail: {
        num: "03 / CNF Services",
        head: "Seamless CNF, without delays.",
        items: [
          { b: "Reliable paperwork", t: "Customs, BoE, LC, BL — handled with precision." },
          { b: "Clear processes, on-time delivery", t: "Dedicated agent for every shipment, daily status updates." },
          { b: "Bonded & approved", t: "Audited yearly, paperwork that holds up." },
          { b: "Door-to-door coverage", t: "From port to your warehouse — anywhere in BD." },
        ],
      },
    },
  ],
  zh: [
    { key:"samadhad", kicker:"五金 · 零售与贸易", name:"Samadhad 仓库", desc:"孟加拉最可靠的螺丝、螺母、垫圈及紧固件供应商，长期备货。", bullets:["1,000+ 型号库存","零售与批发价","达卡当日提货"], detail:{ num:"01 / 五金", head:"可靠的螺丝、螺母、垫圈与紧固件。", items:[{b:"建筑商与工厂信赖", t:"为孟加拉建筑行业服务三十余年。"},{b:"质量稳定，始终有货", t:"分级检测，库存清晰，供应稳定。"}] } },
    { key:"nasir", kicker:"进口 · 工业供应", name:"Nasir 配件", desc:"从配件到重型机械——直接采购自中国与香港，送至您的车间。", bullets:["中港台采购","原厂与副厂件","按需定制采购"], detail:{ num:"02 / 进口", head:"从配件到重型机械。", items:[{b:"业务所需，全部进口", t:"直供厂家，价格透明。"},{b:"无论大小，都是我们的责任", t:"从一颗轴承到整柜货物，全程交付。"},{b:"每日跟踪反馈", t:"实时掌握货物状态。"}] } },
    { key:"rupali", kicker:"物流 · 清关代理", name:"Rupali 贸易", desc:"清关与货代服务，保障您的供应链畅通无阻。持牌、合规、准时。", bullets:["C&F 牌照 #CNF-1287","吉大港与蒙格拉港","全套文件代办"], detail:{ num:"03 / 清关", head:"无延误的清关服务。", items:[{b:"文件准确无误", t:"海关、BoE、LC、BL — 一站式处理。"},{b:"流程清晰，准时送达", t:"专属代理，每日状态更新。"},{b:"持牌合规", t:"年度审计，文件可靠。"},{b:"门到门覆盖", t:"从港口到孟加拉任何仓库。"}] } },
  ],
  bn: [
    { key:"samadhad", kicker:"হার্ডওয়্যার · খুচরা ও পাইকারি", name:"সামাধাদ ওয়্যারহাউস", desc:"নির্ভরযোগ্য নাট, বল্ট, ওয়াশার ও স্ক্রু — সর্বদা মজুদ।", bullets:["১,০০০+ এসকেইউ মজুদ","পাইকারি ও খুচরা দাম","ঢাকায় একই দিনে পিকআপ"], detail:{ num:"০১ / হার্ডওয়্যার", head:"নির্ভরযোগ্য নাট, বল্ট, ওয়াশার ও স্ক্রু।", items:[{b:"নির্মাতা ও শিল্পে বিশ্বস্ত", t:"৩০ বছরের বেশি সময় ধরে সেবা।"},{b:"টেকসই মান, সর্বদা মজুদ", t:"পরীক্ষিত গ্রেড, সুসংগঠিত মজুদ।"}] } },
    { key:"nasir", kicker:"আমদানি · শিল্প সরবরাহ", name:"নাশির স্পেয়ার পার্টস", desc:"স্পেয়ার পার্টস থেকে ভারী যন্ত্রপাতি — চীন ও হংকং থেকে সরাসরি।", bullets:["চীন · হংকং · তাইওয়ান সোর্সিং","ওইএম ও আফটারমার্কেট","কাস্টম প্রকিউরমেন্ট"], detail:{ num:"০২ / আমদানি", head:"স্পেয়ার পার্টস থেকে ভারী যন্ত্রপাতি।", items:[{b:"আপনার যা দরকার, আমরাই আনি", t:"সরাসরি সরবরাহকারী, স্বচ্ছ দাম।"},{b:"ছোট হোক বা বড়, আমাদের দায়িত্ব", t:"একটি বিয়ারিং থেকে পুরো কন্টেইনার।"},{b:"প্রতিদিন আপডেট", t:"শিপমেন্ট কোথায় আছে আপনি জানবেন।"}] } },
    { key:"rupali", kicker:"লজিস্টিকস · সি-অ্যান্ড-এফ", name:"রূপালী ট্রেডার্স", desc:"ক্লিয়ারিং ও ফরওয়ার্ডিং — আপনার সাপ্লাই চেইন সচল।", bullets:["সি-অ্যান্ড-এফ লাইসেন্স #CNF-1287","চট্টগ্রাম ও মংলা পোর্ট","সম্পূর্ণ কাগজপত্র"], detail:{ num:"০৩ / সিএনএফ সেবা", head:"নির্বিঘ্ন সিএনএফ, বিলম্ব ছাড়া।", items:[{b:"নির্ভুল কাগজপত্র", t:"কাস্টমস, BoE, LC, BL — সবকিছু।"},{b:"স্পষ্ট প্রক্রিয়া, সময়মতো ডেলিভারি", t:"প্রতিটি শিপমেন্টে নিবেদিত এজেন্ট।"},{b:"বন্ডেড ও অনুমোদিত", t:"বার্ষিক অডিট, নির্ভরযোগ্য কাগজপত্র।"},{b:"দ্বার থেকে দ্বার", t:"পোর্ট থেকে আপনার গুদাম পর্যন্ত।"}] } },
  ],
};

function Sectors({ lang }) {
  const T = {
    en: { eyebrow: "What we do", h: "Three companies. One promise.", intro: "Each arm of Nashir Enterprise is run by its own dedicated team — so when you call about hardware, parts, or paperwork, you reach a specialist, not a switchboard.",
          fa: "Built on trust.", fb: "Thirty-five years of staying the course — through cycles, ports, and currencies. Same family. Same handshake.",
          fc: "We speak your language.", fd: "Quote, ship, clear — in English, 中文, and বাংলা.",
          cta: "See all services" },
    zh: { eyebrow: "业务范围", h: "三家公司。同一承诺。", intro: "每家子公司由专属团队运营——无论您咨询五金、配件还是清关，接听的都是行业专家。",
          fa: "信赖建于点滴。", fb: "三十五年不变的初心——同一个家族、同一个承诺。",
          fc: "我们说您的语言。", fd: "报价、装运、清关——可用 English、中文 和 বাংলা 沟通。",
          cta: "查看全部业务" },
    bn: { eyebrow: "আমাদের সেবা", h: "তিনটি প্রতিষ্ঠান। একটিই প্রতিশ্রুতি।", intro: "প্রতিটি শাখার নিজস্ব দল রয়েছে — তাই আপনি সরাসরি বিশেষজ্ঞের সঙ্গে কথা বলেন।",
          fa: "বিশ্বাসের উপর গড়া।", fb: "৩৫ বছর ধরে একই পরিবার, একই অঙ্গীকার, একই হ্যান্ডশেক।",
          fc: "আপনার ভাষায় কথা বলি।", fd: "কোটেশন, শিপিং, ক্লিয়ারেন্স — English, 中文, ও বাংলায়।",
          cta: "সব সেবা দেখুন" },
  }[lang];

  const sectors = SECTORS[lang];

  return (
    <section id="services" className="section sectors">
      <div className="wrap">
        <div className="sectors__head reveal">
          <div>
            <span className="eyebrow">{T.eyebrow}</span>
            <h2 style={{marginTop:"14px"}}>{T.h}</h2>
          </div>
          <p className="sectors__intro">{T.intro}</p>
        </div>

        <div className="sgrid">
          {sectors.map((s, i) => (
            <article key={s.key} className={"scard scard--" + s.key + " reveal reveal--d" + (i+1)}>
              <div className="scard__media">
                <Logo brand={s.key}/>
              </div>
              <div className="scard__body">
                <div className="scard__kicker">
                  <span>{s.kicker}</span>
                  <span>{String(i+1).padStart(2,"0")}</span>
                </div>
                <h3 className="scard__title">{s.name}</h3>
                <p className="scard__desc">{s.desc}</p>
                <ul className="scard__list">
                  {s.bullets.map((b,j) => (
                    <li key={j}><I.Check/> <span>{b}</span></li>
                  ))}
                </ul>
                <div className="scard__foot">
                  <a href="#contact" onClick={(e)=>{e.preventDefault();document.getElementById("contact").scrollIntoView({behavior:"smooth"})}}>
                    Get a quote <I.Arrow/>
                  </a>
                  <span style={{fontFamily:"var(--f-mono)",fontSize:"11px",color:"var(--ink-3)",letterSpacing:".14em"}}>· EST 1991</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Staircase blue cards — different vertical offsets create the rhythm */}
        <div className="detail">
          {sectors.map((s, i) => (
            <div key={s.key} className={"detail__card reveal reveal--d" + (i+1)}>
              <div className="detail__num">{s.detail.num}</div>
              <div className="detail__head">{s.detail.head}</div>
              <ul className="detail__list">
                {s.detail.items.map((it, j) => (
                  <li key={j}><b>{it.b}</b>{it.t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Clay feature strip — preserves the "some typo or design" rectangles as actual content */}
        <div className="feature-strip">
          <div className="feature feature--manifesto reveal">
            <div className="feature__eye">{lang==="en"?"Why us":lang==="zh"?"为何选择我们":"কেন আমরা"}</div>
            <div className="feature__h">{T.fa}</div>
            <p className="feature__p">{T.fb}</p>
          </div>
          <div className="feature feature--lang reveal reveal--d1">
            <div className="feature__eye">{lang==="en"?"For BD & Greater China":lang==="zh"?"服务孟加拉与大中华":"বাংলাদেশ ও বৃহত্তর চীন"}</div>
            <div className="feature__h">{T.fc}</div>
            <p className="feature__p">{T.fd}</p>
            <div className="langs">
              <span>English</span><span>中文 · 繁體</span><span>বাংলা</span>
            </div>
          </div>
        </div>

        <div className="sectors__cta">
          <a href="#process" className="pill-cta reveal" onClick={(e)=>{e.preventDefault();document.getElementById("process").scrollIntoView({behavior:"smooth"})}}>
            {T.cta} <I.Arrow/>
          </a>
        </div>
      </div>
    </section>
  );
}

function Logo({ brand }) {
  if (brand === "samadhad") {
    return (
      <svg viewBox="0 0 220 140" width="78%" style={{position:"relative",zIndex:1}}>
        <defs>
          <pattern id="hex" width="14" height="16" patternUnits="userSpaceOnUse">
            <polygon points="7,1 13,5 13,11 7,15 1,11 1,5" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="220" height="140" fill="url(#hex)" opacity=".6"/>
        <g fill="#fff">
          <text x="110" y="62" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="38" textAnchor="middle">Samadhad</text>
          <text x="110" y="92" fontFamily="ui-monospace" fontSize="10" letterSpacing="4" textAnchor="middle" opacity=".75">WAREHOUSE · 1991</text>
          <circle cx="110" cy="112" r="3"/>
          <line x1="78" y1="112" x2="104" y2="112" stroke="#fff" strokeWidth="1" opacity=".4"/>
          <line x1="116" y1="112" x2="142" y2="112" stroke="#fff" strokeWidth="1" opacity=".4"/>
        </g>
      </svg>
    );
  }
  if (brand === "nasir") {
    return (
      <svg viewBox="0 0 220 140" width="78%" style={{position:"relative",zIndex:1}}>
        <g fill="none" stroke="#fff" strokeOpacity=".85">
          <path d="M40 40 H180 V100 H40 Z" strokeWidth="1.4"/>
          <path d="M40 56 H180 M40 84 H180" strokeWidth=".6" strokeOpacity=".4"/>
          <circle cx="110" cy="70" r="14" strokeWidth="1.4"/>
          <path d="M110 56v28 M96 70h28" strokeWidth="1.4"/>
        </g>
        <text x="110" y="124" fontFamily="ui-monospace" fontSize="10" letterSpacing="4" textAnchor="middle" fill="#fff" opacity=".8">NASIR · SPARE PARTS</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 140" width="78%" style={{position:"relative",zIndex:1}}>
      <g fill="#fff">
        <path d="M110 36 L122 50 L122 62 L98 62 L98 50 Z" opacity=".9"/>
        <path d="M84 70 L136 70 L130 88 L90 88 Z" opacity=".95"/>
        <path d="M76 92 C92 100, 128 100, 144 92 L144 96 C128 104, 92 104, 76 96 Z" opacity=".75"/>
        <text x="110" y="124" fontFamily="ui-monospace" fontSize="10" letterSpacing="4" textAnchor="middle" opacity=".85">RUPALI · TRADERS</text>
      </g>
    </svg>
  );
}

window.Sectors = Sectors;
