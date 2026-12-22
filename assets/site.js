// ===================== EDIT THESE TO CUSTOMISE THE SITE =====================
var CONFIG = {
  brand: "Astrelo",
  founder: "Stepan Pushkin",
  founderPhoto: "",                     // file in /assets, shown only in the booking sections; "" shows no photo
  email: "hello@astrelo.co.uk",
  phone: "",                             // add a business number when you have one; "" hides it
  company: "Stepan Pushkin trading as Astrelo",
  area: "London and Surrey",             // where clients are, not where Astrelo is based
  privacyUrl: "/privacy.html",
  bookingUrl: "https://cal.com/astrelo/consultation",                        // your Cal.com link; "" hides the button
  checks: { prompts: 10, threshold: 6 },
  sizes: [
    { name: "Solo",   desc: "One person doing the work" },
    { name: "Studio", desc: "A team at one location" },
    { name: "Group",  desc: "Two or more locations" }
  ],
  // Business types for the strip under the hero. Later: replace with real clients once they agree to be named.
  sectors: ["Premium restaurants", "Private clinics", "Pilates and boutique fitness", "Dog groomers", "Interior designers", "Estate and lettings agents", "Barbers and salons", "Aesthetics clinics", "Dental practices", "Luxury retail", "Wedding venues", "Personal trainers", "Cafés and bakeries", "Boutique hotels", "Architects", "Garden designers", "Florists", "Physiotherapists", "Tutors and music schools", "New openings"],
  pricingNote: "For Solo businesses, the chat assistant and phone agent are offered together or alongside another service. Prices exclude VAT. Monthly services have a 3-month minimum term, then continue month to month. The price in your written proposal is fixed for the scope it describes.",
  // Research figures on the home page. Only figures with a named source and date; never Astrelo results.
  stats: [
    { pct: 51, service: "visibility", text: "of UK adults use AI search tools to look for products, services and advice.", source: "Which?, September 2025, UK adults", url: "https://www.which.co.uk/policy-and-insight/article/consumer-use-and-attitudes-towards-ai-search-tools-aTnr81n3FOQl" },
    { pct: 45, service: "visibility", text: "of consumers now use AI tools for local business recommendations, up from 6% a year earlier.", source: "BrightLocal, 2026, mainly US consumers", url: "https://www.brightlocal.com/?p=132601" },
    { pct: 78, service: "phone", text: "of consumers have given up on a business after a call went unanswered.", source: "CallRail, September 2025, 1,000 US consumers", url: "https://www.callrail.com/blog/missed-calls-cost-businesses-more-than-ever" },
    { pct: 79, service: "websites", text: "of people in Britain say a well-designed website makes a business more credible than a social media page alone.", source: "Squarespace with YouGov, 2022, UK adults", url: "https://fashionunited.uk/news/business/consumers-trust-brand-websites-over-social-media/2022062163716" }
  ],
  // "A week of calls" illustration on the home page. Fictional, labelled as such on the page.
  week: { days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], open: [[9, 18], [9, 18], [9, 18], [9, 18], [9, 18], [9, 17], null], perDay: [9, 8, 9, 10, 11, 9, 6] },
  // Missed-calls estimate on the home page. The miss rates are stated assumptions, shown to the visitor.
  // newShare: assumed share of missed callers who are new customers (1 in 4).
  calc: {
    calls: [20, 50, 100, 200],
    busy: [["A receptionist or colleague", 5], ["Whoever is free at the time", 12], ["Usually nobody, until later", 25]],
    closed: [["Someone still answers", 0], ["They go to voicemail", 8], ["Nobody answers them", 10]],
    value: [50, 150, 500, 1500],
    newShare: 25,
    start: { calls: 1, busy: 1, closed: 1, value: 1 }
  },
  // Services, in order. Prices are per size: Solo, Studio, Group.
  services: [
    { id: "phone", name: "AI Phone Agent", short: "Phone Agent", word: "Calls", file: "phone.html",
      line: "Every call answered, day or night, and booked into your diary.",
      month: ["£295", "£395", "£495"], setup: ["£795", "£1,095", "£1,550"],
      note: "Includes 250 (Solo), 500 (Studio) or 1,000 (Group) minutes a month, then £0.25 a minute.",
      headline: "Every call answered, even at 9.47pm.",
      intro: "Your phone agent answers inbound calls day and night, books customers into your diary and texts them a confirmation. It calls back only customers who ask it to, and never makes cold calls.",
      includes: ["A natural voice that knows your services, hours and policies", "Bookings straight into your calendar or booking system", "A text confirmation for the customer and a summary for you", "Handover to you for anything outside the script", "A clear statement at the start of each call that it is an automated assistant", "Calls reviewed weekly for the first month, then monthly"],
      fit: "Owners who miss calls during appointments, service or after hours.",
      steps: [["We learn how you take calls", "Hours, services, the prices you are happy to quote, booking rules and who takes over."], ["We build and test it", "About 20 scripted test calls, including awkward ones, before anything goes live."], ["You switch it on", "Forward missed or after-hours calls to it, or use a new number."], ["We keep tuning it", "We read the calls, fix answers and send you a short monthly report."]],
      faq: [["Will callers know it is automated?", "Yes. It says so at the start of every call, and callers can ask for you at any time."], ["What happens with calls it cannot handle?", "It takes a message and passes it to you straight away, or transfers the call if you prefer."], ["Does it work with my booking system?", "Often, yes. We check on the first call and connect to tools such as OpenTable, SevenRooms or Fresha where they allow it."]],
      demo: "phone",
      // Live voice demo (Retell). The public key works only on astrelo.co.uk and is meant to be visible.
      // Set on: false to hide the demo, for example when the trial credit runs out.
      live: { on: true, key: "public_key_897365406cffe257441df", agent: "agent_7f89880aa2380e57c8177ecd63", maxSeconds: 180,
        title: "Now try it yourself.",
        text: "Call Halden Kitchen, our made-up restaurant, from your browser. Ask for a table, check the opening hours or try to catch it out.",
        start: "Talk to the demo",
        note: "A demonstration with an automated assistant. The restaurant is fictional and no table is booked. Uses your microphone, for up to 3 minutes. We do not keep a recording or transcript, but please do not share personal details." } },
    { id: "chat", name: "Chat Assistant + CRM", short: "Chat Assistant", word: "Enquiries", file: "chat.html",
      line: "Website and WhatsApp enquiries answered in seconds, all in one pipeline.",
      month: ["£225", "£295", "£495"], setup: ["£650", "£950", "£1,395"],
      note: "Includes setup of the CRM and your WhatsApp Business number.",
      headline: "Every enquiry answered in seconds. None forgotten.",
      intro: "Your chat assistant replies on your website and WhatsApp in your tone, books appointments and keeps every enquiry in one simple pipeline, so nothing goes cold.",
      includes: ["Replies on your website and WhatsApp, day and night", "Books appointments, classes or consultations", "Every enquiry in one CRM, with its source and status", "An instant alert to you for anything it cannot answer", "Follow-up reminders, sent only to people who contacted you", "Your WhatsApp Business number, set up for you"],
      fit: "Businesses that get enquiries by message and cannot always reply straight away.",
      steps: [["We gather what customers ask", "Your FAQs, prices, policies and the way you speak."], ["We build the assistant and CRM", "It answers only from what you approve and hands over when unsure."], ["You approve it", "You test it with real questions before it goes live."], ["We keep improving it", "A monthly report on enquiries answered, booked and passed to you."]],
      faq: [["Will it make things up?", "No. It answers only from the information you approve and passes anything else to you."], ["Can it send marketing messages?", "Only to people who have agreed to receive them. Replies and reminders go to people who contacted you first."], ["Who owns the customer data?", "You do. The CRM and everything in it are in your name."]],
      demo: "chat" },
    { id: "visibility", name: "AI Visibility", short: "AI Visibility", word: "Found", file: "visibility.html",
      line: "Named when people ask ChatGPT for the best business like yours in town.",
      month: ["£695", "£850", "from £1,295"], setup: ["£595", "£750", "from £1,195"],
      note: "Monthly fee charged only in months you are named in 6 of 10 agreed checks. Setup fee always payable. Not a guarantee of any position.",
      headline: "Named when people ask ChatGPT who is best in town.",
      intro: "More people now ask ChatGPT for a recommendation. We work on everything it reads about you, check the answers every month with screenshots, and you pay the monthly fee only in months you are named. The setup fee is always payable.",
      includes: ["Google and Bing business profiles, complete and active", "Consistent details across the directories for your sector", "Website pages and FAQs that answer real questions", "A simple way to ask every customer for a genuine review", "10 agreed questions checked, logged out, every month", "A monthly report with a screenshot of every answer"],
      fit: "Businesses whose customers compare options before they choose.",
      steps: [["We agree 10 questions", "Such as \"best Pilates studio in Guildford\". We run them now as your starting point."], ["We fix what AI reads", "Profiles, directories, website pages and reviews."], ["We check every month", "Logged out, on a fixed date, with a screenshot of every answer."], ["You pay only when named", "Named in 6 of 10 checks, that month is billed. The setup fee is always payable."]],
      faq: [["Do you guarantee a position?", "No. AI answers vary and nobody controls them. That is why the monthly fee depends on the agreed check."], ["Is the setup fee refundable?", "No. It covers the work at the start and is payable whatever the checks show."], ["Which AI do you check?", "ChatGPT, logged out, using the 10 questions we agree at the start."]],
      demo: "ai" },
    { id: "websites", name: "Websites", short: "Websites", word: "Bookings", file: "websites.html",
      line: "A fast site that shows why you are worth choosing and leads to one action.",
      month: null, setup: ["from £1,950", "from £2,950", "from £3,950"],
      note: "One-off project, quoted after a short call.",
      headline: "A website that turns visitors into bookings.",
      intro: "We write, design and build a fast site that shows why you are worth choosing and leads to one clear action: book, call or enquire. It is hosted in your name, so you own it.",
      includes: ["Words, design and build, done for you", "Fast, mobile-first and accessible", "Built so search engines and AI assistants understand you", "Booking, enquiry or a call, one tap away", "Two rounds of changes included", "Hosted in your name, with a short guide to editing it"],
      fit: "Businesses whose site looks dated, loads slowly or never brings an enquiry.",
      steps: [["Discovery", "What you sell, who buys it and what a visitor should do next."], ["Words first", "We write the page plan and copy for your approval."], ["Design and build", "Your brand, your own photos and restrained motion."], ["Launch", "Domain, forms and analytics tested end to end before it goes live."]],
      faq: [["How many pages?", "Up to 5 for Solo, 8 for Studio and 15 for Group, including a page for each location."], ["Do I own the website?", "Yes. The domain and hosting are in your name."], ["Do you use stock photos?", "We use your own photography. Anything illustrative is clearly labelled."]],
      demo: null },
    { id: "ads", name: "Advertising", short: "Advertising", word: "Reach", file: "ads.html",
      line: "Meta and Google campaigns that lead to one clear offer, checked every week.",
      month: ["£595", "£595", "from £795"], setup: ["£495", "£650", "£950"],
      note: "Management only. Ad spend is paid by you directly to Meta and Google.",
      headline: "Ads that lead to one clear offer, checked every week.",
      intro: "We plan, make and manage Meta and Google campaigns for your business. Every ad leads to one offer and one action, and every enquiry goes straight to you.",
      includes: ["A campaign plan built around one clear offer", "Ads made from your real photos and video", "Tracking set up and tested before any spend", "Weekly checks for the first month, then fortnightly", "Enquiries sent straight to your assistant and CRM", "A monthly report on spend, enquiries and cost per enquiry"],
      fit: "Businesses ready to put a monthly budget behind a clear offer.",
      steps: [["Goal and budget", "Agreed in writing. You pay ad spend directly to Meta and Google."], ["Tracking first", "Conversions and call tracking tested before launch."], ["Launch small", "Two or three versions, each approved by you."], ["Adjust every week", "Stop what does not work and move budget to what does."]],
      faq: [["Is ad spend included?", "No. You pay Meta and Google directly, so you always see exactly what is spent."], ["Do you guarantee results?", "No. We test, measure and adjust every week, and report honestly on what each pound brings in."], ["Can you advertise any treatment?", "Not all. Prescription-only treatments cannot be advertised to the public, and we follow the advertising rules for your sector."]],
      demo: null }
  ]
};
// ============================================================================
document.documentElement.classList.add("js");
(function(){
"use strict";
const C = CONFIG, B = document.body, ROOT = B.dataset.root || "";
const $ = function(id){ return document.getElementById(id); };
const $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE = matchMedia("(pointer: fine)").matches;
// Canvas resolution: 2x on computers, 1.5x on phones (four times fewer pixels to paint than a 3x phone screen, dots look the same).
const DPR = function(){ return Math.min(devicePixelRatio || 1, FINE ? 2 : 1.5); };
const esc = function(s){ return String(s).replace(/[&<>"']/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
const svc = function(id){ return C.services.filter(function(s){ return s.id === id; })[0]; };
const ease = function(x){ return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const clamp = function(x){ return Math.max(0, Math.min(1, x)); };
const link = function(s){ return ROOT + "services/" + s.file; };
// Colours are fixed per section, so read them once per element and reuse them every frame.
const CSSC = new WeakMap();
const css = function(el, name){ let m = CSSC.get(el); if (!m) { m = {}; CSSC.set(el, m); } if (!(name in m)) { const cs = getComputedStyle(el); m[name] = name === "color" ? cs.color : cs.getPropertyValue(name).trim(); } return m[name]; };
const colour = function(el, id){ return css(el, "--" + id); };
const from = function(s){ const v = s.month ? s.month[0] : s.setup[0]; return (/^from/.test(v) ? v.replace("from", "From") : "From " + v) + (s.month ? " a month" : ""); };
// A price: a small "From" above, a raised £ and the figure. Plain text face, so it stays clean.
const money = function(v){ const m = String(v).match(/^(from\s+)?(£)?(.*)$/i); return (m[1] ? '<span class="fr">From</span>' : "") + '<span class="v">' + (m[2] ? '<span class="cur">£</span>' : "") + esc(m[3]) + "</span>"; };
const svcDot = function(s){ return "--sc:var(--" + s.id + ")"; };
const PAGE = B.dataset.page, SID = B.dataset.service;
if (SID) { const st = document.createElement("style"); st.textContent = "body,[data-tone]{--c:var(--" + SID + ")}"; document.head.appendChild(st); }

// ---------- Shared header ----------
const LOGO = '<svg viewBox="0 0 28 20" aria-hidden="true"><circle cx="2" cy="17" r="1.5" style="--i:0;--dx:3px;--dy:-5px"/><circle cx="5.4" cy="16.2" r="1.55" style="--i:1;--dx:-3px;--dy:3px"/><circle cx="8.9" cy="15" r="1.6" style="--i:2;--dx:4px;--dy:2px"/><circle cx="12.3" cy="13.4" r="1.65" style="--i:3;--dx:-2px;--dy:-6px"/><circle cx="15.7" cy="11.4" r="1.7" style="--i:4;--dx:3px;--dy:5px"/><circle cx="19.1" cy="9" r="1.75" style="--i:5;--dx:-4px;--dy:-2px"/><circle cx="22.6" cy="6.2" r="1.8" style="--i:6;--dx:2px;--dy:6px"/><circle class="a" cx="26" cy="3" r="2.2" style="--i:7;--dx:-3px;--dy:-4px"/><circle class="rg" cx="26" cy="3" r="2.2"/></svg>';
const svcMenu = C.services.map(function(s){ return '<li><a href="' + link(s) + '" style="' + svcDot(s) + '"><i></i><b>' + esc(s.name) + '</b><span>' + esc(s.line) + "</span></a></li>"; }).join("");
const hd = $("hd");
if (hd) {
  hd.className = "hd";
  hd.innerHTML = '<div class="wrap nav"><a class="logo" href="' + ROOT + 'index.html" aria-label="' + esc(C.brand) + ' home">' + LOGO + "<span>" + esc(C.brand) + '</span></a>' +
    '<nav aria-label="Main"><ul class="links"><li class="dd"><button type="button" aria-expanded="false" aria-controls="ddm">Services</button><ul class="dd-menu" id="ddm">' + svcMenu + "</ul></li>" +
    '<li><a href="' + ROOT + 'pricing.html">Pricing</a></li><li><a href="' + ROOT + 'index.html#process">How we work</a></li>' +
    '<li><a class="btn" href="' + ROOT + 'book.html">Book a consultation</a></li></ul>' +
    '<button class="burger" type="button" aria-expanded="false" aria-controls="mnav">Menu</button></nav></div>' +
    '<div class="mnav" id="mnav" role="dialog" aria-modal="true" aria-label="Menu"><div class="top"><span class="logo" style="color:#fff">' + LOGO + "<span>" + esc(C.brand) + '</span></span><button type="button" id="mclose">Close</button></div>' +
    "<ul>" + C.services.map(function(s){ return '<li><a href="' + link(s) + '" style="' + svcDot(s) + '"><i></i>' + esc(s.short) + "</a></li>"; }).join("") +
    '<li><a href="' + ROOT + 'pricing.html">Pricing</a></li><li><a href="' + ROOT + 'index.html#process">How we work</a></li></ul><a class="btn" href="' + ROOT + 'book.html">Book a consultation</a></div>';
  const dd = hd.querySelector(".dd"), ddb = dd.querySelector("button");
  const setDD = function(o){ dd.classList.toggle("open", o); ddb.setAttribute("aria-expanded", o); };
  ddb.addEventListener("click", function(e){ e.stopPropagation(); setDD(!dd.classList.contains("open")); });
  if (FINE) { dd.addEventListener("mouseenter", function(){ setDD(true); }); dd.addEventListener("mouseleave", function(){ setDD(false); }); }
  document.addEventListener("click", function(e){ if (!dd.contains(e.target)) setDD(false); });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") { setDD(false); closeM(); } });
  const mnav = $("mnav"), burger = hd.querySelector(".burger");
  B.appendChild(mnav);
  const closeM = function(){ mnav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); document.documentElement.style.overflow = ""; };
  burger.addEventListener("click", function(){ mnav.classList.add("open"); burger.setAttribute("aria-expanded", "true"); document.documentElement.style.overflow = "hidden"; $("mclose").focus(); });
  $("mclose").addEventListener("click", function(){ closeM(); burger.focus(); });
  mnav.addEventListener("click", function(e){ if (e.target.closest("a")) closeM(); });
  let lastY = 0;
  addEventListener("scroll", function(){
    const y = scrollY;
    hd.classList.toggle("solid", y > 30);
    if (FINE) hd.classList.toggle("hide", y > lastY && y > 500 && !dd.classList.contains("open"));
    lastY = y;
  }, { passive: true });
}

// ---------- Logo: dots rise into one line ----------
$$(".logo").forEach(function(l){
  setTimeout(function(){ l.classList.add("ok"); }, 250);
  if (FINE && !RM) l.addEventListener("mouseenter", function(){ l.classList.remove("ok"); setTimeout(function(){ l.classList.add("ok"); }, 240); });
});

// ---------- Shared footer ----------
const ft = $("ft");
if (ft) {
  ft.className = "ft";
  ft.dataset.tone = "dark";
  ft.innerHTML = '<div class="wrap"><div class="ft-grid"><div><a class="logo" href="' + ROOT + 'index.html">' + LOGO + "<span>" + esc(C.brand) + '</span></a><p style="margin-top:16px;max-width:36ch">We build and run the systems that bring local businesses more customers. Working with businesses across ' + esc(C.area) + ", fully remotely.</p></div>" +
    "<div><h4>Services</h4><ul>" + C.services.map(function(s){ return '<li><a href="' + link(s) + '" style="' + svcDot(s) + '"><span class="sd"></span>' + esc(s.short) + "</a></li>"; }).join("") + "</ul></div>" +
    '<div><h4>' + esc(C.brand) + '</h4><ul><li><a href="' + ROOT + 'pricing.html">Pricing</a></li><li><a href="' + ROOT + 'index.html#process">How we work</a></li><li><a href="' + ROOT + 'book.html">Book a consultation</a></li></ul></div>' +
    '<div><h4>Contact</h4><ul><li><a href="mailto:' + esc(C.email) + '">' + esc(C.email) + "</a></li>" + (C.phone ? "<li>" + esc(C.phone) + "</li>" : "") + '<li><a href="' + esc(C.privacyUrl) + '">Privacy notice</a></li></ul></div></div>' +
    '<div class="wm" aria-hidden="true"><canvas id="wm"></canvas></div>' +
    '<div class="ft-base"><span>© ' + new Date().getFullYear() + " " + esc(C.company) + "</span><span>Prices exclude VAT.</span></div></div>";
}

// ---------- Header matches the section underneath it ----------
function setTone(){
  const mid = 40, toned = $$("[data-tone]");
  let tone = "light";
  for (let i = 0; i < toned.length; i++) { const r = toned[i].getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) { tone = toned[i].dataset.tone; break; } }
  if (B.classList.contains("dark") !== (tone === "dark")) B.classList.toggle("dark", tone === "dark");
}
let toneTick = false;
addEventListener("scroll", function(){ if (!toneTick) { toneTick = true; requestAnimationFrame(function(){ setTone(); toneTick = false; }); } }, { passive: true });
addEventListener("resize", setTone);
setTone();

// ---------- Canvas helper: sized, retina-sharp, redrawn on resize and theme ----------
function canvasScene(cv, opts){
  const g = cv.getContext("2d");
  const st = { cv: cv, g: g, W: 0, H: 0, seen: false, born: 0, vis: false, raf: 0 };
  function size(){
    const r = cv.getBoundingClientRect(), d = DPR();
    if (!r.width) return;
    st.W = r.width; st.H = r.height; cv.width = Math.round(st.W * d); cv.height = Math.round(st.H * d);
    g.setTransform(d, 0, 0, d, 0, 0);
    if (opts.build) opts.build(st);
    opts.draw(st, performance.now());
  }
  // Phones draw every other frame; a scene that returns false from draw() has settled and stops until woken.
  function loop(now){
    if (!FINE && (st.skip = !st.skip)) { st.raf = st.vis && !RM ? requestAnimationFrame(loop) : 0; return; }
    const busy = opts.draw(st, now);
    st.raf = st.vis && !RM && busy !== false ? requestAnimationFrame(loop) : 0;
  }
  st.wake = function(){ if (st.vis && !st.raf && !RM) st.raf = requestAnimationFrame(loop); };
  new ResizeObserver(size).observe(cv);
  new IntersectionObserver(function(es){
    st.vis = es[0].isIntersecting;
    if (st.vis && !st.seen) { st.seen = true; st.born = performance.now(); }
    if (st.vis && !st.raf && !RM) st.raf = requestAnimationFrame(loop);
    if (st.vis && RM) opts.draw(st, performance.now());
  }, { threshold: opts.threshold || 0.15 }).observe(cv);
  st.redraw = function(){ opts.draw(st, performance.now()); };
  st.rebuild = size;
  return st;
}
function dot(g, x, y, r){ g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill(); }

// ---------- Home hero: scattered dots rise into one path ----------
const hg = $("graph");
if (hg) {
  const LAB = [["phone", 0.16], ["chat", 0.42], ["websites", 0.68], ["visibility", 0.96]];
  let dots = [];
  const target = function(t, W, H){ return [(0.03 + 0.94 * t) * W, (0.88 - 0.76 * (0.25 * t + 0.75 * t * t) + 0.015 * Math.sin(t * Math.PI * 5)) * H]; };
  canvasScene(hg, {
    build: function(st){
      const n = st.W < 600 ? 70 : 150; dots = [];
      for (let i = 0; i < n; i++) { const t = i / (n - 1), tg = target(t, st.W, st.H); dots.push({ t: t, tx: tg[0], ty: tg[1], sx: Math.random() * st.W, sy: (0.35 + Math.random() * 0.62) * st.H, ph: Math.random() * 6.28, r: 1.6 + Math.random() * 1.5 }); }
    },
    draw: function(st, now){
      const g = st.g, W = st.W, H = st.H; if (!W) return;
      const ink = css(hg, "color");
      const p = RM ? 1 : (st.seen ? clamp((now - st.born) / 3000) : 0);
      g.clearRect(0, 0, W, H);
      g.fillStyle = ink;
      let last = null;
      dots.forEach(function(d, i){
        const e = ease(clamp(p * 1.5 - d.t * 0.5)), f = 1 - e;
        const x = d.sx + (d.tx - d.sx) * e + Math.sin(now * 0.0007 + d.ph) * 10 * f;
        const y = d.sy + (d.ty - d.sy) * e + Math.cos(now * 0.0006 + d.ph) * 8 * f;
        g.globalAlpha = 0.25 + 0.75 * e; dot(g, x, y, d.r * (0.75 + 0.25 * e));
        if (i === dots.length - 1) last = [x, y, e];
      });
      g.font = "500 " + (W < 600 ? 12 : 15) + "px 'Schibsted Grotesk', system-ui, sans-serif";
      LAB.forEach(function(l){
        const a = clamp((p * 1.5 - l[1] * 0.5 - 0.7) * 4); if (a <= 0) return;
        const s = svc(l[0]), q = target(l[1], W, H), col = colour(hg, l[0]), right = l[1] > 0.9;
        g.globalAlpha = a; g.fillStyle = col; dot(g, q[0], q[1], W < 600 ? 4.5 : 6);
        g.fillStyle = ink; g.textAlign = right ? "right" : "left";
        g.fillText(s.word, q[0] + (right ? -16 : 12), q[1] + (right ? -18 : 28));
      });
      const done = p >= 1 && now - st.born > 10200;   // settle after three pulses
      if (last && last[2] > 0.9 && !done) {
        const pulse = RM ? 0.4 : (now % 2400) / 2400, col = colour(hg, "visibility");
        g.strokeStyle = col; g.lineWidth = 1.5; g.globalAlpha = (1 - pulse) * 0.7;
        g.beginPath(); g.arc(last[0], last[1], 7 + pulse * 24, 0, 6.283); g.stroke();
      }
      g.globalAlpha = 1;
      return !done;
    }
  });
}

// ---------- Sector strip ----------
const strip = $("strip");
if (strip) { const h = C.sectors.map(function(s){ return "<span>" + esc(s) + "</span>"; }).join(""); strip.innerHTML = '<div class="tr" aria-hidden="true">' + h + h + "</div>"; strip.setAttribute("aria-label", "Businesses we can help: " + C.sectors.join(", ")); }

// ---------- The rise: one business lifts above its competitors as each service is added ----------
const rise = $("rise");
if (rise) {
  const cv = $("risecv"), g = cv.getContext("2d"), caps = $$(".cap p", rise), leg = $("legend");
  leg.innerHTML = C.services.map(function(s){ return '<li style="' + svcDot(s) + '"><i></i>' + esc(s.short) + "</li>"; }).join("");
  const legLis = $$("li", leg);
  let W = 0, H = 0, biz = [], me = [], streams = [], prog = RM ? 1 : 0, shown = 0, raf = 0, active = false, topLim = 0;
  function disc(n){ const pts = []; for (let r = 0; r <= n; r++) { const c = r === 0 ? 1 : Math.round(r * 6.3); for (let k = 0; k < c; k++) { const a = k / c * 6.283 + r * 0.6; pts.push([Math.cos(a) * r / n, Math.sin(a) * r / n]); } } return pts; }
  function build(){
    const rc = cv.getBoundingClientRect(), d = DPR();
    W = rc.width; H = rc.height; if (!W) return;
    cv.width = Math.round(W * d); cv.height = Math.round(H * d); g.setTransform(d, 0, 0, d, 0, 0);
    const n = W < 700 ? 5 : 7, mid = Math.floor(n / 2), pts = disc(W < 700 ? 5 : 6);
    biz = [];
    for (let i = 0; i < n; i++) biz.push({ x: (0.5 + (i - mid) * (W < 700 ? 0.19 : 0.12)) * W, me: i === (W < 700 ? mid : mid + 1), ph: Math.random() * 6.28 });
    me = pts.map(function(p, i){ return { p: p, s: i % 5, ph: Math.random() * 6.28 }; });
    biz.pts = pts;
    streams = C.services.map(function(s, i){
      const sx = (i / (C.services.length - 1)) * W * 0.9 + W * 0.05;
      return { id: s.id, sx: sx, parts: Array.from({ length: 14 }, function(){ return { o: Math.random(), j: (Math.random() - 0.5) * 30 }; }) };
    });
    // Lowest point of any heading or legend text above "You", so the rising dots never cover the words.
    const R0 = Math.min(W / (W < 700 ? 12 : 20), H / 12) * 1.45, cx = rc.left + biz.filter(function(b){ return b.me; })[0].x;
    topLim = 0;
    [rise.querySelector("h2"), leg].forEach(function(el){
      const rg = document.createRange(); rg.selectNodeContents(el);
      const r = rg.getBoundingClientRect();
      if (r.right > cx - R0 - 24 && r.left < cx + R0 + 24) topLim = Math.max(topLim, r.bottom - rc.top);
    });
    draw(performance.now());
  }
  function progress(){
    const r = rise.getBoundingClientRect(), span = r.height - innerHeight;
    return RM ? 1 : clamp(-r.top / (span || 1));
  }
  function draw(now){
    if (!W) return;
    const ink = css(cv, "color"), mut = css(cv, "--mut");
    const p = prog, R = Math.min(W / (W < 700 ? 12 : 20), H / 12), base = H * (W < 700 ? 0.6 : 0.64);
    const lift = ease(clamp((p - 0.18) / 0.62)), grow = 1 + 0.45 * lift;
    g.clearRect(0, 0, W, H);
    // the level everyone shares
    g.fillStyle = mut; g.globalAlpha = 0.5; g.beginPath();
    for (let x = 0; x < W; x += 9) { g.moveTo(x + 0.9, base + R + 18); g.arc(x, base + R + 18, 0.9, 0, 6.283); }
    g.fill();
    // competitors
    g.fillStyle = mut; g.globalAlpha = 0.55 - 0.25 * lift; g.beginPath();
    const cr = Math.max(1.2, R * 0.07);
    biz.forEach(function(b){
      if (b.me) return;
      const bob = RM ? 0 : Math.sin(now * 0.0008 + b.ph) * 2;
      biz.pts.forEach(function(q){ const x = b.x + q[0] * R, y = base + q[1] * R + bob; g.moveTo(x + cr, y); g.arc(x, y, cr, 0, 6.283); });
    });
    g.fill();
    // you
    const m = biz.filter(function(b){ return b.me; })[0];
    const maxLift = Math.max(0, Math.min(H * (W < 700 ? 0.14 : 0.3), base - R * 1.45 - 44 - topLim));
    const my = base - lift * maxLift, mr = R * grow;
    // trail under you
    if (lift > 0.02) { g.fillStyle = mut; for (let y = my + mr + 10; y < base + R; y += 10) { g.globalAlpha = 0.45 * lift; dot(g, m.x, y, 1); } }
    me.forEach(function(d){
      const s = C.services[d.s], got = clamp((p - 0.2 - d.s * 0.11) / 0.08);
      const wob = RM ? 0 : Math.sin(now * 0.0012 + d.ph) * 0.8;
      g.fillStyle = got > 0.5 ? colour(cv, s.id) : ink; g.globalAlpha = 0.65 + 0.35 * got;
      dot(g, m.x + d.p[0] * mr + wob, my + d.p[1] * mr, Math.max(1.3, mr * 0.075));
    });
    // service streams flowing into you
    streams.forEach(function(s, i){
      const win = clamp((p - 0.12 - i * 0.11) / 0.16);
      if (win <= 0 || win >= 1) return;
      g.fillStyle = colour(cv, s.id);
      s.parts.forEach(function(q){
        const k = (q.o + (RM ? 0 : now * 0.0006)) % 1;
        const x = s.sx + (m.x - s.sx) * k + q.j * (1 - k), y = -10 + (my - -10) * k;
        g.globalAlpha = Math.sin(win * Math.PI) * (0.4 + 0.6 * k); dot(g, x, y, 2.2);
      });
    });
    // label under you
    g.globalAlpha = 1; g.fillStyle = ink; g.textAlign = "center";
    g.font = "600 " + (W < 700 ? 13 : 15) + "px 'Schibsted Grotesk', system-ui, sans-serif";
    g.fillText("You", m.x, my - mr - 14);
    g.globalAlpha = 1;
    // captions and legend
    const stage = p < 0.2 ? 0 : p < 0.78 ? 1 : 2;
    if (stage !== shown || !caps[stage].classList.contains("on")) { caps.forEach(function(c, i){ c.classList.toggle("on", i === stage || RM); }); shown = stage; }
    legLis.forEach(function(li, i){ li.classList.toggle("on", RM || p > 0.2 + i * 0.11); });
  }
  let flip = false;
  // Phones redraw only while the scroll position changes or a service stream is still flowing in.
  const flowing = function(){ return prog > 0.12 && prog < 0.12 + (C.services.length - 1) * 0.11 + 0.16; };
  function loop(now){ const np = progress(); if (FINE || np !== prog || (flowing() && (flip = !flip))) { prog = np; draw(now); } raf = active ? requestAnimationFrame(loop) : 0; }
  new ResizeObserver(build).observe(cv);
  if (!RM) new IntersectionObserver(function(es){ active = es[0].isIntersecting; if (active && !raf) raf = requestAnimationFrame(loop); }).observe(rise);
}

// ---------- Home: services list ----------
const sl = $("svc-list");
if (sl) sl.innerHTML = C.services.map(function(s){ return '<li><a href="' + link(s) + '" style="' + svcDot(s) + '"><span class="d"></span><h3>' + esc(s.name) + "</h3><p>" + esc(s.line) + '</p><span class="pr">' + esc(from(s)) + "<small>" + (s.month ? "plus setup" : "one-off project") + "</small></span></a></li>"; }).join("");

// ---------- Home: research figures, each drawn as 100 dots ----------
const statsEl = $("stats");
if (statsEl) {
  statsEl.innerHTML = C.stats.map(function(s, i){
    return '<div class="st" style="--sc:var(--' + s.service + ')" data-i="' + i + '"><div class="dgrid" role="img" aria-label="' + s.pct + ' of 100 dots filled">' + "<i></i>".repeat(100) + '</div><div><p class="dn"><span class="dm v">' + (RM ? s.pct : 0) + '</span><span class="pc">%</span></p><h3>' + esc(s.text) + '</h3><p class="src">Source: <a href="' + esc(s.url) + '">' + esc(s.source) + "</a></p></div></div>";
  }).join("");
  const fill = function(el){
    const s = C.stats[+el.dataset.i], dots = el.querySelectorAll(".dgrid i"), v = el.querySelector(".v");
    el.classList.add("lit");
    if (RM) { for (let k = 0; k < s.pct; k++) dots[k].classList.add("on"); return; }
    const t0 = performance.now();
    const step = function(now){
      const p = Math.min(1, (now - t0) / 1400), n = Math.round(s.pct * (1 - Math.pow(1 - p, 3)));
      v.textContent = n; for (let k = 0; k < n; k++) dots[k].classList.add("on");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const statObs = new IntersectionObserver(function(es){ es.forEach(function(en){ if (en.isIntersecting) { fill(en.target); statObs.unobserve(en.target); } }); }, { threshold: 0.4 });
  $$(".st", statsEl).forEach(function(el){ statObs.observe(el); });
}

// ---------- Home: one week of calls and messages, without and with Astrelo (illustration) ----------
const wk = $("wk");
if (wk) {
  const W = C.week; let seed = 7;
  const rnd = function(){ seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const ev = [];
  W.days.forEach(function(d, di){
    const o = W.open[di];
    for (let k = 0; k < W.perDay[di]; k++) {
      const r = rnd(); let h;
      if (o && r < 0.55) h = o[0] + rnd() * (o[1] - o[0]);
      else if (r < 0.85) h = 17.5 + rnd() * 4.5;
      else h = rnd() < 0.5 ? 6.5 + rnd() * 2.5 : 22 + rnd() * 1.5;
      const open = !!o && h >= o[0] && h < o[1], call = rnd() < 0.62;
      ev.push({ d: di, h: h, call: call, open: open, missed: !open || (call && rnd() < 0.3), y: (rnd() - 0.5) * 12 });
    }
  });
  // the chart runs from 6am to midnight; pos() turns an hour into a share of that span
  const cls = function(e){ return (e.call ? "kc" : "km") + (e.missed ? " kx" : ""); };
  const ticks = [[6, "6am"], [12, "12pm"], [18, "6pm"], [24, "12am"]], pos = function(h){ return ((h - 6) / 18 * 100).toFixed(2) + "%"; };
  wk.innerHTML = W.days.map(function(d, di){
    const o = W.open[di];
    return '<div class="wr"><span class="wd">' + d + '</span><div class="wt">' + (o ? '<span class="ob" style="--a:' + pos(o[0]) + ";--w:" + ((o[1] - o[0]) / 18 * 100).toFixed(2) + '%"></span>' : "") +
      ev.map(function(e, k){ return e.d === di ? '<i data-k="' + k + '" class="' + cls(e) + '" style="--x:' + pos(e.h) + ";--j:" + e.y.toFixed(1) + 'px"></i>' : ""; }).join("") + "</div></div>";
  }).join("") + '<div class="wr wx"><span class="wd"></span><div class="wt">' + ticks.map(function(t){ return '<span style="--x:' + pos(t[0]) + '">' + t[1] + "</span>"; }).join("") + "</div></div>" +
    // phones: one tidy row per day, calls grouped into "while open" and "after closing", in time order
    '<div class="wkm"><div class="mh"><span></span><span>While open</span><span>After closing</span></div>' + W.days.map(function(d, di){
      const grp = function(open){ const g = ev.map(function(e, k){ return [e, k]; }).filter(function(x){ return x[0].d === di && x[0].open === open; }).sort(function(a, b){ return a[0].h - b[0].h; }); return g.map(function(x){ return '<i data-k="' + x[1] + '" class="' + cls(x[0]) + '"></i>'; }).join(""); };
      return '<div class="mr"><span class="wd">' + d + "</span><span>" + (W.open[di] ? grp(true) : '<em>Closed</em>') + "</span><span>" + grp(false) + "</span></div>";
    }).join("") + "</div>";
  const total = ev.length, answered = ev.filter(function(e){ return !e.missed; }).length;
  wk.setAttribute("aria-label", "Illustration of one week: " + total + " calls and messages. Without Astrelo, " + (total - answered) + " are missed, most of them outside opening hours. With Astrelo, all " + total + " are answered.");
  const dots = $$("i[data-k]", wk), btns = $$("#wk-seg button"), cap = $("wk-cap"), missedN = total - answered;
  let touched = false, raf = 0, timer = 0, mode = -1;
  const count = function(n){ $("wk-n").textContent = n; $("wk-l").textContent = "of " + total + " answered"; };
  const press = function(m){ btns.forEach(function(b){ b.setAttribute("aria-checked", +b.dataset.m === m); }); };
  const without = function(flag){
    cancelAnimationFrame(raf); mode = 0; press(0);
    dots.forEach(function(d){ d.classList.remove("got"); });
    count(answered); cap.textContent = missedN + " of them missed, most after closing time.";
  };
  const withA = function(dur){
    cancelAnimationFrame(raf); mode = 1; press(1);
    cap.textContent = "The same week, with Astrelo answering.";
    if (RM || !dur) { dots.forEach(function(d){ d.classList.add("got"); }); count(total); cap.textContent = "Every call and message answered, day and night."; return; }
    // the missed ones are answered one at a time, earliest in the day first
    const order = dots.map(function(d){ return [d, ev[+d.dataset.k]]; }).filter(function(x){ return x[1].missed; }).sort(function(a, b){ return a[1].h - b[1].h || a[1].d - b[1].d; });
    const t0 = performance.now();
    const step = function(now){
      const p = Math.min(1, (now - t0) / dur), done = Math.round(p * order.length);
      for (let k = 0; k < done; k++) order[k][0].classList.add("got");
      count(answered + Math.round(p * missedN));
      if (p < 1) raf = requestAnimationFrame(step);
      else cap.textContent = "Every call and message answered, day and night.";
    };
    raf = requestAnimationFrame(step);
  };
  btns.forEach(function(b){ b.addEventListener("click", function(){ touched = true; clearTimeout(timer); if (+b.dataset.m === 1) withA(2400); else without(); }); });
  without(false);
  if (!RM) {
    const wkObs = new IntersectionObserver(function(es){
      if (!es[0].isIntersecting || touched) return;
      wkObs.disconnect(); without();
      timer = setTimeout(function(){ if (!touched) withA(3200); }, 2800);
    }, { threshold: 0.6 });
    wkObs.observe(wk);
  }
}

// ---------- Home: what missed calls could cost (three taps, one month in dots) ----------
const qs = $("qs");
if (qs) {
  const K = C.calc, pick = Object.assign({}, K.start), own = { calls: 0, value: 0 };
  const gbp = function(n){ return "£" + Math.round(n).toLocaleString("en-GB"); };
  const Q = [
    ["calls", "About how many calls do you get in a week?", K.calls.map(String), "calls a week"],
    ["busy", "When you are with a customer, who answers the phone?", K.busy.map(function(b){ return b[0]; })],
    ["closed", "What happens to calls after you close?", K.closed.map(function(b){ return b[0]; })],
    ["value", "What does a new customer usually spend with you in a year?", K.value.map(gbp), "£"]
  ];
  qs.innerHTML = Q.map(function(q, qi){
    return '<fieldset class="q"><legend><span class="dm">' + (qi + 1) + "</span>" + esc(q[1]) + '</legend><div class="chips">' +
      q[2].map(function(c, ci){ return '<button type="button" data-q="' + q[0] + '" data-c="' + ci + '">' + esc(c) + "</button>"; }).join("") + "</div>" +
      (q[3] ? '<label class="own">Or type your own' + (q[3] === "£" ? '<span class="pre">£</span>' : "") + '<input type="number" inputmode="numeric" min="1" step="1" id="own-' + q[0] + '" data-q="' + q[0] + '" aria-label="' + esc(q[1]) + '">' + (q[3] !== "£" ? '<span class="suf">' + esc(q[3]) + "</span>" : "") + "</label>" : "") +
      (qi === 2 ? '<p class="hint" id="hint-miss"></p>' : "") + "</fieldset>";
  }).join("");
  const draw = function(){
    $$("button", qs).forEach(function(b){ const q = b.dataset.q; b.setAttribute("aria-pressed", !own[q] && pick[q] === +b.dataset.c); });
    const calls = own.calls || K.calls[pick.calls], val = own.value || K.value[pick.value];
    const rate = K.busy[pick.busy][1] + K.closed[pick.closed][1];
    $("hint-miss").textContent = rate ? "From your answers, we count about 1 in " + Math.round(100 / rate) + " calls as going unanswered." : "";
    const missed = Math.round(calls * 52 / 12 * rate / 100), fresh = Math.round(missed * K.newShare / 100), capN = Math.min(missed, 300);
    const nShown = Math.round(capN * K.newShare / 100); let dots = "";
    for (let k = 0; k < capN; k++) dots += Math.floor((k + 1) * nShown / capN) > Math.floor(k * nShown / capN) ? '<i class="n"></i>' : "<i></i>";
    $("res").innerHTML = '<p class="r1">In a month, about</p><p class="big"><span class="dm">' + missed + '</span></p><p class="r1">calls go unanswered.</p>' +
      '<div class="cdots" aria-hidden="true">' + dots + (missed > capN ? "<span>+" + (missed - capN) + "</span>" : "") + "</div>" +
      '<div class="key"><span><i></i>One missed call</span><span><i class="n"></i>Probably a new customer</span></div>' +
      '<p class="sum">If 1 in 4 of those callers was a new customer, that is about <b>' + fresh + " new customer" + (fresh === 1 ? "" : "s") + "</b> and up to <b>" + gbp(fresh * val) + "</b> a month that could have come to you.</p>" +
      '<p class="mut small" style="margin-top:14px">A rough estimate from your answers, not a forecast or a promise.</p>';
  };
  qs.addEventListener("click", function(e){ const b = e.target.closest("button"); if (!b) return; const q = b.dataset.q; pick[q] = +b.dataset.c; if (q in own) { own[q] = 0; $("own-" + q).value = ""; } draw(); });
  qs.addEventListener("input", function(e){ const q = e.target.dataset.q; if (!q) return; const n = Math.max(0, Math.min(q === "calls" ? 5000 : 1000000, Math.round(+e.target.value || 0))); own[q] = n; draw(); });
  draw();
}

// ---------- Who does the work: a person made of dots directs the five services ----------
const stage = $("stage");
if (stage) {
  const cv = $("dp"), nodes = {}, P = {}, CX = 0.5, CY = 0.47;
  C.services.forEach(function(s, i){
    const a = (-90 + i * 72) * Math.PI / 180; P[s.id] = [0.5 + 0.40 * Math.cos(a), 0.5 + 0.40 * Math.sin(a)];
    const n = document.createElement("span"); n.className = "nd"; n.setAttribute("style", svcDot(s) + ";left:" + P[s.id][0] * 100 + "%;top:" + P[s.id][1] * 100 + "%");
    n.innerHTML = "<i></i>" + esc(s.word); stage.appendChild(n); nodes[s.id] = n;
  });
  let D = [], flies = [], next = 0;
  const pts = (function(){ const out = [], gap = 0.0125, rh = gap * 0.87; for (let row = 0, y = 0.3; y <= 0.63; row++, y = 0.3 + row * rh) for (let x = 0.3; x <= 0.7; x += gap) { const px = x + (row % 2 ? gap / 2 : 0); const head = Math.hypot(px - 0.5, y - 0.4) <= 0.075, body = y >= 0.5 && Math.pow((px - 0.5) / 0.155, 2) + Math.pow((y - 0.635) / 0.135, 2) <= 1; if (head || body) out.push([px, y, body ? Math.max(0.12, Math.min(1, 1 - (y - 0.55) / 0.08)) : 1]); } return out; })();
  canvasScene(cv, {
    threshold: 0.2,
    build: function(){ D = pts.map(function(p){ const a = Math.random() * 6.283, r = 0.18 + Math.random() * 0.24; return { x: p[0], y: p[1], al: p[2], sx: 0.5 + r * Math.cos(a), sy: 0.5 + r * Math.sin(a), d: Math.random(), ph: Math.random() * 6.28 }; }); },
    draw: function(st, now){
      const g = st.g, s = st.W; if (!s) return;
      const ink = css(cv, "color");
      g.clearRect(0, 0, s, s); g.fillStyle = ink;
      const rot = RM ? 0 : now * 0.00004; g.globalAlpha = 0.2;
      for (let i = 0; i < 96; i++) { const a = i / 96 * 6.283 + rot; dot(g, (0.5 + 0.4 * Math.cos(a)) * s, (0.5 + 0.4 * Math.sin(a)) * s, 1.1); }
      g.globalAlpha = 0.18;
      Object.keys(P).forEach(function(id){ const p = P[id]; for (let k = 0.34; k < 0.86; k += 0.045) dot(g, (CX + (p[0] - CX) * k) * s, (CY + (p[1] - CY) * k) * s, 0.9); });
      const t = RM ? 1 : (st.seen ? clamp((now - st.born) / 2600) : 0);
      D.forEach(function(d){ const e = ease(clamp((t - d.d * 0.4) / 0.6)), wob = RM ? 0 : (1 - e) * 6 + 0.5; g.globalAlpha = (0.2 + 0.8 * e) * d.al; dot(g, (d.sx + (d.x - d.sx) * e) * s + Math.sin(now * 0.0011 + d.ph) * wob, (d.sy + (d.y - d.sy) * e) * s + Math.cos(now * 0.0009 + d.ph) * wob, s * 0.0032 + 0.2); });
      if (!RM && t >= 1 && now > next) { flies.push({ id: C.services[Math.floor(Math.random() * 5)].id, t0: now }); next = now + 1600; }
      flies = flies.filter(function(f){
        const k = clamp((now - f.t0) / 1300), p = P[f.id]; g.fillStyle = colour(cv, f.id);
        for (let j = 0; j < 4; j++) { const e = Math.max(0, ease(k) - j * 0.035), mm = 0.34 + 0.52 * e; g.globalAlpha = 0.9 - j * 0.22; dot(g, (CX + (p[0] - CX) * mm) * s, (CY + (p[1] - CY) * mm) * s, 2.6 - j * 0.45); }
        if (k >= 1 && !f.hit) { f.hit = true; nodes[f.id].classList.add("on"); setTimeout(function(){ nodes[f.id].classList.remove("on"); }, 1400); }
        return k < 1;
      });
      g.globalAlpha = 1;
    }
  });
}

// ---------- Service pages ----------
// Each service has its own dot shape, drawn once off screen and sampled into dots.
const SHAPES = {
  phone: function(o, s){ o.beginPath(); o.arc(s * 0.36, s * 0.5, s * 0.13, 0, 6.283); o.fill(); o.lineWidth = s * 0.045; [0.25, 0.37, 0.49].forEach(function(r){ o.beginPath(); o.arc(s * 0.36, s * 0.5, s * r, -0.75, 0.75); o.stroke(); }); },
  chat: function(o, s){ o.beginPath(); o.roundRect(s * 0.16, s * 0.2, s * 0.68, s * 0.46, s * 0.09); o.moveTo(s * 0.3, s * 0.64); o.lineTo(s * 0.24, s * 0.8); o.lineTo(s * 0.44, s * 0.64); o.fill(); o.globalCompositeOperation = "destination-out"; [0.32, 0.43, 0.54].forEach(function(y, i){ o.fillRect(s * 0.26, s * y, s * (i === 2 ? 0.3 : 0.48), s * 0.045); }); o.globalCompositeOperation = "source-over"; },
  visibility: function(o, s){ [0.24, 0.45, 0.66].forEach(function(y){ o.beginPath(); o.arc(s * 0.22, s * (y + 0.05), s * 0.055, 0, 6.283); o.fill(); o.beginPath(); o.roundRect(s * 0.32, s * y, s * 0.5, s * 0.1, s * 0.03); o.fill(); }); },
  websites: function(o, s){ o.lineWidth = s * 0.04; o.beginPath(); o.roundRect(s * 0.14, s * 0.2, s * 0.72, s * 0.58, s * 0.04); o.stroke(); o.fillRect(s * 0.14, s * 0.2, s * 0.72, s * 0.09); o.fillRect(s * 0.24, s * 0.38, s * 0.38, s * 0.05); o.fillRect(s * 0.24, s * 0.47, s * 0.28, s * 0.04); o.beginPath(); o.roundRect(s * 0.24, s * 0.58, s * 0.24, s * 0.1, s * 0.05); o.fill(); },
  ads: function(o, s){ o.lineWidth = s * 0.045; [0.36, 0.25, 0.14].forEach(function(r){ o.beginPath(); o.arc(s * 0.5, s * 0.5, s * r, 0, 6.283); o.stroke(); }); o.beginPath(); o.arc(s * 0.5, s * 0.5, s * 0.05, 0, 6.283); o.fill(); }
};
// Which part of each shape is drawn in the service colour (the rest is ink).
const ACCENT = {
  phone: function(x, y){ return Math.hypot(x - 0.36, y - 0.5) > 0.2; },
  chat: function(x, y){ return y > 0.62; },
  visibility: function(x, y){ return y < 0.36; },
  websites: function(x, y){ return y > 0.55 && x < 0.5; },
  ads: function(x, y){ return Math.hypot(x - 0.5, y - 0.5) < 0.09; }
};
function shapeScene(cv, id){
  let D = [];
  canvasScene(cv, {
    build: function(st){
      const s = Math.round(st.W), off = document.createElement("canvas"); off.width = off.height = s;
      const o = off.getContext("2d"); o.fillStyle = o.strokeStyle = "#000"; SHAPES[id](o, s);
      const data = o.getImageData(0, 0, s, s).data, step = Math.max(6, Math.round(s / 62)); D = [];
      for (let y = 0; y < s; y += step) for (let x = 0; x < s; x += step) if (data[(y * s + x) * 4 + 3] > 120) {
        const a = Math.random() * 6.283, r = 0.2 + Math.random() * 0.3;
        D.push({ x: x, y: y, sx: (0.5 + r * Math.cos(a)) * s, sy: (0.5 + r * Math.sin(a)) * s, d: Math.random(), ph: Math.random() * 6.28, k: ACCENT[id](x / s, y / s) });
      }
      st.step = step;
    },
    draw: function(st, now){
      const g = st.g, s = st.W; if (!s) return;
      const ink = css(cv, "color"), col = colour(cv, id), t = RM ? 1 : (st.seen ? clamp((now - st.born) / 2400) : 0);
      g.clearRect(0, 0, s, s);
      D.forEach(function(d){
        const e = ease(clamp((t - d.d * 0.45) / 0.55)), wob = RM ? 0 : (1 - e) * 8 + 0.4;
        let a = 0.2 + 0.8 * e;
        if (d.k && !RM && t >= 1) a *= 0.7 + 0.3 * Math.sin(now * 0.003 - d.x * 0.02);
        g.globalAlpha = a; g.fillStyle = d.k ? col : ink;
        dot(g, d.sx + (d.x - d.sx) * e + Math.sin(now * 0.001 + d.ph) * wob, d.sy + (d.y - d.sy) * e + Math.cos(now * 0.0009 + d.ph) * wob, st.step * 0.3);
      });
      g.globalAlpha = 1;
    }
  });
}

const DEMOS = {
  phone: { name: "Halden Kitchen", meta: "Incoming call 21:47", call: true,
    title: "A table booked at 9.47pm.", sub: "The restaurant is in full service. Nobody picks up the phone, and nobody needs to.",
    steps: ["Call answered after hours", "Availability checked in the booking system", "Table booked for four", "Confirmation sent by text", "Dietary note added to the booking"],
    lines: [{ w: "a", t: "Good evening, Halden Kitchen. You're speaking to our automated assistant. How can I help?", s: 0 }, { w: "u", t: "Hi, have you got a table for four on Saturday, around eight?" }, { w: "a", t: "I have 7.45 or 8.30 on Saturday. Would either suit you?", s: 1 }, { w: "u", t: "8.30 is perfect." }, { w: "a", t: "Lovely. Could I take a name and mobile number?" }, { w: "u", t: "Sarah Mitchell, 07700 900123." }, { w: "a", t: "Thank you, Sarah. Four people, Saturday at 8.30. I'll text you a confirmation now.", s: 3 }, { w: "u", t: "One vegetarian, if that helps." }, { w: "a", t: "Noted on your booking. See you on Saturday.", s: 4 }] },
  chat: { name: "Studio Veyra", meta: "WhatsApp 06:12",
    title: "A new member booked before breakfast.", sub: "The message arrives at 6am. The reply goes out in seconds, and the class is booked.",
    steps: ["Replied in seconds", "Class times checked", "Booked into Saturday's class", "Contact saved to the CRM", "Reminder set for Friday"],
    lines: [{ w: "u", t: "Hi, do you have any beginner reformer classes this week?" }, { w: "a", t: "Good morning! Reformer Foundations has space on Thursday at 6.30pm and Saturday at 9am. Shall I book one?", s: 1 }, { w: "u", t: "Saturday please." }, { w: "a", t: "You're booked for Saturday at 9am. What name and email should I use?", s: 2 }, { w: "u", t: "Emma, emma@example.com" }, { w: "a", t: "Thank you, Emma. Your confirmation is on its way, with a reminder on Friday. Grip socks are needed for reformer.", s: 4 }] },
  ai: { name: "ChatGPT", meta: "Illustration, Esher",
    title: "Named when it matters.", sub: "A homeowner asks ChatGPT for a recommendation. This is the moment AI Visibility works towards.",
    steps: ["Google and Bing profiles complete", "Details consistent across directories", "Genuine reviews after every project", "Website answers real questions", "Checked every month, with screenshots"],
    lines: [{ w: "u", t: "Who are the best interior designers near Esher?", s: 0 }, { w: "c", t: "Here are three studios that are often recommended:", list: [["Example studio A", "Period homes and restorations", false], ["Your studio", "Full renovation and fit-out", true], ["Example studio B", "Kitchens and joinery", false]], s: 4 }] }
};
function runDemo(box, D){
  const msgs = box.querySelector(".msgs"), steps = $$(".demo-steps li", box.parentNode.parentNode), meta = box.querySelector(".top span");
  let timers = [];
  const light = function(n){ steps.forEach(function(li, i){ li.classList.toggle("on", i <= n); }); };
  const add = function(l){
    const d = document.createElement("div"); d.className = "m " + l.w + (l.w === "a" ? " k" : "");
    if (l.w === "c") { const p = document.createElement("p"); p.textContent = l.t; d.appendChild(p); const ol = document.createElement("ol"); l.list.forEach(function(it){ const li = document.createElement("li"); if (it[2]) li.className = "hi"; li.innerHTML = "<b>" + esc(it[0]) + "</b><small>" + esc(it[1]) + "</small>"; ol.appendChild(li); }); d.appendChild(ol); }
    else { if (D.call) { const w = document.createElement("span"); w.className = "who"; w.textContent = l.w === "a" ? "Phone agent" : "Caller"; d.appendChild(w); } d.appendChild(document.createTextNode(l.t)); }
    msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
  };
  const play = function(){
    timers.forEach(clearTimeout); timers = []; msgs.innerHTML = ""; light(-1); meta.textContent = D.meta;
    if (RM) { D.lines.forEach(add); light(D.steps.length - 1); return; }
    let at = 400;
    D.lines.forEach(function(l, i){
      if (l.w !== "u") timers.push(setTimeout(function(){ const ty = document.createElement("div"); ty.className = "typing"; ty.innerHTML = "<i></i><i></i><i></i>"; msgs.appendChild(ty); msgs.scrollTop = msgs.scrollHeight; }, at));
      at += l.w === "u" ? 800 : 1000;
      timers.push(setTimeout(function(){ const ty = msgs.querySelector(".typing"); if (ty) ty.remove(); add(l); if (l.s != null) light(l.s); if (i === D.lines.length - 1) { light(D.steps.length - 1); if (D.call) meta.textContent = "Call ended"; } }, at));
      at += Math.min(2400, 600 + (l.t.length + (l.list ? 90 : 0)) * 20);
    });
  };
  let started = false;
  new IntersectionObserver(function(es){ if (es[0].isIntersecting && !started) { started = true; play(); } }, { threshold: 0.35 }).observe(box);
  return play;
}

// ---------- Live voice demo ----------
function liveBlock(L){
  if (!L || !L.on) return "";
  return '<div class="wrap"><div class="live" id="live"><div><h3>' + esc(L.title) + "</h3><p>" + esc(L.text) + '</p></div><div class="live-go"><div class="row"><button class="btn" type="button" id="live-btn">' + esc(L.start) + '</button><button class="btn line" type="button" id="live-mute" aria-pressed="false" hidden>Mute</button><span class="live-time" id="live-time" hidden></span></div><p class="live-msg" id="live-msg" role="status"></p></div><p class="demo-note">' + esc(L.note) + ' <a href="' + C.privacyUrl + '">Privacy notice</a></p></div></div>';
}
function runLive(L){
  const box = $("live"), btn = $("live-btn"), mute = $("live-mute"), time = $("live-time"), msg = $("live-msg");
  let sdk = null, call = null, state = "idle", tick = 0, t0 = 0, muted = false;
  // The call software is hosted on this site and loaded only when the visitor asks for a call.
  const load = function(){
    if (!sdk) sdk = new Promise(function(ok, no){
      const el = document.createElement("script"); el.src = ROOT + "assets/retell-client-3.0.5.js";
      el.onload = function(){ ok(window.RetellSDK); }; el.onerror = function(){ sdk = null; el.remove(); no(new Error("load")); };
      document.head.appendChild(el);
    });
    return sdk;
  };
  const clock = function(n){ return Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0"); };
  const set = function(st, text){
    state = st; msg.textContent = text || ""; box.classList.toggle("on", st === "live");
    btn.textContent = st === "live" ? "End call" : st === "connecting" ? "Cancel" : st === "idle" ? L.start : "Call again";
    mute.hidden = time.hidden = st !== "live";
  };
  const finish = function(text){
    if (state !== "live" && state !== "connecting") return;
    clearInterval(tick); const c = call; call = null; set("done", text);
    if (c) Promise.resolve(c.end()).catch(function(){});
  };
  const fail = function(e){
    const t = ((e && e.name) || "") + " " + ((e && e.message) || "");
    finish(/NotAllowed|Permission|denied/i.test(t) ? "Your browser blocked the microphone. Allow it for this site, then try again."
      : /NotFound|device/i.test(t) ? "We could not find a microphone on this device."
      : "The live demo is not available right now. The example above shows how a call goes.");
  };
  const live = function(){
    if (state !== "connecting") return;
    set("live", "You are connected. The assistant speaks first."); muted = false; mute.textContent = "Mute"; mute.setAttribute("aria-pressed", "false");
    t0 = Date.now(); time.textContent = clock(0);
    tick = setInterval(function(){
      const n = Math.floor((Date.now() - t0) / 1000); time.textContent = clock(n);
      if (n >= L.maxSeconds) finish("That is the 3-minute limit for the demo. Thank you for calling.");
    }, 500);
  };
  btn.addEventListener("click", function(){
    if (state === "live") return finish("Call ended. Thank you for trying it.");
    if (state === "connecting") return finish("Call cancelled.");
    if (!navigator.mediaDevices || !window.RTCPeerConnection) { msg.textContent = "This browser does not support calls. Please try a current version of Chrome, Safari, Edge or Firefox."; return; }
    set("connecting", "Connecting. Your browser may ask to use the microphone.");
    load().then(function(R){
      if (state !== "connecting" || call) return;
      let mine = null;
      const own = function(f){ return function(x){ if (!mine || mine === call) f(x); }; };
      mine = call = new R.RetellClient({ key: L.key }).createWebCall({ agent_id: L.agent, hooks: {
        onStatus: own(function(st){ if (st === "live") live(); }),
        onEnd: own(function(){ finish("Call ended. Thank you for trying it."); }),
        onError: own(fail)
      } });
      if (mine.ready && mine.ready.catch) mine.ready.catch(function(){});
    }).catch(fail);
  });
  mute.addEventListener("click", function(){
    if (!call) return; muted = !muted; muted ? call.mute() : call.unmute();
    mute.textContent = muted ? "Unmute" : "Mute"; mute.setAttribute("aria-pressed", String(muted));
  });
  addEventListener("pagehide", function(){ finish(""); });
}

function priceBlock(s, idx){
  return C.sizes.map(function(z, i){
    const amt = s.month ? s.month[i] : s.setup[i];
    return '<div class="' + (i === idx ? "on" : "") + '"><h3>' + esc(z.name) + '</h3><p class="mut small" style="margin-top:4px">' + esc(z.desc) + '</p><p class="amt">' + money(amt) + '<span class="per">' + (s.month ? "a month" : "one-off") + '</span></p><p class="set"><i></i>' + (s.month ? esc(s.setup[i]) + " setup, one-off" : "Words, design and build included") + "</p></div>";
  }).join("");
}

const sm = $("svc");
if (sm && SID) {
  const s = svc(SID), i = C.services.indexOf(s), nx = C.services[(i + 1) % C.services.length], D = s.demo ? DEMOS[s.demo] : null;
  document.title = s.name + " | " + C.brand + ", " + C.area;
  sm.innerHTML =
    '<section class="sec s-hero" data-tone="light"><div class="wrap s-grid"><div><span class="s-name"><i></i>' + esc(s.name) + "</span><h1>" + esc(s.headline) + '</h1><p class="lede">' + esc(s.intro) + '</p><p class="s-price"><b>' + esc(from(s)) + "</b>" + (s.month ? ", plus a one-off setup" : "") + '</p><div class="row" style="margin-top:34px"><a class="btn" href="' + ROOT + 'book.html?service=' + s.id + '">Book a consultation</a><a class="txt" href="#prices">See prices by size</a></div></div><div class="scene"><canvas id="scv" role="img" aria-label="Animated dots forming the ' + esc(s.short) + ' symbol"></canvas></div></div></section>' +
    '<section class="sec" data-tone="dark"><div class="wrap inc"><div><h2>What you get</h2><div class="fit"><b>Made for</b>' + esc(s.fit) + "</div></div><ul>" + s.includes.map(function(x){ return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div></section>" +
    (D ? '<section class="sec" data-tone="light"><div class="wrap demo"><div class="phone"><div class="scr"><div class="top"><b>' + esc(D.name) + "</b><span>" + esc(D.meta) + '</span></div><div class="msgs" aria-live="polite"></div></div></div><div><h2>' + esc(D.title) + '</h2><p class="lede" style="margin-top:22px">' + esc(D.sub) + '</p><ol class="demo-steps">' + D.steps.map(function(x){ return "<li>" + esc(x) + "</li>"; }).join("") + '</ol><div class="row" style="margin-top:26px"><button class="btn line" type="button" id="replay">Play again</button></div><p class="demo-note">Demo. The business and customer are fictional, not clients.</p></div></div>' + liveBlock(s.live) + "</section>" : "") +
    '<section class="sec" data-tone="' + (D ? "dark" : "light") + '"><div class="wrap"><h2>How it works</h2><ol class="steps" style="--n:4">' + s.steps.map(function(x){ return "<li><b>" + esc(x[0]) + "</b><span>" + esc(x[1]) + "</span></li>"; }).join("") + "</ol></div></section>" +
    '<section class="sec" id="prices" data-tone="' + (D ? "light" : "dark") + '"><div class="wrap"><div class="svc-head" style="margin-bottom:0"><h2>Priced by the size<br>of your business</h2></div><div class="prices">' + priceBlock(s, -1) + '</div><p class="mut small" style="margin-top:22px;max-width:80ch">' + esc(s.note) + " " + esc(C.pricingNote) + "</p></div></section>" +
    '<section class="sec" data-tone="' + (D ? "light" : "dark") + '" style="padding-top:0"><div class="wrap faq"><h2>Questions</h2><div>' + s.faq.map(function(q){ return "<details><summary>" + esc(q[0]) + "</summary><p>" + esc(q[1]) + "</p></details>"; }).join("") + "</div></div></section>" +
    '<section data-tone="dark"><div class="wrap"><a class="next" href="' + nx.file + '" style="' + svcDot(nx) + '"><span>Next service</span><h2><i></i>' + esc(nx.name) + "</h2></a></div></section>";
  shapeScene($("scv"), s.id);
  setTone();
  if (D) { const play = runDemo(sm.querySelector(".phone"), D); $("replay").addEventListener("click", play); }
  if (s.live && s.live.on) runLive(s.live);
}

// ---------- Pricing page ----------
const pt = $("ptable");
if (pt) {
  pt.innerHTML = "<thead><tr><th>Service</th>" + C.sizes.map(function(z){ return "<th>" + esc(z.name) + '<span class="mut small" style="display:block;font-weight:400">' + esc(z.desc) + "</span></th>"; }).join("") + "</tr></thead><tbody>" +
    C.services.map(function(s){ return '<tr><th scope="row"><a href="' + link(s) + '" style="' + svcDot(s) + '"><i></i>' + esc(s.name) + '</a><p class="note">' + esc(s.note) + "</p></th>" + C.sizes.map(function(z, i){ return '<td data-l="' + esc(z.name) + '"><span class="amt">' + money(s.month ? s.month[i] : s.setup[i]) + "</span><small>" + (s.month ? "a month, plus " + esc(s.setup[i]) + " setup" : "one-off project") + "</small></td>"; }).join("") + "</tr>"; }).join("") + "</tbody>";
  $("pnote").textContent = C.pricingNote;
}

// ---------- Founder details from CONFIG ----------
$$("[data-c]").forEach(function(el){ const v = { founder: C.founder, email: C.email, phone: C.phone }[el.dataset.c]; if (v) el.textContent = v; });
$$("[data-photo]").forEach(function(img){ if (!C.founderPhoto) { img.remove(); return; } img.src = ROOT + "assets/" + C.founderPhoto; img.alt = C.founder + ", founder of " + C.brand; });

// ---------- Booking page: Cal.com calendar embedded on the page ----------
const ce = $("calembed");
if (ce && C.bookingUrl) {
  const calLink = C.bookingUrl.replace(/^https?:\/\/cal\.com\//, "");
  const want = svc(new URLSearchParams(location.search).get("service") || "");
  $("callink").href = C.bookingUrl;
  (function (W, A, L) { const p = function (a, ar) { a.q.push(ar); }; const d = W.document; W.Cal = W.Cal || function () { const cal = W.Cal, ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }, ns = ar[1]; api.q = api.q || []; if (typeof ns === "string") { cal.ns[ns] = cal.ns[ns] || api; p(cal.ns[ns], ar); p(cal, ["initNamespace", ns]); } else p(cal, ar); return; } p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
  Cal("init", "consult", { origin: "https://cal.com" });
  const cfg = { layout: "month_view", theme: "dark" };
  if (want) cfg.notes = "Interested in " + want.name + ". ";
  Cal.ns.consult("inline", { elementOrSelector: "#calembed", calLink: calLink, config: cfg });
  Cal.ns.consult("ui", { theme: "dark", hideEventTypeDetails: true, layout: "month_view" });
}

// ---------- See it on your business (booking page) ----------
const out = $("out");
if (out) {
  const KW = function(w, n){ return [new RegExp("(^|[^a-z])(" + w + ")s?(?![a-z])", "i"), n]; };
  const TOWNS = ["Guildford", "Cobham", "Esher", "Weybridge", "Woking", "Epsom", "Reigate", "Redhill", "Dorking", "Farnham", "Godalming", "Haslemere", "Leatherhead", "Oxshott", "Walton-on-Thames", "Walton", "Camberley", "Virginia Water", "Egham", "Ashtead", "Banstead", "Caterham", "Oxted", "Cranleigh", "Chertsey", "Staines", "Sunbury", "Claygate", "Hersham", "West Byfleet", "Byfleet", "Ripley", "Bagshot", "Ascot", "Windsor", "Kingston", "Surbiton", "Richmond", "Wimbledon", "Sevenoaks", "Horsham", "Crawley", "Fleet"];
  const SECT = [
    { chip: "Restaurant", name: "restaurant", town: "Cobham", keys: [KW("restaurant|bistro|brasserie|trattoria|osteria|steakhouse|gastropub|eatery|fine dining|dining|tasting menu|supper club", 3), KW("cafe|café|coffee shop|wine bar|cocktail bar|pub|bar|grill|kitchen|bakery", 1)],
      gap: "Calls ring out during service, and booking questions sent late at night wait until the next day.", start: ["phone", "visibility"],
      lines: { phone: ["Answers every call during service and after hours, and books tables into your reservation system.", "a table for four on Saturday booked at 9.47pm, with a dietary note added."], chat: ["Answers menu, allergen and private-dining questions on your website and WhatsApp in seconds.", "a private-dining enquiry for twelve logged with date, budget and contact."], visibility: ["Works to get you named when people ask ChatGPT where to eat in {town}.", "monthly checks on questions like \"best restaurant for a birthday dinner in {town}\"."], websites: ["A site that sells the experience and leads to one button: book a table.", "menus you can update yourself, fast to load on a phone."], ads: ["Campaigns for new menus, events and quieter weeknights, each leading to a booking.", "a midweek tasting-menu campaign for people living near {town}."] } },
    { chip: "Pilates studio", name: "fitness studio", town: "Guildford", keys: [KW("pilates|reformer|yoga|barre|gym|fitness|personal trainer|personal training|spin|hiit|crossfit|boxing", 3), KW("studio|class", 0.5)],
      gap: "Calls go unanswered during classes, and trial enquiries cool off before anyone replies.", start: ["chat", "phone"],
      lines: { phone: ["Answers calls while you teach, books intro sessions and handles class changes.", "a cancellation moved to Thursday's 6.30pm class without anyone leaving the studio floor."], chat: ["Replies to website and WhatsApp enquiries in seconds and books intro classes.", "a 6am message answered and booked into Saturday's beginners' class."], visibility: ["Works to get you named when people ask ChatGPT for the best studio in {town}.", "monthly checks on questions like \"beginner reformer Pilates in {town}\"."], websites: ["Timetable, intro offer and booking, clear on a phone.", "an intro-offer page that leads straight to booking a first class."], ads: ["Intro-offer campaigns for people living or working near {town}.", "every enquiry from an ad sent straight into your CRM."] } },
    { chip: "Estate agent", name: "estate agency", town: "Weybridge", keys: [KW("estate agent|estate agency|lettings|letting agent|property|realtor", 3), KW("agent|agency|homes", 0.5)],
      gap: "Valuation and viewing calls arrive in the evening and at weekends, when the office is closed.", start: ["phone", "chat"],
      lines: { phone: ["Answers valuation and viewing calls day or night and books them into your diary.", "a Sunday-evening valuation request booked for Tuesday morning."], chat: ["Qualifies buyer, seller and tenant enquiries and logs each one in your CRM.", "a buyer's budget, mortgage position and chain recorded before you call back."], visibility: ["Works to get you named when sellers ask ChatGPT which agent to use in {town}.", "monthly checks on questions like \"best estate agent to sell my house in {town}\"."], websites: ["A site that wins instructions, with valuation requests front and centre.", "area guides that answer what sellers in {town} actually ask."], ads: ["Valuation campaigns aimed at homeowners around {town}.", "every valuation request sent straight to your diary and CRM."] } },
    { chip: "Interior designer", name: "interior design studio", town: "Esher", keys: [KW("interior|interior design|interior designer|fit-out|fit out|architect|architecture|renovation|refurbishment|kitchen design|bespoke kitchen|joinery|design studio|garden design", 3), KW("design|designer|kitchens", 1)],
      gap: "Enquiries arrive while you are on site, and budget questions take days to answer.", start: ["visibility", "websites"],
      lines: { phone: ["Takes enquiries while you are on site and books discovery calls.", "a new client booked for a discovery call while you were at a fitting."], chat: ["Answers questions on budget, process and timelines, and books consultations.", "an enquiry qualified by budget and start date before your first call."], visibility: ["Works to get you named when people ask ChatGPT for the best designer near {town}.", "monthly checks on questions like \"interior designer for a period home near {town}\"."], websites: ["A portfolio that tells the story of each project and leads to an enquiry.", "project pages showing the brief, the work and the finished rooms, in your own photos."], ads: ["Campaigns showing your work to homeowners planning a renovation.", "stories from your own projects, shown to homeowners near {town}."] } },
    { chip: "Luxury retail", name: "boutique", town: "Guildford", keys: [KW("boutique|jeweller|jewellery|jeweler|fashion|clothing|menswear|womenswear|bridal|luxury retail|retail|gallery|florist|homeware", 3), KW("shop|store", 0.5)],
      gap: "Calls about stock and private appointments are missed while staff look after customers in store.", start: ["chat", "ads"],
      lines: { phone: ["Answers calls about stock, opening hours and private appointments.", "a private styling appointment booked for Saturday morning."], chat: ["Handles product questions and books private shopping appointments.", "a question about a size answered and a visit booked to try it on."], visibility: ["Works to get you named when people ask ChatGPT where to shop for what you sell in {town}.", "monthly checks on questions like \"best independent jeweller in {town}\"."], websites: ["A site that brings your collections to life and brings people in store.", "collection pages that lead to one action: book a visit."], ads: ["Campaigns for new collections, events and seasonal edits.", "a private evening event filled through one clear invitation."] } },
    { chip: "Clinic", name: "clinic", town: "Esher", keys: [KW("aesthetic|aesthetics|skin clinic|clinic|dermal|laser|facial|med spa|medispa|spa|wellness|massage|beauty|cosmetic|dental|dentist|physio|physiotherapy|private clinic", 3)],
      gap: "Consultation enquiries come in out of hours, and treatment questions wait until the next clinic day.", start: ["chat", "visibility"],
      lines: { phone: ["Books consultations and answers general questions out of hours, passing anything medical to you.", "a consultation booked at 8.15pm, with the caller's questions logged for you."], chat: ["Answers common questions and books consultations on your website and WhatsApp.", "a first-time client booked for a consultation, with their questions noted."], visibility: ["Works to get you named when people ask ChatGPT for the best clinic in {town}.", "monthly checks on questions like \"best skin clinic near {town}\"."], websites: ["Clear treatments, prices and consultation booking.", "treatment pages written to stay within the advertising rules."], ads: ["Campaigns that stay within the advertising rules for your treatments.", "consultation campaigns only for treatments that can be advertised to the public."] } },
    { chip: "Barber or salon", name: "barbershop", town: "Woking", keys: [KW("barber|barbershop|barber shop|hair salon|hairdresser|hair|salon|stylist|colourist|nail|brow|lash|groomer|dog groom|grooming", 3)],
      gap: "The phone goes unanswered while you are with a client, and nobody can book after you close.", start: ["phone", "visibility"],
      lines: { phone: ["Answers calls while you are with a client and after closing, and books into your existing diary.", "a Saturday 10am appointment booked at 8pm on Thursday, after you had closed."], chat: ["Replies to website and WhatsApp messages in seconds and books appointments.", "an appointment booked from a WhatsApp message."], visibility: ["Works to get you named when people ask ChatGPT for the best in {town}.", "monthly checks on questions like \"best barber for a skin fade in {town}\"."], websites: ["A simple, fast site with prices, team and a book-now button.", "your prices and booking link two taps from your Google listing."], ads: ["Local campaigns for quieter days and new customers.", "a midweek offer for people living near {town}."] } }
  ];
  const GEN = { name: "business", gap: "Calls and messages that arrive while you are busy or closed often go unanswered, and those customers book elsewhere.", start: ["phone", "chat"],
    lines: { phone: ["Answers every inbound call, day or night, and books customers in.", "a call at 7.40pm answered and booked, with a summary sent to you."], chat: ["Replies to website and WhatsApp enquiries in seconds and follows them up.", "a Sunday enquiry answered straight away and logged in your CRM."], visibility: ["Works to get you named when people ask ChatGPT for the best in {town}.", "checked every month against 10 agreed questions, with screenshots."], websites: ["A site that tells your story and leads to one clear action.", "fast on a phone, with booking or enquiry one tap away."], ads: ["Campaigns that bring new customers to one clear offer.", "every enquiry from an ad sent straight to your CRM."] } };
  const tp = function(t){ return t.toLowerCase().replace(/[-\s]+/g, "[-\\s]+"); };
  const findTown = function(q){
    const by = TOWNS.slice().sort(function(a, b){ return b.length - a.length; });
    for (let i = 0; i < by.length; i++) if (new RegExp("(^|[^a-z])" + tp(by[i]) + "(?![a-z])", "i").test(q)) return { town: by[i], rest: q.replace(new RegExp(tp(by[i]), "i"), " ") };
    const m = q.match(/\b(?:in|near|around)\s+([A-Za-z][A-Za-z' .-]{1,40})$/i);
    return m ? { town: m[1].trim().replace(/\b\w/g, function(c){ return c.toUpperCase(); }), rest: q.slice(0, m.index) } : { town: "", rest: q };
  };
  const clean = function(s){ s = s.replace(/\s+/g, " ").replace(/[.,!?]+/g, " ").trim().replace(/\s*\b(in|near|around|at|based in)\s*$/i, "").trim(); for (let k = 0; k < 3; k++) s = s.replace(/^(i run|we run|i own|we own|i have|we have|we are|i am|i'm|we're|my|our|a|an|the)\s+/i, ""); return s.trim(); };
  const pick = function(q){ let best = -1, top = 0; SECT.forEach(function(s, i){ let sc = 0; s.keys.forEach(function(k){ if (k[0].test(q)) sc += k[1]; }); if (sc > top) { top = sc; best = i; } }); return best; };
  const label = function(rest, fb){ if (!rest || rest.split(" ").length > 5) return fb; rest = rest.replace(/(er|ent|ant|io|on|ic|ist)s$/i, "$1"); return /^(Pilates|Italian|French|Japanese|Indian|Thai|Chinese|Greek|Spanish|Mexican|Turkish|Lebanese|British|English|Korean|Persian)\b/.test(rest) ? rest : rest.charAt(0).toLowerCase() + rest.slice(1); };
  const show = function(sect, town, name){
    const t = town || "your area", art = /^[aeiou]/i.test(name) ? "an " : "a ", fill = function(x){ return esc(x.replace(/\{town\}/g, t)); };
    const order = sect.start.concat(C.services.map(function(s){ return s.id; }).filter(function(id){ return sect.start.indexOf(id) < 0; }));
    out.innerHTML = "<h3>For " + art + esc(name) + (town ? " in " + esc(town) : "") + '</h3><p class="gap">' + fill(sect.gap) + "</p>" +
      order.map(function(id){ const s = svc(id), L = sect.lines[id]; return '<div class="oc" style="' + svcDot(s) + '"><b><i></i>' + esc(s.short) + (sect.start.indexOf(id) >= 0 ? "" : "") + "</b><span>" + fill(L[0]) + "<small>For example, " + fill(L[1]) + "</small>" + (sect.start.indexOf(id) >= 0 ? "<em>Where we would start</em>" : "") + "</span></div>"; }).join("") +
      '<p class="mut small" style="margin-top:18px">Illustrative examples, not results or a quote.</p>';
  };
  $("chips").innerHTML = SECT.map(function(s, i){ return '<button type="button" data-i="' + i + '" aria-pressed="false">' + esc(s.chip) + "</button>"; }).join("");
  const press = function(i){ $$("#chips button").forEach(function(b){ b.setAttribute("aria-pressed", +b.dataset.i === i); }); };
  $$("#chips button").forEach(function(b){ b.addEventListener("click", function(){ const i = +b.dataset.i, s = SECT[i]; press(i); $("tq").value = s.chip + " in " + s.town; show(s, s.town, s.name); }); });
  $("tf").addEventListener("submit", function(e){ e.preventDefault(); const q = $("tq").value.trim(); if (!q) return $("tq").focus(); const fo = findTown(q), rest = clean(fo.rest), i = pick(rest || q); press(i); if (i >= 0) show(SECT[i], fo.town, label(rest, SECT[i].name)); else show(GEN, fo.town, label(rest, "business")); });
  show(SECT[1], "Guildford", "Pilates studio"); press(1);
}

// ---------- Footer wordmark drawn in dots, ending in a full stop in the page's colour ----------
const wm = $("wm");
if (wm) {
  let P = [], rad = 2, mx = -999, my = -999;
  const st = canvasScene(wm, {
    threshold: 0.3,
    build: function(st){
      const W2 = st.W, H2 = st.H, off = document.createElement("canvas"); off.width = Math.ceil(W2); off.height = Math.ceil(H2);
      const o = off.getContext("2d"); let fs = H2 * 1.12;
      const set = function(){ o.font = "650 " + fs + "px 'Schibsted Grotesk', system-ui, sans-serif"; if ("letterSpacing" in o) o.letterSpacing = (-0.05 * fs) + "px"; };
      set(); const tw = o.measureText(C.brand).width; if (tw > W2 * 0.88) { fs *= W2 * 0.88 / tw; set(); }
      o.fillText(C.brand, 0, H2 * 0.88);
      const data = o.getImageData(0, 0, off.width, off.height).data, step = Math.max(4, Math.round(H2 / 34));
      const add = function(x, y, d, a){ P.push({ x: x, y: y, a: a, sx: x + (Math.random() - 0.5) * 160, sy: H2 + 30 + Math.random() * 120, d: d }); };
      P = []; let maxX = 0;
      for (let y = 0; y < off.height; y += step) for (let x = 0; x < off.width; x += step) if (data[(y * off.width + x) * 4 + 3] > 128) { add(x, y, x / W2 * 0.7 + Math.random() * 0.15, false); if (x > maxX) maxX = x; }
      const n = 3, cx = maxX + step * (n + 1.5), cy = H2 * 0.88 - step * n;
      for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) if (Math.hypot(i, j) <= n + 0.35) add(cx + i * step, cy + j * step, 0.85 + Math.random() * 0.1, true);
      rad = step * 0.34;
    },
    draw: function(st, now){
      const g = st.g; if (!st.W) return;
      const ink = css(wm, "color"), acc = css(wm, "--c") || colour(wm, "visibility");
      const t = RM ? 1 : (st.seen ? clamp((now - st.born) / 2400) : 0);
      g.clearRect(0, 0, st.W, st.H);
      P.forEach(function(p){
        const e = ease(clamp((t - p.d * 0.6) / 0.4)); let x = p.sx + (p.x - p.sx) * e, y = p.sy + (p.y - p.sy) * e;
        if (mx > -900) { const dx = x - mx, dy = y - my, dd = dx * dx + dy * dy; if (dd < 4900) { const l = Math.sqrt(dd) || 1, k = (1 - dd / 4900) * 12; x += dx / l * k; y += dy / l * k; } }
        g.globalAlpha = e; g.fillStyle = p.a ? acc : ink; dot(g, x, y, rad);
      });
      g.globalAlpha = 1;
      return !(t >= 1 && mx < -900);
    }
  });
  if (FINE && !RM) { wm.parentNode.addEventListener("pointermove", function(e){ const r = wm.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; st.wake(); }); wm.parentNode.addEventListener("pointerleave", function(){ mx = my = -999; st.wake(); }); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(st.rebuild);
}
})();
