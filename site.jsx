/* global React, I, useCounter */
const { useEffect: $fx, useState: $st, useRef: $rf } = React;

/* ================================================================
   DATA — kept compact, 3 languages
   ================================================================ */

const SITE = {
  en: {
    stats: {
      eye: "Numbers that matter",
      h: "Built on three decades of trust.",
      items: [
      { v: 35, suf: "+", k: "Years in business", x: "Continuously trading since 1991" },
      { v: 350, suf: "+", k: "Trusted partners", x: "Construction, industrial, retail" },
      { v: 15000, suf: "+", k: "Units delivered", x: "Across Bangladesh and beyond" },
      { v: 3, suf: "", k: "Companies, one promise", x: "Hardware · Imports · CNF" }]

    },
    services: {
      eye: "What we do",
      h: "Three companies. One promise.",
      lede: "Each arm of Nasir Enterprise is run by its own dedicated team — call about hardware, parts, or paperwork and you reach a specialist, not a switchboard.",
      quote: "Get a quote",
      cards: [
      { num: "01", kicker: "Hardware · Retail & Trade", name: "Samadhad Warehouse",
        desc: "Bangladesh's go-to source for reliable nuts, bolts, washers, and fasteners. Bulk stocked, always available.",
        bullets: ["1,000+ SKUs in stock", "Trade & retail pricing", "Same-day pickup in Dhaka"] },
      { num: "02", kicker: "Imports · Industrial Supply", name: "Nasir Spare Parts",
        desc: "From spare parts to heavy machinery — sourced directly from China and Hong Kong, delivered to your floor.",
        bullets: ["China · HK · Taiwan sourcing", "OEM & after-market parts", "Custom procurement on request"] },
      { num: "03", kicker: "Logistics · CNF Agency", name: "Rupali Traders",
        desc: "Clearing and forwarding services that keep your supply chain moving. Licensed, audited, on time.",
        bullets: ["C&F licence #CNF-1287", "Chattogram & Mongla ports", "End-to-end paperwork"] }]

    },
    process: {
      eye: "How we work",
      h: <>A <span style={{ color: "rgb(0, 80, 255)" }}>process</span> that gets out of your way.</>,
      lede: "Four steps. Clear handoffs. No drama.",
      steps: [
      { n: "01", t: "Quote", d: "Share what you need — or send a photo. Same-day pricing and lead time." },
      { n: "02", t: "Source", d: "Direct supplier relationships in China, Hong Kong, Taiwan. Spec-confirmed, no surprises." },
      { n: "03", t: "Ship", d: "Bonded freight handlers and our own CNF licence. Daily status updates, port to door." },
      { n: "04", t: "Deliver", d: "Inspect, sign off, settle. Same handshake at the end as at the start." }]

    },
    customers: {
      eye: "Customer voices",
      h: "Trusted across Bangladesh, China, and Hong Kong.",
      lede: "Three generations of customers — most found us by word of mouth and stayed.",
      items: [
      { q: "Three decades and not one delayed pickup. When my site needs 400 anchor bolts by lunch, Samadhad has them on the truck by 10.", n: "Md. Rafiqul Karim", r: "Owner · Karim Construction", tag: "Samadhad", since: "2008", orders: "320+", loc: "Dhaka, BD" },
      { q: "Our LC documentation was processed faster than our HK partners promised. Rupali's team in Chattogram is unusually competent.", n: "Chen Wei", r: "Sourcing Manager · Shenzhen", tag: "Rupali", since: "2017", orders: "86 LCs", loc: "Shenzhen, CN" },
      { q: "Heavy-machinery bearings, transparent pricing, and a real person who picks up the phone in Dhaka. Hard to find — we kept them.", n: "Farhana Akter", r: "Procurement · BSRM Steel", tag: "Nasir", since: "2014", orders: "140+", loc: "Chattogram, BD" },
      { q: "We sent a photo of a worn-out pump shaft at 9pm. By 7am next day, three matched quotes were in our inbox. That's the level of attention we get.", n: "Mizanur Rahman", r: "Plant Manager · Akij Group", tag: "Nasir", since: "2011", orders: "210+", loc: "Narayanganj, BD" },
      { q: "Twelve containers a year through Rupali, never a stuck bill of lading. They know which officer to call before we do.", n: "Anika Hossain", r: "Logistics Director · Pran-RFL", tag: "Rupali", since: "2019", orders: "54 vessels", loc: "Dhaka, BD" }]

    },
    contact: {
      eye: "Get in touch",
      h: "Tell us what you need.",
      lede: "Quote, order, or just a question. We reply within one business day.",
      callKey: "Phone · WhatsApp", mailKey: "Email", visitKey: "Office", hoursKey: "Hours",
      visit: "112 New Eskaton Road,\nRamna, Dhaka 1000, BD",
      hours: "Sat – Thu · 9:00 – 18:00\nFriday closed",
      phone: "+880 2 9332 198",
      phone2: "+880 1713 045 921 (WhatsApp)",
      email: "hello@nashir.com.bd",
      email2: "trade@nashir.com.bd",
      formH: "Send a request",
      name: "Your name", company: "Company", email_lbl: "Email", svc: "Service needed", msg: "Message",
      submit: "Send request", sent: "Got it — we'll be in touch shortly.",
      svcs: ["Hardware (Samadhad)", "Imports (Nasir)", "CNF services (Rupali)", "Not sure yet"]
    },
    footer: {
      tag: "Hardware, Imports & CNF · Since 1991",
      rights: "All rights reserved",
      cta: "Talk to us",
      cols: [
      { h: "Companies", items: [["Samadhad Warehouse", "#services"], ["Nasir Spare Parts", "#services"], ["Rupali Traders", "#services"]] },
      { h: "Site", items: [["Services", "#services"], ["How we work", "#process"], ["Customers", "#reviews"], ["Contact", "#contact"]] },
      { h: "Reach", items: [["+880 2 9332 198", "tel:+88029332198"], ["hello@nashir.com.bd", "mailto:hello@nashir.com.bd"]] },
      { h: "Where", items: [["Begumbazar, Old Dhaka", "#contact"], ["Chattogram Port", "#contact"]] }]

    }
  },
  zh: {
    stats: {
      eye: "数字背后", h: "三十年信赖筑就的基业。",
      items: [
      { v: 35, suf: "+", k: "经营年份", x: "自 1991 年起持续经营" },
      { v: 350, suf: "+", k: "信赖伙伴", x: "建筑、工业、零售" },
      { v: 15000, suf: "+", k: "已交付件数", x: "覆盖孟加拉及周边" },
      { v: 3, suf: "", k: "三家公司，一个承诺", x: "五金 · 进口 · 清关" }]

    },
    services: {
      eye: "业务范围", h: "三家公司。同一承诺。",
      lede: "每家子公司由专属团队运营——无论您咨询五金、配件还是清关，接听的都是行业专家。",
      quote: "获取报价",
      cards: [
      { num: "01", kicker: "五金 · 零售与贸易", name: "Samadhad 仓库",
        desc: "孟加拉最可靠的螺丝、螺母、垫圈与紧固件供应商，长期备货。",
        bullets: ["1,000+ 型号库存", "零售与批发价", "达卡当日提货"] },
      { num: "02", kicker: "进口 · 工业供应", name: "Nasir 配件",
        desc: "从配件到重型机械——直接采购自中国与香港，送至您的车间。",
        bullets: ["中港台采购", "原厂与副厂件", "按需定制采购"] },
      { num: "03", kicker: "物流 · 清关代理", name: "Rupali 贸易",
        desc: "清关与货代服务，保障您的供应链畅通。持牌、合规、准时。",
        bullets: ["C&F 牌照 #CNF-1287", "吉大港与蒙格拉港", "全套文件代办"] }]

    },
    process: {
      eye: "流程", h: <>省心的<span style={{ color: "rgb(0, 80, 255)" }}>服务</span>流程。</>, lede: "四步流程，清晰交接，无需操心。",
      steps: [
      { n: "01", t: "询价", d: "告诉我们需求——或发张照片即可。当日给出价格与交期。" },
      { n: "02", t: "采购", d: "中港台直供，规格确认后付款，无后顾之忧。" },
      { n: "03", t: "运输", d: "保税货运 + 自有清关牌照，每日跟进，门到门。" },
      { n: "04", t: "交付", d: "验收、签收、结算，全程同一支团队。" }]

    },
    customers: {
      eye: "客户之声", h: "孟加拉、中国与香港共同信赖。",
      lede: "三代客户。大多数是口碑相传而来，并一直合作至今。",
      items: [
      { q: "三十年合作，没有一次延误。中午前要 400 个螺栓？十点就在卡车上。", n: "卡里姆先生", r: "Karim Construction 老板", tag: "Samadhad", since: "2008", orders: "320+", loc: "达卡" },
      { q: "信用证文件比香港伙伴承诺得还快。Rupali 吉大港团队水平令人惊艳。", n: "陈伟", r: "深圳采购经理", tag: "Rupali", since: "2017", orders: "86 信用证", loc: "深圳" },
      { q: "重型机械轴承，价格透明，达卡有真人接电话——难得的伙伴，我们留了下来。", n: "Farhana Akter", r: "BSRM 钢铁采购主管", tag: "Nasir", since: "2014", orders: "140+", loc: "吉大港" },
      { q: "晚上 9 点发过去一张磨损泵轴的照片，第二天早上 7 点三份匹配报价已在邮箱。", n: "Mizanur Rahman", r: "Akij 集团 · 厂长", tag: "Nasir", since: "2011", orders: "210+", loc: "纳拉杨加吉" },
      { q: "每年 12 个集装箱经 Rupali 报关，没有一次提单被压。他们比我们还了解该找哪位官员。", n: "Anika Hossain", r: "Pran-RFL · 物流总监", tag: "Rupali", since: "2019", orders: "54 航次", loc: "达卡" }]

    },
    contact: {
      eye: "联系我们", h: "告诉我们您的需求。",
      lede: "询价、下单或只是咨询，我们一个工作日内回复。",
      callKey: "电话 · WhatsApp", mailKey: "邮箱", visitKey: "地址", hoursKey: "营业时间",
      visit: "112 New Eskaton Road,\nRamna, Dhaka 1000",
      hours: "周六 – 周四 · 9:00 – 18:00\n周五休息",
      phone: "+880 2 9332 198",
      phone2: "+880 1713 045 921 (WhatsApp)",
      email: "hello@nashir.com.bd",
      email2: "trade@nashir.com.bd",
      formH: "发送询盘",
      name: "姓名", company: "公司", email_lbl: "邮箱", svc: "业务类型", msg: "留言",
      submit: "发送", sent: "已收到——我们会尽快回复。",
      svcs: ["五金 (Samadhad)", "进口 (Nasir)", "清关 (Rupali)", "暂未确定"]
    },
    footer: {
      tag: "五金、进口与清关代理 · 始于 1991", rights: "保留所有权利", cta: "联系我们",
      cols: [
      { h: "子公司", items: [["Samadhad 仓库", "#services"], ["Nasir 配件", "#services"], ["Rupali 贸易", "#services"]] },
      { h: "导航", items: [["业务", "#services"], ["流程", "#process"], ["客户", "#reviews"], ["联系", "#contact"]] },
      { h: "联系", items: [["+880 2 9332 198", "tel:+88029332198"], ["hello@nashir.com.bd", "mailto:hello@nashir.com.bd"]] },
      { h: "地点", items: [["Begumbazar, 老达卡", "#contact"], ["吉大港", "#contact"]] }]

    }
  },
  bn: {
    stats: {
      eye: "যে সংখ্যাগুলো গুরুত্বপূর্ণ", h: "তিন দশকের বিশ্বাসের ভিত্তি।",
      items: [
      { v: 35, suf: "+", k: "বছরের ব্যবসা", x: "১৯৯১ থেকে অবিচ্ছিন্ন" },
      { v: 350, suf: "+", k: "বিশ্বস্ত অংশীদার", x: "নির্মাণ, শিল্প, খুচরা" },
      { v: 15000, suf: "+", k: "ইউনিট সরবরাহ", x: "বাংলাদেশ ও এর বাইরে" },
      { v: 3, suf: "", k: "তিন কোম্পানি, এক প্রতিশ্রুতি", x: "হার্ডওয়্যার · আমদানি · সিএনএফ" }]

    },
    services: {
      eye: "আমাদের সেবা", h: "তিনটি প্রতিষ্ঠান। একটিই প্রতিশ্রুতি।",
      lede: "প্রতিটি শাখার নিজস্ব দল রয়েছে — সরাসরি বিশেষজ্ঞের সঙ্গে কথা বলুন।",
      quote: "কোটেশন নিন",
      cards: [
      { num: "০১", kicker: "হার্ডওয়্যার · খুচরা ও পাইকারি", name: "সামাধাদ ওয়্যারহাউস",
        desc: "নির্ভরযোগ্য নাট, বল্ট, ওয়াশার ও স্ক্রু — সবসময় মজুদ।",
        bullets: ["১,০০০+ এসকেইউ মজুদ", "পাইকারি ও খুচরা দাম", "ঢাকায় একই দিনে পিকআপ"] },
      { num: "০২", kicker: "আমদানি · শিল্প সরবরাহ", name: "নাশির স্পেয়ার পার্টস",
        desc: "স্পেয়ার পার্টস থেকে ভারী যন্ত্রপাতি — চীন ও হংকং থেকে সরাসরি।",
        bullets: ["চীন · হংকং · তাইওয়ান সোর্সিং", "ওইএম ও আফটারমার্কেট", "কাস্টম প্রকিউরমেন্ট"] },
      { num: "০৩", kicker: "লজিস্টিকস · সি-অ্যান্ড-এফ", name: "রূপালী ট্রেডার্স",
        desc: "ক্লিয়ারিং ও ফরওয়ার্ডিং — সাপ্লাই চেইন সচল রাখি।",
        bullets: ["সি-অ্যান্ড-এফ লাইসেন্স #CNF-1287", "চট্টগ্রাম ও মংলা পোর্ট", "সম্পূর্ণ কাগজপত্র"] }]

    },
    process: {
      eye: "আমরা কীভাবে কাজ করি", h: <>একটি <span style={{ color: "rgb(0, 80, 255)" }}>প্রক্রিয়া</span> যা আপনাকে স্বস্তি দেয়।</>, lede: "চারটি ধাপ। পরিষ্কার হস্তান্তর। কোনও ঝামেলা নেই।",
      steps: [
      { n: "০১", t: "কোটেশন", d: "কী দরকার বলুন — বা একটি ছবি পাঠান। সেই দিনই দাম ও সময় দিই।" },
      { n: "০২", t: "সোর্সিং", d: "চীন, হংকং, তাইওয়ানে সরাসরি সরবরাহকারী। স্পেক নিশ্চিত, কোনও চমক নেই।" },
      { n: "০৩", t: "শিপিং", d: "বন্ডেড পরিবহন ও নিজস্ব সিএনএফ লাইসেন্স। প্রতিদিন আপডেট।" },
      { n: "০৪", t: "ডেলিভারি", d: "পরিদর্শন, স্বাক্ষর, পরিশোধ। শুরু-শেষ একই হ্যান্ডশেক।" }]

    },
    customers: {
      eye: "গ্রাহকদের কথা", h: "বাংলাদেশ, চীন ও হংকং জুড়ে বিশ্বস্ত।",
      lede: "তিন প্রজন্মের গ্রাহক। বেশিরভাগই মুখে মুখে শুনে এসেছেন — এবং থেকে গেছেন।",
      items: [
      { q: "তিন দশকে একবারও পিকআপ দেরিতে হয়নি। সাইটে দুপুর আগে ৪০০ অ্যাঙ্কর বোল্ট দরকার? সকাল ১০টায় ট্রাকে।", n: "মো. রফিকুল করিম", r: "মালিক · করিম কন্সট্রাকশন", tag: "সামাধাদ", since: "২০০৮", orders: "৩২০+", loc: "ঢাকা" },
      { q: "আমাদের LC ডকুমেন্ট হংকং পার্টনারদের প্রতিশ্রুতির চেয়েও দ্রুত। চট্টগ্রামে রূপালীর টিম অসাধারণ।", n: "চেন ওয়েই", r: "সোর্সিং ম্যানেজার · শেনঝেন", tag: "রূপালী", since: "২০১৭", orders: "৮৬ LC", loc: "শেনঝেন" },
      { q: "ভারী যন্ত্রপাতির বিয়ারিং, স্বচ্ছ দাম, ঢাকায় আসল মানুষ ফোন ধরে — এমন পার্টনার সহজে মেলে না।", n: "ফারহানা আক্তার", r: "BSRM স্টিল · প্রকিউরমেন্ট", tag: "নাশির", since: "২০১৪", orders: "১৪০+", loc: "চট্টগ্রাম" },
      { q: "রাত ৯টায় একটি চাকার ছবি পাঠালে — পরদিন সকাল ৭টায় তিনটি মিলরূপ কোটেশন ইনবক্সে। এই সেবাই তাদের পরিচয়।", n: "মিজানুর রহমান", r: "আকিজ গ্রুপ · প্ল্যান্ট ম্যানেজার", tag: "নাশির", since: "২০১১", orders: "২১০+", loc: "নারায়ণগঞ্জ" },
      { q: "বছরে ১২টি কন্টেইনার রূপালীর মাধ্যমে — একবারও বিল অফ লেডিং আটকায়নি। কখন কাকে ফোন করতে হবে — জানে আগেই।", n: "অনিকা হোসেন", r: "প্রাণ-RFL · লজিস্টিকস ডিরেক্টর", tag: "রূপালী", since: "২০১৯", orders: "৫৪ জাহাজ", loc: "ঢাকা" }]

    },
    contact: {
      eye: "যোগাযোগ", h: "আপনার প্রয়োজনের কথা বলুন।",
      lede: "কোটেশন, অর্ডার, বা প্রশ্ন — এক কর্মদিবসের মধ্যে উত্তর পাবেন।",
      callKey: "কল · WhatsApp", mailKey: "ইমেল", visitKey: "অফিস", hoursKey: "সময়",
      visit: "১১২ নিউ এস্কাটন রোড,\nরমনা, ঢাকা ১০০০",
      hours: "শনি – বৃহঃ · ৯:০০ – ১৮:০০\nশুক্রবার বন্ধ",
      phone: "+৮৮০ ২ ৯৩৩২ ১৯৮",
      phone2: "+৮৮০ ১৭১৩ ০৪৫ ৯২১ (WhatsApp)",
      email: "hello@nashir.com.bd",
      email2: "trade@nashir.com.bd",
      formH: "অনুরোধ পাঠান",
      name: "নাম", company: "প্রতিষ্ঠান", email_lbl: "ইমেল", svc: "কোন সেবা", msg: "বার্তা",
      submit: "পাঠান", sent: "পেয়েছি — শীঘ্রই যোগাযোগ করব।",
      svcs: ["হার্ডওয়্যার (সামাধাদ)", "আমদানি (নাশির)", "সিএনএফ (রূপালী)", "এখনও নিশ্চিত নই"]
    },
    footer: {
      tag: "হার্ডওয়্যার, আমদানি ও সিএনএফ · ১৯৯১ থেকে", rights: "সর্বস্বত্ব সংরক্ষিত", cta: "কথা বলুন",
      cols: [
      { h: "প্রতিষ্ঠানসমূহ", items: [["সামাধাদ ওয়্যারহাউস", "#services"], ["নাশির স্পেয়ার পার্টস", "#services"], ["রূপালী ট্রেডার্স", "#services"]] },
      { h: "সাইট", items: [["সেবা", "#services"], ["প্রক্রিয়া", "#process"], ["গ্রাহক", "#reviews"], ["যোগাযোগ", "#contact"]] },
      { h: "যোগাযোগ", items: [["+৮৮০ ২ ৯৩৩২ ১৯৮", "tel:+88029332198"], ["hello@nashir.com.bd", "mailto:hello@nashir.com.bd"]] },
      { h: "অবস্থান", items: [["বেগমবাজার, পুরান ঢাকা", "#contact"], ["চট্টগ্রাম পোর্ট", "#contact"]] }]

    }
  }
};

/* ================================================================
   Mini Reel — vertical slot-machine digits (reuses CSS from hero)
   ================================================================ */
function ReelMini({ digit, delay = 0 }) {
  const [show, setShow] = $st(false);
  const ref = $rf(null);
  $fx(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {setShow(true);io.disconnect();}
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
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
function StatReelMini({ value, suffix = "" }) {
  const str = value.toLocaleString();
  let i = 0;
  return (
    <span className="stat-reel">
      {str.split("").map((c, k) => {
        if (/[0-9]/.test(c)) {
          const d = parseInt(c, 10);
          const delay = i * 0.09;i++;
          return <ReelMini key={k} digit={d} delay={delay} />;
        }
        return <span key={k} className="stat-reel__sep">{c}</span>;
      })}
      {suffix && <span className="stat-reel__suffix">{suffix}</span>}
    </span>);

}

/* ================================================================
   SECTION HEADER — eyebrow + h2 + (lede + CTA on the right, aligned
   with the heading row so the lede/CTA visually sit beside the H2).
   ================================================================ */
function SectionHead({ eye, h, lede, cta, align = "split" }) {
  return (
    <div className={"sec-head sec-head--" + align + " reveal"}>
      <span className="sec-eye">{eye}</span>
      <h2 className="sec-h">{h}</h2>
      {(lede || cta) && (
        <div className="sec-head__side">
          {lede && <p className="sec-lede">{lede}</p>}
          {cta && <div className="sec-head__cta">{cta}</div>}
        </div>
      )}
    </div>);

}

/* ================================================================
   1. STATS BAND
   ================================================================ */
function StatsBand({ lang }) {
  const T = SITE[lang].stats;
  return (
    <section className="section-min stats-band">
      <div className="wrap">
        <SectionHead eye={T.eye} h={T.h} />
        <div className="stats-grid">
          {T.items.map((s, i) =>
          <div key={i} className={"stat-cell reveal reveal--d" + (i + 1)}>
              <div className="stat-cell__num">
                <StatReelMini value={s.v} suffix={s.suf} />
              </div>
              <div className="stat-cell__k">{s.k}</div>
              <div className="stat-cell__x">{s.x}</div>
            </div>
          )}
        </div>
      </div>
    </section>);

}

/* ================================================================
   2. SERVICES — split-pane "feature directory". Left = compact nav,
   right = a dark editorial detail panel that crossfades on selection.
   Watermark numeral, live metric card, animated bullet grid.
   ================================================================ */
const SVC_META = {
  en: [
    { stat: { k: "In stock", v: "1,000+ SKUs", s: "Always available" },
      kickerShort: "Hardware", tags: ["Same-day", "Trade & retail", "1991→"] },
    { stat: { k: "Sourcing", v: "CN · HK · TW", s: "Direct supplier network" },
      kickerShort: "Imports", tags: ["OEM + aftermarket", "Custom orders", "Bulk"] },
    { stat: { k: "C&F licence", v: "#CNF-1287", s: "Bonded · Audited" },
      kickerShort: "Logistics", tags: ["Chattogram", "Mongla", "End-to-end docs"] },
  ],
  zh: [
    { stat: { k: "库存", v: "1,000+ 型号", s: "长期备货" },
      kickerShort: "五金", tags: ["当日发货", "零售/批发", "1991→"] },
    { stat: { k: "采购", v: "中港台", s: "直供网络" },
      kickerShort: "进口", tags: ["原厂/副厂", "定制采购", "大宗"] },
    { stat: { k: "清关牌照", v: "#CNF-1287", s: "保税 · 年度审计" },
      kickerShort: "物流", tags: ["吉大港", "蒙格拉港", "全套代办"] },
  ],
  bn: [
    { stat: { k: "মজুদ", v: "১,০০০+ SKU", s: "সবসময় উপলব্ধ" },
      kickerShort: "হার্ডওয়্যার", tags: ["একই দিনে", "পাইকারি/খুচরা", "১৯৯১→"] },
    { stat: { k: "সোর্সিং", v: "CN · HK · TW", s: "সরাসরি সরবরাহকারী" },
      kickerShort: "আমদানি", tags: ["OEM + আফটারমার্কেট", "কাস্টম অর্ডার", "বাল্ক"] },
    { stat: { k: "সিএনএফ লাইসেন্স", v: "#CNF-1287", s: "বন্ডেড · অডিটেড" },
      kickerShort: "লজিস্টিকস", tags: ["চট্টগ্রাম", "মংলা", "সম্পূর্ণ কাগজপত্র"] },
  ],
};

function Services({ lang }) {
  const T = SITE[lang].services;
  const meta = SVC_META[lang];
  const [active, setActive] = $st(0);
  const companiesT = { en: "Our companies", zh: "我们的公司", bn: "আমাদের প্রতিষ্ঠান" }[lang];
  const subsidiaryT = { en: "Subsidiary", zh: "子公司", bn: "প্রতিষ্ঠান" }[lang];

  return (
    <section id="services" className="section-min svc3">
      <div className="wrap">
        <SectionHead eye={T.eye} h={T.h} lede={T.lede}
          cta={
            <a href="#contact" className="sec-cta"
              onClick={(e) => { e.preventDefault(); document.getElementById("contact").scrollIntoView({ behavior: "smooth" }); }}>
              <span>{T.quote}</span>
              <I.Arrow />
            </a>
          } />

        <div className="svc3__shell reveal">
          {/* LEFT — compact nav */}
          <nav className="svc3__nav" role="tablist" aria-label="Service categories">
            <div className="svc3__nav-eye">
              <span className="svc3__nav-dot" aria-hidden="true" />
              <span>{companiesT}</span>
              <span className="svc3__nav-count">0{T.cards.length}</span>
            </div>
            {T.cards.map((c, i) => {
              const isActive = i === active;
              const m = meta[i];
              return (
                <button key={i}
                  className={"svc3__navitem " + (isActive ? "is-active" : "")}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  role="tab"
                  aria-selected={isActive}>
                  <span className="svc3__navnum">{c.num}</span>
                  <span className="svc3__navtxt">
                    <span className="svc3__navkicker">{m?.kickerShort || c.kicker}</span>
                    <span className="svc3__navname">{c.name}</span>
                  </span>
                  <span className="svc3__navchev" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
              );
            })}
          </nav>

          {/* RIGHT — premium detail stage */}
          <div className="svc3__stage">
            {T.cards.map((c, i) => {
              const isActive = i === active;
              const m = meta[i];
              return (
                <article key={i}
                  className={"svc3__panel " + (isActive ? "is-on" : "is-off")}
                  aria-hidden={!isActive}>
                  {/* Background watermark numeral */}
                  <div className="svc3__watermark" aria-hidden="true">{c.num}</div>

                  <header className="svc3__phd">
                    <span className="svc3__ptag">
                      <span className="svc3__ptag-dot" />
                      {subsidiaryT} · {c.num} / 03
                    </span>
                    <span className="svc3__pkicker">{c.kicker}</span>
                  </header>

                  <h3 className="svc3__pname">{c.name}</h3>
                  <p className="svc3__pdesc">{c.desc}</p>

                  <div className="svc3__pmid">
                    {/* Featured metric */}
                    {m && (
                      <div className="svc3__metric">
                        <span className="svc3__metric-k">{m.stat.k}</span>
                        <span className="svc3__metric-v">{m.stat.v}</span>
                        <span className="svc3__metric-s">{m.stat.s}</span>
                      </div>
                    )}
                    {/* Tag chips */}
                    {m && (
                      <div className="svc3__chips">
                        {m.tags.map((t, j) => (
                          <span key={j} className="svc3__chip" style={{ transitionDelay: (0.2 + j * 0.07) + 's' }}>
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <ul className="svc3__plist">
                    {c.bullets.map((b, j) => (
                      <li key={j} style={{ transitionDelay: (0.25 + j * 0.08) + 's' }}>
                        <span className="svc3__plist-ico" aria-hidden="true">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                            <path d="M5 12l4 4L19 7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <footer className="svc3__pft">
                    <div className="svc3__pft-info">
                      <span className="svc3__pft-k">{lang === "en" ? "Speak to a specialist" : lang === "zh" ? "联系专员" : "বিশেষজ্ঞের সাথে"}</span>
                      <span className="svc3__pft-v">+880 2 9332 198</span>
                    </div>
                    <a href="#contact" className="svc3__cta"
                      onClick={(e) => { e.preventDefault(); document.getElementById("contact").scrollIntoView({ behavior: "smooth" }); }}>
                      <span>{T.quote}</span>
                      <I.Arrow />
                    </a>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>);

}

/* ================================================================
   3. PROCESS — 4 horizontal steps
   ================================================================ */
function Process({ lang }) {
  const T = SITE[lang].process;
  const startProjectT = { en: "Start a project", zh: "开始合作", bn: "প্রজেক্ট শুরু করুন" }[lang];
  const sectionRef = $rf(null);
  const targetRef = $rf(0);
  const [pSmooth, setPSmooth] = $st(0);

  // Scroll-driven, continuous, lerp-smoothed progress. Reads as one fluid
  // line being drawn from step 01 → 02 → 03 → 04, instead of discrete pops.
  $fx(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      if (!sectionRef.current) return;
      const r = sectionRef.current.getBoundingClientRect();
      const ih = window.innerHeight;
      const start = ih * 0.50;     // animation holds at 0 until section is well into view
      const end = ih * -0.10;      // completes after section is mostly pinned
      const t = (start - r.top) / (start - end);
      targetRef.current = Math.max(0, Math.min(1, t));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  $fx(() => {
    let raf;
    const loop = () => {
      setPSmooth((prev) => {
        const tgt = targetRef.current;
        const next = prev + (tgt - prev) * 0.14;
        return Math.abs(tgt - next) < 0.001 ? tgt : next;
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const numSteps = T.steps.length;

  return (
    <section ref={sectionRef} id="process" className="section-min process-min">
      <div className="wrap">
        <SectionHead eye={T.eye} h={T.h}
          cta={
            <a href="#contact" className="sec-cta"
              onClick={(e) => { e.preventDefault(); document.getElementById("contact").scrollIntoView({ behavior: "smooth" }); }}>
              <span>{startProjectT}</span>
              <I.Arrow />
            </a>
          } />
        <div className="proc-grid">
          {T.steps.map((s, i) => {
            const stepPos = i / (numSteps - 1);
            const isOn = pSmooth >= stepPos - 0.02;
            let segFill = 0;
            if (i < numSteps - 1) {
              const sStart = i / (numSteps - 1);
              const sEnd = (i + 1) / (numSteps - 1);
              segFill = Math.max(0, Math.min(1, (pSmooth - sStart) / (sEnd - sStart)));
            }
            return (
              <div key={i} className={"proc-step" + (isOn ? " is-on" : "")}>
                <div className="proc-step__hd">
                  <span className="proc-step__n">{s.n}</span>
                  {i < numSteps - 1 &&
                    <span className="proc-step__line" aria-hidden="true">
                      <span className="proc-step__line-fill" style={{ transform: `scaleX(${segFill})` }} />
                      {segFill > 0.02 && segFill < 0.99 &&
                        <span className="proc-step__line-head" style={{ left: `${segFill * 100}%` }} />
                      }
                    </span>
                  }
                </div>
                <h4 className="proc-step__t">{s.t}</h4>
                <p className="proc-step__d">{s.d}</p>
              </div>);
          })}
        </div>
      </div>
    </section>);

}

/* ================================================================
   4. CUSTOMERS — featured quote carousel with stacked cards
   ================================================================ */
function Customers({ lang }) {
  const T = SITE[lang].customers;
  const items = T.items;
  const [idx, setIdx] = $st(0);
  const [paused, setPaused] = $st(false);
  const [progress, setProgress] = $st(0);
  const AUTO_MS = 7000;

  // Auto-advance with progress bar
  $fx(() => {
    if (paused) return;
    const start = Date.now();
    const tick = setInterval(() => {
      const elapsed = Date.now() - start;
      const p = Math.min(1, elapsed / AUTO_MS);
      setProgress(p);
      if (p >= 1) {
        setIdx((i) => (i + 1) % items.length);
        setProgress(0);
      }
    }, 60);
    return () => clearInterval(tick);
  }, [idx, paused, items.length]);

  const goto = (i) => { setProgress(0); setIdx(((i % items.length) + items.length) % items.length); };
  const next = () => goto(idx + 1);
  const prev = () => goto(idx - 1);

  const initials = (name) => name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const themes = ["ink", "paper", "sky", "ink", "paper"];

  return (
    <section id="reviews" className="section-min crv"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}>
      <div className="wrap">
        <SectionHead eye={T.eye} h={T.h} lede={T.lede} />

        <div className="crv__stage">
          {/* Left: huge editorial quote */}
          <div className="crv__quote">
            <svg className="crv__qmark" viewBox="0 0 64 64" aria-hidden="true">
              <path d="M14 42c0-10 6-18 16-22l3 6c-7 3-10 8-10 14h7v14H14V42zm26 0c0-10 6-18 16-22l3 6c-7 3-10 8-10 14h7v14H40V42z"
                fill="currentColor" opacity=".12"/>
            </svg>
            {items.map((r, i) =>
            <blockquote key={i} className={"crv__q " + (i === idx ? "is-active" : i === (idx - 1 + items.length) % items.length ? "is-prev" : "is-next")}>
              <p>{r.q}</p>
              <footer className="crv__meta">
                <span className="crv__stars" aria-hidden="true">
                  {[0,1,2,3,4].map((s) => <span key={s} className="crv__star"/>)}
                </span>
                <span className="crv__meta-sep">·</span>
                <span className="crv__tag-inline">{r.tag}</span>
              </footer>
            </blockquote>
            )}
          </div>

          {/* Right: stacked profile cards — only front/mid/back visible */}
          <div className="crv__deck" aria-hidden="false">
            {items.map((r, i) => {
              const rel = ((i - idx) % items.length + items.length) % items.length;
              const pos = rel === 0 ? "front" : rel === 1 ? "mid" : rel === 2 ? "back" : "hidden";
              const themeIdx = i % themes.length;
              const since = { en: "Customer since", zh: "合作起始", bn: "গ্রাহক হয়েছেন" }[lang];
              const ordersK = { en: "On record", zh: "记录在案", bn: "রেকর্ডে" }[lang];
              const locK = { en: "Based in", zh: "所在地", bn: "অবস্থান" }[lang];
              return (
                <article key={i} className={"crv__card crv__card--" + pos + " crv__card--" + themes[themeIdx]}>
                  <header className="crv__card-hd">
                    <span className="crv__num">{String(i+1).padStart(2,"0")} — {String(items.length).padStart(2,"0")}</span>
                    <span className="crv__verify" aria-label="Verified">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      <span>Verified</span>
                    </span>
                  </header>

                  <div className="crv__ident">
                    <div className="crv__avatar"><span>{initials(r.n)}</span></div>
                    <div className="crv__who">
                      <div className="crv__n">{r.n}</div>
                      <div className="crv__r">{r.r}</div>
                    </div>
                  </div>

                  <dl className="crv__stats">
                    <div>
                      <dt>{since}</dt>
                      <dd>{r.since || "—"}</dd>
                    </div>
                    <div>
                      <dt>{ordersK}</dt>
                      <dd>{r.orders || "—"}</dd>
                    </div>
                    <div>
                      <dt>{locK}</dt>
                      <dd>{r.loc || "—"}</dd>
                    </div>
                  </dl>

                  <footer className="crv__card-ft">
                    <span className="crv__tag-pill">{r.tag}</span>
                    <span className="crv__stars-mini" aria-hidden="true">
                      {[0,1,2,3,4].map((s) => <span key={s} className="crv__star-mini"/>)}
                    </span>
                  </footer>
                </article>);
            })}
          </div>
        </div>

        {/* Controls + progress */}
        <div className="crv__controls">
          <div className="crv__counter">
            <span className="crv__counter-cur">{String(idx+1).padStart(2,"0")}</span>
            <span className="crv__counter-sep">/</span>
            <span className="crv__counter-tot">{String(items.length).padStart(2,"0")}</span>
          </div>
          <div className="crv__progress" role="progressbar">
            <span className="crv__progress-fill" style={{ transform: `scaleX(${progress})`, transition: progress === 0 ? "none" : "transform 60ms linear" }}/>
            {items.map((_, i) =>
              <button key={i}
                className={"crv__dot " + (i === idx ? "is-on" : "")}
                style={{ left: `${(i / (items.length - 1)) * 100}%` }}
                onClick={() => goto(i)}
                aria-label={"Go to review " + (i+1)}/>
            )}
          </div>
          <div className="crv__nav">
            <button className="crv__arr" onClick={prev} aria-label="Previous">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <button className="crv__arr crv__arr--next" onClick={next} aria-label="Next">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>
        </div>
      </div>
    </section>);

}

/* ================================================================
   5. CONTACT — dark editorial, matches design reference
   ================================================================ */
function Contact({ lang }) {
  const T = SITE[lang].contact;
  const [sent, setSent] = $st(false);
  const submit = (e) => {e.preventDefault();setSent(true);setTimeout(() => setSent(false), 4000);};

  const heading = {
    en: { l1: "Do you have a question, a quote,", l2: "or a shipment you need help with?", accent: "Contact us!" },
    zh: { l1: "想咨询、报价，", l2: "或有需要清关的货物？", accent: "联系我们！" },
    bn: { l1: "প্রশ্ন আছে, কোটেশন চান,", l2: "বা শিপমেন্ট ক্লিয়ার করতে চান?", accent: "যোগাযোগ করুন!" }
  }[lang];

  const formL = {
    en: { name: "Name", email: "E-mail", subject: "Subject", msg: "Message", send: "Send", sent: "Sent!" },
    zh: { name: "姓名", email: "邮箱", subject: "主题", msg: "留言", send: "发送", sent: "已发送！" },
    bn: { name: "নাম", email: "ইমেল", subject: "বিষয়", msg: "বার্তা", send: "পাঠান", sent: "পাঠানো হয়েছে!" }
  }[lang];

  const cleanPhone = (T.phone || "").replace(/[^\d+]/g, "");

  return (
    <section id="contact" className="cv2" style={{ fontFamily: "ui-sans-serif" }}>
      <div className="wrap">
        {/* === TOP HERO CARD === */}
        <div className="cv2-top reveal">
          <div className="cv2-top__main">
            <span className="cv2-eye">
              <span className="cv2-eye-dot" aria-hidden="true" />
              <span className="cv2-eye-text">{T.eye.toUpperCase()}</span>
              <svg className="cv2-eye-arr" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <h2 className="cv2-h" style={{ fontFamily: "\"DM Sans\"" }}>
              {heading.l1}<br />
              {heading.l2}<br />
              <span className="cv2-accent">{heading.accent}</span>
            </h2>
            <div className="cv2-pills">
              <a href={"mailto:" + T.email} className="cv2-pill">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
                <span>{T.email}</span>
              </a>
              <a href={"tel:" + cleanPhone} className="cv2-pill">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M22 16.92V20a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3.08a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.92Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
                <span>{T.phone}</span>
              </a>
            </div>
            <div className="cv2-socials">
              <a href="#" aria-label="WhatsApp" className="cv2-social" onClick={(e) => e.preventDefault()}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.5 14.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2s-.8 1-.9 1.2c-.2.2-.3.2-.6.1-1.6-.8-2.7-1.5-3.8-3.4-.3-.5.3-.5.8-1.5.1-.2 0-.3 0-.5s-.7-1.7-1-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1.1 2.8 1.2 3c.2.2 2.2 3.3 5.2 4.6 1.9.8 2.7.9 3.6.8.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.9.5 3.7 1.5 5.3L2 22l4.8-1.5c1.5.9 3.3 1.5 5.2 1.5 5.5 0 10-4.5 10-10S17.5 2 12 2z" />
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="cv2-social" onClick={(e) => e.preventDefault()}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM8.3 18.3H5.7v-7.6h2.6v7.6zM7 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm11.3 8.8h-2.6v-3.7c0-.9 0-2-1.2-2s-1.4 1-1.4 2v3.7h-2.6v-7.6h2.5v1c.4-.7 1.2-1.2 2.4-1.2 2.6 0 3 1.7 3 3.9v3.9z" />
                </svg>
              </a>
              <a href="#" aria-label="Facebook" className="cv2-social" onClick={(e) => e.preventDefault()}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12c0-5.5-4.5-10-10-10S2 6.5 2 12c0 5 3.7 9.1 8.4 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7c4.7-.8 8.4-4.9 8.4-9.9z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Rotating "Contact Form" circle */}
          <div className="cv2-circle" aria-hidden="true">
            <svg className="cv2-circle__rotor" viewBox="0 0 140 140">
              <defs>
                <path id="cv2-circle-path" d="M 70,70 m -52,0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0" fill="none" />
              </defs>
              <text fontFamily="ui-monospace,monospace" fontSize="9" fill="#7CC5EE" letterSpacing="3">
                <textPath href="#cv2-circle-path">CONTACT FORM · CONTACT FORM · CONTACT FORM · </textPath>
              </text>
            </svg>
            <svg className="cv2-circle__arrow" width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 4V20M12 20L18 14M12 20L6 14" stroke="#7CC5EE" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* === FORM ROW === */}
        <form className="cv2-form reveal reveal--d1" onSubmit={submit}>
          <div className="cv2-form__fields">
            <div className="cv2-form__row">
              <label className="cv2-f">
                <span className="cv2-f__l" style={{ fontFamily: "\"DM Sans\"" }}>{formL.name}</span>
                <input className="cv2-f__i" type="text" required />
              </label>
              <label className="cv2-f">
                <span className="cv2-f__l">{formL.email}</span>
                <input className="cv2-f__i" type="email" required />
              </label>
              <label className="cv2-f">
                <span className="cv2-f__l" style={{ fontFamily: "\"DM Sans\"" }}>{formL.subject}</span>
                <input className="cv2-f__i" type="text" />
              </label>
            </div>
            <label className="cv2-f cv2-f--ta">
              <span className="cv2-f__l" style={{ fontFamily: "\"DM Sans\"" }}>{formL.msg}</span>
              <textarea className="cv2-f__i" rows={5} />
            </label>
          </div>
          <button type="submit" className="cv2-send" aria-label={formL.send}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
              <path d="M5 19L19 5M19 5H8M19 5V16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{sent ? formL.sent : formL.send}</span>
          </button>
        </form>
      </div>
    </section>);

}

/* ================================================================
   6. FOOTER — very short: brand + 4 essentials + credit
   ================================================================ */
function FooterMin({ lang }) {
  const T = SITE[lang].footer;
  const items = [
  { k: lang === "en" ? "Address" : lang === "zh" ? "地址" : "ঠিকানা", v: lang === "en" ? "Begumbazar, Old Dhaka" : lang === "zh" ? "老达卡 Begumbazar" : "বেগমবাজার, পুরান ঢাকা" },
  { k: lang === "en" ? "Phone" : lang === "zh" ? "电话" : "ফোন", v: "+880 2 9332 198" },
  { k: lang === "en" ? "Email" : lang === "zh" ? "邮箱" : "ইমেল", v: "hello@nashir.com.bd" },
  { k: lang === "en" ? "C&F licence" : lang === "zh" ? "清关牌照" : "সিএনএফ লাইসেন্স", v: "CNF-1287" }];

  return (
    <footer className="footer-min">
      <div className="wrap">
        <div className="footer-min__row">
          <a href="#home" className="footer-min__brand" onClick={(e) => {e.preventDefault();document.getElementById("home").scrollIntoView({ behavior: "smooth" });}}>
            <div className="brand__mark"><span>N</span></div>
            <div className="brand__name">Nashir Enterprise</div>
          </a>
          <div className="footer-min__items">
            {items.map((it, i) =>
            <div key={i} className="footer-min__item">
                <div className="footer-min__k">{it.k}</div>
                <div className="footer-min__v">{it.v}</div>
              </div>
            )}
          </div>
        </div>
        <div className="footer-min__credit">
          <div>© {new Date().getFullYear()} Nashir Enterprise · {T.rights}.</div>
          <div>{T.tag}</div>
        </div>
      </div>
    </footer>);

}

Object.assign(window, { StatsBand, Services, Process, Customers, Contact, FooterMin });