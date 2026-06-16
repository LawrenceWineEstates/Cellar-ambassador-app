import React, { useState, useMemo } from "react";
import {
  Check, ChevronRight, ChevronLeft, Lock, ShieldCheck, FileText,
  Banknote, UserRound, ScrollText, Wine, Plus, Minus, X,
  TrendingUp, CircleCheck, ArrowRight, Sparkles, Copy, ExternalLink, ClipboardCheck,
  MapPin, CalendarDays, Grape, Info
} from "lucide-react";

/* ----------------------------------------------------------------------- */
/*  Lawrence Wine Estates — Private Cellar Selections (client-facing)        */
/*  Brand stories + monthly wine selections + order. No commission shown.    */
/* ----------------------------------------------------------------------- */

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500&family=UnifrakturMaguntia&family=Pirata+One&family=Rye&family=Pinyon+Script&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; }

.lwe-root {
  --ink: #0c0b0a;
  --ink-2: #15130f;
  --panel: #1b1814;
  --line: #2e2920;
  --cream: #f3eee2;
  --cream-dim: #b6ad9b;
  --gold: #c2a05e;
  --gold-soft: #d8bc82;
  --wine: #7a2230;
  font-family: 'Jost', sans-serif;
  color: var(--cream);
  background: var(--ink);
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  line-height: 1.55;
}
.lwe-serif { font-family: 'Cormorant Garamond', serif; }
.lwe-track { letter-spacing: 0.42em; text-transform: uppercase; }
.lwe-track-sm { letter-spacing: 0.28em; text-transform: uppercase; }

.lwe-shell { max-width: 1180px; margin: 0 auto; padding: 0 28px; }

/* top bar */
.lwe-top {
  display: flex; align-items: center; justify-content: space-between;
  padding: 22px 28px; border-bottom: 1px solid var(--line);
  position: sticky; top: 0; z-index: 30;
  background: rgba(12,11,10,0.86); backdrop-filter: blur(10px);
}
.lwe-logo { font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: 30px; letter-spacing: 0.16em; }
.lwe-logo small { display:block; font-family:'Jost'; font-size: 8.5px; letter-spacing: 0.5em; color: var(--cream-dim); margin-top: 1px; }
.lwe-top-tag { font-size: 10px; color: var(--cream-dim); }

/* buttons */
.lwe-btn {
  font-family: 'Jost'; font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase;
  padding: 14px 30px; border: 1px solid var(--gold); color: var(--ink);
  background: var(--gold); cursor: pointer; transition: all .25s ease;
  display: inline-flex; align-items: center; gap: 10px;
}
.lwe-btn:hover { background: var(--gold-soft); border-color: var(--gold-soft); }
.lwe-btn:disabled { opacity: .35; cursor: not-allowed; }
.lwe-btn-ghost {
  background: transparent; color: var(--cream); border: 1px solid var(--line);
}
.lwe-btn-ghost:hover { border-color: var(--gold); color: var(--gold-soft); background: transparent; }

/* hero */
.lwe-hero {
  min-height: calc(100vh - 70px); display: flex; flex-direction: column;
  justify-content: center; align-items: center; text-align: center;
  padding: 60px 28px; position: relative; overflow: hidden;
  background:
    radial-gradient(60% 80% at 50% 0%, rgba(122,34,48,0.16), transparent 60%),
    radial-gradient(80% 60% at 50% 120%, rgba(194,160,94,0.10), transparent 60%),
    var(--ink);
}
.lwe-hero h1 { font-family: 'Jost'; font-weight: 300; font-size: clamp(30px, 6vw, 62px); letter-spacing: 0.32em; text-transform: uppercase; }
.lwe-hero .rule { width: 60px; height: 1px; background: var(--gold); margin: 28px 0; }
.lwe-hero p { max-width: 540px; font-family:'Cormorant Garamond'; font-size: 21px; font-weight: 300; color: var(--cream-dim); font-style: italic; }
.lwe-estates { display:flex; flex-wrap:wrap; gap: 26px 40px; justify-content:center; align-items:center; margin: 46px 0; max-width: 820px; }
.lwe-estate { font-family:'Cormorant Garamond'; font-size: 16px; letter-spacing: .14em; color: var(--cream-dim); }
.lwe-brand-logo { margin: 10px 0 12px; }

/* progress rail */
.lwe-rail { display:flex; gap: 0; margin: 36px 0 44px; flex-wrap: wrap; }
.lwe-rail-step { display:flex; align-items:center; gap: 12px; padding-right: 26px; }
.lwe-dot {
  width: 30px; height: 30px; border-radius: 50%; border: 1px solid var(--line);
  display:flex; align-items:center; justify-content:center; font-size: 12px;
  color: var(--cream-dim); flex-shrink: 0; transition: all .3s;
}
.lwe-dot.active { border-color: var(--gold); color: var(--gold); }
.lwe-dot.done { background: var(--gold); border-color: var(--gold); color: var(--ink); }
.lwe-rail-label { font-size: 10px; letter-spacing: .12em; text-transform: uppercase; color: var(--cream-dim); }
.lwe-rail-label.active { color: var(--cream); }

/* cards / panels */
.lwe-section-label { font-size: 10.5px; letter-spacing: .34em; text-transform: uppercase; color: var(--gold); margin-bottom: 14px; display:flex; align-items:center; gap: 9px; }
.lwe-h2 { font-family:'Cormorant Garamond'; font-weight: 500; font-size: 38px; line-height: 1.1; margin-bottom: 10px; }
.lwe-sub { color: var(--cream-dim); font-size: 14px; max-width: 620px; margin-bottom: 30px; }

.lwe-panel { background: var(--panel); border: 1px solid var(--line); padding: 34px; }

.lwe-field { margin-bottom: 20px; }
.lwe-field label { display:block; font-size: 10px; letter-spacing: .2em; text-transform: uppercase; color: var(--cream-dim); margin-bottom: 8px; }
.lwe-input {
  width: 100%; background: var(--ink-2); border: 1px solid var(--line);
  color: var(--cream); padding: 13px 15px; font-family:'Jost'; font-size: 14px;
  transition: border .2s;
}
.lwe-input:focus { outline: none; border-color: var(--gold); }
.lwe-input::placeholder { color: #6a6356; }
.lwe-grid-2 { display:grid; grid-template-columns: 1fr 1fr; gap: 0 22px; }

/* acknowledgment list */
.lwe-terms { background: var(--ink-2); border:1px solid var(--line); padding: 22px 24px; margin-bottom: 26px; max-height: 280px; overflow-y: auto; }
.lwe-term { margin-bottom: 16px; }
.lwe-term:last-child { margin-bottom: 0; }
.lwe-term strong { color: var(--gold-soft); font-weight: 500; }
.lwe-term p { font-size: 13px; color: var(--cream-dim); margin-top: 4px; }

.lwe-check {
  display:flex; gap: 13px; align-items:flex-start; padding: 14px 16px;
  border: 1px solid var(--line); margin-bottom: 10px; cursor: pointer;
  background: var(--ink-2); transition: border .2s;
}
.lwe-check:hover { border-color: #463e2e; }
.lwe-check.on { border-color: var(--gold); }
.lwe-box {
  width: 18px; height: 18px; border: 1px solid var(--cream-dim); flex-shrink:0; margin-top:1px;
  display:flex; align-items:center; justify-content:center; transition: all .2s;
}
.lwe-check.on .lwe-box { background: var(--gold); border-color: var(--gold); }
.lwe-check span { font-size: 13px; line-height: 1.5; }

/* review rows */
.lwe-review-row { display:flex; justify-content:space-between; padding: 13px 0; border-bottom: 1px solid var(--line); font-size: 13px; }
.lwe-review-row span:first-child { color: var(--cream-dim); letter-spacing:.06em; }
.lwe-review-group { margin-bottom: 28px; }
.lwe-review-group h4 { font-size: 10px; letter-spacing:.26em; text-transform:uppercase; color: var(--gold); margin-bottom: 6px; }

/* portal */

.lwe-prod-grid { display:grid; grid-template-columns: repeat(2,1fr); gap: 16px; }
.lwe-prod { border:1px solid var(--line); background: var(--panel); padding: 22px; display:flex; flex-direction:column; transition: border .25s; }
.lwe-prod:hover { border-color: #463e2e; }
.lwe-prod .estate { font-size: 9.5px; letter-spacing:.24em; text-transform:uppercase; color: var(--gold); }
.lwe-prod .name { font-family:'Cormorant Garamond'; font-size: 23px; font-weight:500; margin: 7px 0 2px; line-height:1.12; }
.lwe-prod .meta { font-size: 12px; color: var(--cream-dim); margin-bottom: 16px; }
.lwe-prod .lib { display:inline-block; font-size:8.5px; letter-spacing:.18em; text-transform:uppercase; color: var(--wine); border:1px solid var(--wine); padding: 2px 7px; margin-top: 6px; }
.lwe-prod .foot { margin-top:auto; display:flex; align-items:center; justify-content:space-between; padding-top: 16px; border-top:1px solid var(--line); }
.lwe-price { font-family:'Cormorant Garamond'; font-size: 26px; }
.lwe-price small { font-size: 12px; color: var(--cream-dim); font-family:'Jost'; }

.lwe-qty { display:flex; align-items:center; gap: 0; border:1px solid var(--line); }
.lwe-qty button { background: var(--ink-2); border:none; color: var(--cream); width: 34px; height: 34px; cursor:pointer; display:flex; align-items:center; justify-content:center; }
.lwe-qty button:hover { color: var(--gold); }
.lwe-qty span { width: 38px; text-align:center; font-size: 14px; }
.lwe-add { font-size:10px; letter-spacing:.18em; text-transform:uppercase; background: transparent; border:1px solid var(--gold); color: var(--gold); padding: 9px 16px; cursor:pointer; transition: all .2s; }
.lwe-add:hover { background: var(--gold); color: var(--ink); }

/* cart panel */
.lwe-cart { position: sticky; top: 90px; }
.lwe-cart-line { display:flex; justify-content:space-between; gap: 10px; padding: 11px 0; border-bottom:1px solid var(--line); font-size: 13px; }
.lwe-cart-line .nm { color: var(--cream); }
.lwe-cart-line .q { color: var(--cream-dim); font-size: 11px; }
.lwe-cart-remove { background:none; border:none; color: var(--cream-dim); cursor:pointer; }
.lwe-cart-remove:hover { color: var(--wine); }

.lwe-summary-row { display:flex; justify-content:space-between; font-size: 13px; margin: 9px 0; }

.lwe-footer { border-top:1px solid var(--line); margin-top: 70px; padding: 30px 0; text-align:center; font-size: 11px; color: var(--cream-dim); }

.lwe-filterbar { display:flex; flex-wrap:wrap; gap: 8px; margin-bottom: 26px; }
.lwe-filter {
  font-family:'Jost'; font-size: 10px; letter-spacing:.16em; text-transform:uppercase;
  background: transparent; border:1px solid var(--line); color: var(--cream-dim);
  padding: 9px 16px; cursor:pointer; transition: all .2s;
}
.lwe-filter:hover { border-color: var(--gold); color: var(--cream); }
.lwe-filter.on { background: var(--gold); border-color: var(--gold); color: var(--ink); }
.lwe-stock { font-size: 10px; color: var(--cream-dim); letter-spacing:.06em; margin-top: 4px; }

.estate-link { background:none; border:none; padding:0; cursor:pointer; font: inherit; transition: color .2s; }
.estate-link:hover { color: var(--gold-soft); }

.lwe-about-banner {
  width:100%; display:flex; align-items:center; justify-content:space-between;
  background: linear-gradient(90deg, rgba(194,160,94,0.12), transparent); border:1px solid var(--gold);
  color: var(--cream); padding: 14px 20px; margin-bottom: 22px; cursor:pointer;
  font-size: 12px; letter-spacing:.06em; transition: background .2s;
}
.lwe-about-banner:hover { background: linear-gradient(90deg, rgba(194,160,94,0.2), transparent); }

.lwe-back { background:none; border:none; color: var(--cream-dim); cursor:pointer; display:flex; align-items:center; gap:6px; font-size: 11px; letter-spacing:.14em; text-transform:uppercase; margin-bottom: 28px; transition: color .2s; }
.lwe-back:hover { color: var(--gold); }
.lwe-brand-hero { border-bottom:1px solid var(--line); padding-bottom: 26px; margin-bottom: 28px; }
.lwe-brand-name { font-size: clamp(36px, 6vw, 60px); font-weight:500; line-height:1.02; margin: 8px 0 6px; }
.lwe-brand-sig { color: var(--gold-soft); font-family:'Cormorant Garamond'; font-style: italic; font-size: 19px; }
.lwe-fact-row { display:grid; grid-template-columns: repeat(4,1fr); gap: 14px; margin-bottom: 38px; }
.lwe-fact { display:flex; gap: 11px; align-items:flex-start; background: var(--panel); border:1px solid var(--line); padding: 16px; }
.lwe-fact svg { color: var(--gold); flex-shrink:0; margin-top:2px; }
.lwe-fact span { display:block; font-size: 9px; letter-spacing:.2em; text-transform:uppercase; color: var(--cream-dim); margin-bottom: 4px; }
.lwe-fact div { font-size: 13px; line-height:1.4; }
.lwe-brand-cols { display:grid; grid-template-columns: 1.5fr 1fr; gap: 32px; }
.lwe-brand-body { font-size: 14.5px; line-height: 1.75; color: var(--cream); font-family:'Cormorant Garamond'; font-size: 19px; }
.lwe-points-panel { background: var(--panel); border:1px solid var(--line); padding: 24px; align-self:start; }
.lwe-point { display:flex; gap:10px; align-items:flex-start; margin-bottom: 14px; font-size: 13px; line-height:1.5; }
.lwe-point:last-child { margin-bottom:0; }
.lwe-point svg { color: var(--gold); flex-shrink:0; margin-top:3px; }
.lwe-brand-wines { display:grid; grid-template-columns:1fr 1fr; gap: 10px; }
.lwe-brand-wine { display:flex; justify-content:space-between; align-items:center; gap:12px; border:1px solid var(--line); background: var(--panel); padding: 14px 18px; }
.lwe-bw-name { font-size: 18px; }
.lwe-bw-meta { font-size: 11px; color: var(--cream-dim); margin-top:2px; }
.lwe-bw-price { font-family:'Cormorant Garamond'; font-size: 22px; color: var(--gold-soft); }
@media (max-width: 820px) {
  .lwe-fact-row, .lwe-brand-cols, .lwe-brand-wines { grid-template-columns: 1fr; }
}

.lwe-overlay { position: fixed; inset: 0; background: rgba(6,5,4,0.78); backdrop-filter: blur(4px); z-index: 80; display:flex; align-items:flex-start; justify-content:center; padding: 48px 20px; overflow-y:auto; }
.lwe-modal { background: var(--ink-2); border:1px solid var(--gold); max-width: 620px; width:100%; padding: 38px; position: relative; }
.lwe-modal-x { position:absolute; top:18px; right:18px; background:none; border:none; color: var(--cream-dim); cursor:pointer; }
.lwe-modal-x:hover { color: var(--gold); }
.lwe-order-text {
  width:100%; min-height: 230px; background: var(--ink); border:1px solid var(--line);
  color: var(--cream); font-family: 'Courier New', monospace; font-size: 12.5px; line-height: 1.6;
  padding: 16px; resize: vertical; white-space: pre;
}
.lwe-order-text:focus { outline:none; border-color: var(--gold); }
.lwe-modal-actions { display:flex; gap: 12px; margin-top: 18px; flex-wrap: wrap; }
.lwe-modal-actions > * { flex: 1; justify-content:center; min-width: 200px; text-decoration:none; }

.lwe-toast { position: fixed; bottom: 26px; left: 50%; transform: translateX(-50%); background: var(--gold); color: var(--ink); padding: 13px 26px; font-size: 11px; letter-spacing:.16em; text-transform:uppercase; z-index: 60; display:flex; align-items:center; gap:9px; }

@media (max-width: 820px) {
  .lwe-grid-2, .lwe-prod-grid { grid-template-columns: 1fr; }
  .lwe-portal-cols { grid-template-columns: 1fr !important; }
  .lwe-cart { position: static; }
}
`;

const ESTATES = [
  "Heitz Cellar", "Stony Hill", "Burgess", "Haynes Vineyard",
  "Ink Grade", "Trailside Vineyard", "Château Lascombes",
];


const OFFER_MONTH = "May 2026";

const PRODUCTS = [
  // Burgess Cellars
  { id: "b-sb23", estate: "Burgess", name: "Sauvignon Blanc", region: "Napa Valley AVA", vintage: "2023", price: 65, bottles: 24, library: false },
  { id: "b-prom22", estate: "Burgess", name: "Promiscua Cabernet Sauvignon", region: "Napa Valley AVA", vintage: "2022", price: 125, bottles: 24, library: false },
  { id: "b-qc22", estate: "Burgess", name: "Quartz Creek Vineyard Cabernet Sauvignon", region: "Oak Knoll AVA", vintage: "2022", price: 175, bottles: 12, library: false },
  { id: "b-sor22", estate: "Burgess", name: "Sorenson Cabernet Sauvignon", region: "Napa Valley AVA", vintage: "2022", price: 250, bottles: 24, library: false },
  { id: "b-vs11", estate: "Burgess", name: "Vintage Selection Cabernet Sauvignon", region: "Napa Valley AVA", vintage: "2011", price: 225, bottles: 12, library: true },
  { id: "b-vs10", estate: "Burgess", name: "Vintage Selection Cabernet Sauvignon", region: "Napa Valley AVA", vintage: "2010", price: 235, bottles: 12, library: true },
  { id: "b-vs09", estate: "Burgess", name: "Vintage Selection Cabernet Sauvignon", region: "Napa Valley AVA", vintage: "2009", price: 250, bottles: 12, library: true },
  { id: "b-vs08", estate: "Burgess", name: "Vintage Selection Cabernet Sauvignon", region: "Napa Valley AVA", vintage: "2008", price: 265, bottles: 12, library: true },
  { id: "b-ca21", estate: "Burgess", name: "Clos Abeille Cabernet Sauvignon", region: "St. Helena AVA", vintage: "2021", price: 450, bottles: 12, library: false },
  // Stony Hill
  { id: "s-ch19", estate: "Stony Hill", name: "Estate Chardonnay", region: "Spring Mountain AVA", vintage: "2019", price: 160, bottles: 24, library: false },
  { id: "s-ch15", estate: "Stony Hill", name: "Estate Chardonnay", region: "Spring Mountain AVA", vintage: "2015", price: 195, bottles: 24, library: true },
  { id: "s-cdp22", estate: "Stony Hill", name: "Côtes des Pierres Cabernet Sauvignon", region: "Spring Mountain AVA", vintage: "2022", price: 185, bottles: 12, library: false },
  { id: "s-lf22", estate: "Stony Hill", name: "Linda Falls Vineyard Cabernet Sauvignon", region: "Howell Mountain AVA", vintage: "2022", price: 250, bottles: 24, library: false },
  { id: "s-cr22", estate: "Stony Hill", name: "Côte Rouge Cabernet Sauvignon", region: "Spring Mountain AVA", vintage: "2022", price: 275, bottles: 12, library: false },
  // Heitz Cellar
  { id: "h-nv22", estate: "Heitz Cellar", name: "Cabernet Sauvignon", region: "Napa Valley AVA", vintage: "2022", price: 85, bottles: 36, library: false },
  { id: "h-c91-19", estate: "Heitz Cellar", name: "Lot C-91 Cabernet Sauvignon", region: "Napa Valley AVA", vintage: "2019", price: 120, bottles: 36, library: false },
  { id: "h-lf18", estate: "Heitz Cellar", name: "Linda Falls Vineyard Cabernet Sauvignon", region: "Howell Mountain AVA", vintage: "2018", price: 250, bottles: 36, library: false },
  { id: "h-ts18", estate: "Heitz Cellar", name: "Trailside Vineyard Cabernet Sauvignon", region: "Rutherford AVA", vintage: "2018", price: 200, bottles: 36, library: false },
  { id: "h-mv18", estate: "Heitz Cellar", name: "Martha's Vineyard Cabernet Sauvignon", region: "Oakville AVA", vintage: "2018", price: 350, bottles: 36, library: false },
  { id: "h-mv12", estate: "Heitz Cellar", name: "Martha's Vineyard Cabernet Sauvignon", region: "Oakville AVA", vintage: "2012", price: 493, bottles: 12, library: true },
  { id: "h-mv01", estate: "Heitz Cellar", name: "Martha's Vineyard Cabernet Sauvignon", region: "Oakville AVA", vintage: "2001", price: 802, bottles: 12, library: true },
  { id: "h-ts01", estate: "Heitz Cellar", name: "Trailside Vineyard Cabernet Sauvignon", region: "Rutherford AVA", vintage: "2001", price: 458, bottles: 24, library: true },
  // Haynes Vineyard
  { id: "hv-ch22", estate: "Haynes Vineyard", name: "Forgeron Chardonnay", region: "Coombsville AVA", vintage: "2022", price: 150, bottles: 36, library: false },
  { id: "hv-pn22", estate: "Haynes Vineyard", name: "Forgeron Pinot Noir", region: "Coombsville AVA", vintage: "2022", price: 150, bottles: 36, library: false },
  { id: "hv-sy22", estate: "Haynes Vineyard", name: "Forgeron Syrah", region: "Coombsville AVA", vintage: "2022", price: 175, bottles: 36, library: false },
  { id: "hv-cz22", estate: "Haynes Vineyard", name: "Corazón Chardonnay", region: "Coombsville AVA", vintage: "2022", price: 250, bottles: 36, library: false },
  // Ink Grade
  { id: "ig-sb22", estate: "Ink Grade", name: "Sauvignon Blanc", region: "Napa Valley AVA", vintage: "2022", price: 75, bottles: 36, library: false },
  { id: "ig-cs19", estate: "Ink Grade", name: "Cabernet Sauvignon", region: "Howell Mountain AVA", vintage: "2019", price: 195, bottles: 36, library: false },
  { id: "ig-lc22", estate: "Ink Grade", name: "Lost Clouds Merlot", region: "Howell Mountain AVA", vintage: "2022", price: 200, bottles: 36, library: false },
  { id: "ig-pw22", estate: "Ink Grade", name: "Prophet's Water Cabernet Sauvignon", region: "Howell Mountain AVA", vintage: "2022", price: 225, bottles: 36, library: false },
  // Trailside Vineyard
  { id: "tv-cs22", estate: "Trailside Vineyard", name: "Cabernet Sauvignon", region: "Rutherford AVA", vintage: "2022", price: 225, bottles: 36, library: false },
];

const OFFER_ESTATES = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.estate)))];

const BRANDS = {
  "Heitz Cellar": {
    founded: "1961",
    location: "St. Helena, Napa Valley",
    region: "Oakville · Rutherford · Howell Mountain",
    winemaker: "Brittany Sherwood, Director of Winemaking",
    winemakerBio: "Only the third winemaker in Heitz's history — following founder Joe Heitz and his son David. She has led the cellar since the 2016 vintage, after working alongside David Heitz for six years.",
    history: "Founded in 1961 by Joe and Alice Heitz, the estate helped define Napa's modern era. In 1966 it released Napa's first single-vineyard-designated Cabernet — the legendary Martha's Vineyard — pioneering the idea of terroir in California. The Lawrence family has been steward of the estate since 2018.",
    points: [
      "Creator of Napa's first vineyard-designated Cabernet (Martha's Vineyard, 1966)",
      "Organically farmed, CCOF-certified estate fruit — 100% Napa Valley",
      "Restrained, classic style (no malolactic, minimal oak) built for decades of aging",
      "Iconic library verticals released direct from the cellar",
    ],
    signature: "Martha's Vineyard Cabernet Sauvignon",
  },
  "Stony Hill": {
    founded: "1943 · first Chardonnay 1952",
    location: "Spring Mountain District, St. Helena",
    region: "Spring Mountain District · Howell Mountain",
    winemaker: "Reid Griggs, Winemaker",
    winemakerBio: "Leads winemaking at Stony Hill — and at sister estate Burgess — following the four-decade tenure of the late Mike Chelini, Napa Valley's longest-serving winemaker.",
    history: "Fred and Eleanor McCrea planted Chardonnay on their Spring Mountain property in 1948 and released their first vintage in 1952 — among California's earliest cult wines, sold through Napa's first mailing list. The estate is celebrated for lean, high-elevation, age-worthy whites; its first Cabernet followed in 2009.",
    points: [
      "One of California's original cult Chardonnays — lean, mineral, age-worthy",
      "High-elevation Spring Mountain fruit (800–1,550 ft), volcanic soils over limestone",
      "Decades of restrained, low-oak winemaking",
      "Rare library Chardonnay and mountain Cabernet",
    ],
    signature: "Estate Chardonnay",
  },
  "Burgess": {
    founded: "1972",
    location: "Howell Mountain & Deer Park, Napa Valley",
    region: "Howell Mountain · St. Helena · Oak Knoll",
    winemaker: "Reid Griggs, Winemaker",
    winemakerBio: "Leads winemaking at Burgess alongside Stony Hill, continuing the estate's tradition of mountain-grown, minimal-intervention Cabernet from Howell Mountain's volcanic soils.",
    history: "Founded in 1972 by former Air Force pilot Tom Burgess on the historic Souverain site, Burgess carries more than 150 years of Howell Mountain viticultural heritage first established by Swiss-Italian settlers in the 1870s. The Lawrence family acquired the estate in 2020.",
    points: [
      "Mountain-grown Cabernet from volcanic ash ('tuff') soils on steep slopes",
      "150+ years of hillside heritage on the storied old Souverain estate",
      "At the forefront of Napa's regenerative, minimal-intervention farming",
      "Deep library of structured, age-worthy Vintage Selection Cabernets",
    ],
    signature: "Sorenson Cabernet Sauvignon",
  },
  "Haynes Vineyard": {
    founded: "Vines planted 1967 · estate label 2023",
    location: "Coombsville, Napa Valley",
    region: "Coombsville AVA",
    winemaker: "Matt Taylor, Winemaker",
    winemakerBio: "Sonoma-born, with experience at Eisele Vineyard, Burgundy's Domaine Dujac and Joseph Swan. He works this singular old-vine site in a low-intervention, site-driven style that uses oak sparingly.",
    history: "Planted in 1967 under the guidance of André Tchelistcheff and Louis Martini, Haynes holds the oldest Chardonnay and Pinot Noir vines in Napa Valley. Its fruit went to other wineries for nearly fifty years; the Lawrence family — only the third owner of the land — launched it as a single-estate label in 2023.",
    points: [
      "Oldest Chardonnay and Pinot Noir plantings in Napa Valley (1967)",
      "Cool, fog-swept Coombsville site set in an ancient volcanic caldera",
      "Burgundian-inspired, low-intervention whites and reds",
      "Three expressions — Vigneron (grow), Forgeron (make), Corazón (love)",
    ],
    signature: "Forgeron Chardonnay",
  },
  "Ink Grade": {
    founded: "Vines since 1873 · estate label 2021",
    location: "Howell Mountain, Napa Valley",
    region: "Howell Mountain AVA",
    winemaker: "Matt Taylor, Winemaker",
    winemakerBio: "Sonoma-born, with experience at Eisele Vineyard, Burgundy's Domaine Dujac and Joseph Swan. Known for a precise, site-driven, regenerative approach.",
    history: "Vines were first planted on this rugged Howell Mountain site in 1873 by pioneer Theron Ink. Heitz Cellar acquired the property in 1989; the Lawrence family relaunched it as a standalone estate in 2021. At roughly 220 planted acres it is Napa's largest Demeter-certified biodynamic ranch.",
    points: [
      "Terraced volcanic 'tufa' vineyards up to ~2,200 ft on Howell Mountain",
      "Napa's largest Demeter-certified biodynamic ranch (certified 2023)",
      "A wild 800-acre estate where vines share the land with forest",
      "Bold yet refined mountain Cabernet, Merlot and Sauvignon Blanc",
    ],
    signature: "Prophet's Water Cabernet Sauvignon",
  },
  "Trailside Vineyard": {
    founded: "First release 2022",
    location: "Rutherford, Napa Valley",
    region: "Rutherford AVA",
    winemaker: "Matt Taylor, Winemaker",
    winemakerBio: "Wines are made by Matt Taylor, who also crafts Ink Grade and Haynes. The project was conceived with Domaine Dujac's Jeremy Seysses and Lawrence Wine Estates CEO Carlton McCoy MS, bringing Burgundian technique to Rutherford Cabernet.",
    history: "A pedigreed Rutherford site — once known as Wildwood Ranch and a source for Heitz Cellar and Spring Mountain Cabernet in the 1970s and 80s. Launched as its own label with the 2022 vintage, it honors Napa's classic era while embracing unconventional Burgundian winemaking.",
    points: [
      "Single-vineyard Rutherford Cabernet from a historic site of seven soil types",
      "Burgundian techniques rare in Napa — whole clusters, submerged cap, mixed vessels",
      "A McCoy × Domaine Dujac collaboration",
      "An homage to Napa's classic Cabernets of the 1960s–70s",
    ],
    signature: "Cabernet Sauvignon, Rutherford",
  },
};

const fmt = (n) => "$" + n.toLocaleString("en-US");

// Typographic wordmark treatments evoking each estate's identity.
// To use official logo art instead, add a URL/asset path under ESTATE_LOGO_SRC.
const ESTATE_LOGOS = {
  "Heitz Cellar":       { font: "'UnifrakturMaguntia', serif", transform: "none",      tracking: "0.01em", scale: 1.0,  weight: 400 },
  "Stony Hill":         { font: "'Rye', serif",                transform: "uppercase",  tracking: "0.03em", scale: 0.62, weight: 400 },
  "Burgess":            { font: "'Pirata One', serif",         transform: "uppercase",  tracking: "0.05em", scale: 0.9,  weight: 400 },
  "Haynes Vineyard":    { font: "'Jost', sans-serif",          transform: "uppercase",  tracking: "0.34em", scale: 0.58, weight: 300 },
  "Ink Grade":          { font: "'Cormorant Garamond', serif", transform: "uppercase",  tracking: "0.18em", scale: 0.92, weight: 500 },
  "Trailside Vineyard": { font: "'Pinyon Script', cursive",    transform: "none",       tracking: "0",      scale: 1.1,  weight: 400 },
  "Château Lascombes":  { font: "'Cormorant Garamond', serif", transform: "uppercase",  tracking: "0.16em", scale: 0.92, weight: 500 },
};
const ESTATE_LOGO_SRC = {
  // "Heitz Cellar": "https://your-cdn/heitz-logo.png",  // ← drop official logo art here
};

function EstateLogo({ name, size = 28, color = "var(--cream)" }) {
  const src = ESTATE_LOGO_SRC[name];
  if (src) return <img src={src} alt={name} style={{ height: size * 1.15, maxWidth: "100%", objectFit: "contain", display: "block" }} />;
  const c = ESTATE_LOGOS[name] || { font: "'Cormorant Garamond', serif", transform: "none", tracking: "0.02em", scale: 1, weight: 400 };
  return (
    <span style={{
      fontFamily: c.font, textTransform: c.transform, letterSpacing: c.tracking,
      fontWeight: c.weight, fontSize: size * c.scale, lineHeight: 1.05, color,
      display: "inline-block",
    }}>{name}</span>
  );
}


export default function App() {
  const [view, setView] = useState("welcome"); // welcome | portal
  const [toast, setToast] = useState("");

  const [cart, setCart] = useState({}); // id -> qty
  const [estateFilter, setEstateFilter] = useState("All");
  const [brandView, setBrandView] = useState(null); // estate name when viewing a brand page
  const [showOrder, setShowOrder] = useState(false);
  const [order, setOrder] = useState({ client: "", notes: "" });
  const [copied, setCopied] = useState(false);

  // Public RedChirp order form. ORDER_FIELD_KEY must match the "unique name" of the
  // "Please list your requested wines below" field in the RedChirp form builder.
  const ORDER_FORM_URL = "https://app.redchirp.com/app/forms/e2aa77d7-a93f-42b3-b69d-a0e47c9aef0e";
  const ORDER_FIELD_KEY = "requested_wines";

  const showToast = (m) => { setToast(m); setTimeout(() => setToast(""), 2200); };

  /* ---- cart math ---- */
  const cartItems = useMemo(() =>
    Object.entries(cart).filter(([, q]) => q > 0).map(([id, q]) => ({ ...PRODUCTS.find((p) => p.id === id), qty: q })),
    [cart]);
  const subtotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);

  const setQty = (id, delta) =>
    setCart((c) => {
      const max = PRODUCTS.find((p) => p.id === id).bottles;
      return { ...c, [id]: Math.min(max, Math.max(0, (c[id] || 0) + delta)) };
    });

  const visibleProducts = estateFilter === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.estate === estateFilter);

  const winesText = useMemo(() => {
    const lines = cartItems.map((i) =>
      `${i.qty} × ${i.vintage} ${i.estate} — ${i.name} (${i.region}) @ ${fmt(i.price)}/btl = ${fmt(i.price * i.qty)}`
    );
    return [
      `${OFFER_MONTH} Offering — Requested Wines`,
      "",
      ...lines,
      "",
      `Total: ${cartItems.reduce((s, i) => s + i.qty, 0)} bottles · ${fmt(subtotal)}`,
      ...(order.notes ? ["", `Notes: ${order.notes}`] : []),
    ].join("\n");
  }, [cartItems, subtotal, order.notes]);

  const prefillUrl = `${ORDER_FORM_URL}?${ORDER_FIELD_KEY}=${encodeURIComponent(winesText)}`;

  const copyOrder = async () => {    try {
      await navigator.clipboard.writeText(winesText);
    } catch {
      const ta = document.getElementById("lwe-order-text");
      if (ta) { ta.select(); document.execCommand("copy"); }
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  /* ===================================================================== */
  return (
    <div className="lwe-root">
      <style>{STYLES}</style>

      {/* top bar */}
      <div className="lwe-top">
        <div className="lwe-logo">LWE<small>Lawrence Wine Estates</small></div>
        <div className="lwe-top-tag lwe-track-sm">
          Private Cellar Selections
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {view === "welcome" && (
        <div className="lwe-hero">
          <div className="lwe-section-label" style={{ justifyContent: "center" }}>
            <Sparkles size={13} /> By Invitation Only
          </div>
          <h1>Private Cellar<br />Selections</h1>
          <div className="rule" />
          <p>Current and library vintages offered direct from our cellars — mint-condition wines that have never left the estate, with ex-château provenance you won't find on the secondary market.</p>

          <div className="lwe-estates">
            {ESTATES.map((e) => <EstateLogo key={e} name={e} size={20} color="var(--cream-dim)" />)}
          </div>

          <button className="lwe-btn" style={{ marginTop: 40 }} onClick={() => setView("portal")}>
            View the Collection <ChevronRight size={15} />
          </button>
          <p style={{ fontSize: 11, fontStyle: "normal", fontFamily: "Jost", color: "var(--cream-dim)", marginTop: 22, letterSpacing: ".06em" }}>
            A curated monthly offering · {PRODUCTS.length} selections this release
          </p>
        </div>
      )}

      {/* ---------------------------------------------------------------- */}
      {view === "portal" && !brandView && (
        <div className="lwe-shell" style={{ paddingTop: 44, paddingBottom: 40 }}>
          <button className="lwe-back" onClick={() => setView("welcome")}><ChevronLeft size={16} /> Home</button>
          <div className="lwe-section-label"><Wine size={13} /> {OFFER_MONTH} Release</div>
          <h2 className="lwe-h2 lwe-serif">{OFFER_MONTH} Curated Selections</h2>
          <p className="lwe-sub">Current and library vintages, direct from our cellars — {PRODUCTS.length} selections this month across our estates. Explore each estate's story, then choose the wines for your cellar.</p>

          {/* estate filter */}
          <div className="lwe-filterbar">
            {OFFER_ESTATES.map((e) => (
              <button key={e} className={`lwe-filter ${estateFilter === e ? "on" : ""}`} onClick={() => setEstateFilter(e)}>
                {e}
              </button>
            ))}
          </div>

          {estateFilter !== "All" && BRANDS[estateFilter] && (
            <button className="lwe-about-banner" onClick={() => setBrandView(estateFilter)}>
              <span><Info size={14} style={{ verticalAlign: "-2px", marginRight: 8 }} />About {estateFilter} — history, terroir &amp; winemaker</span>
              <ChevronRight size={16} />
            </button>
          )}

          <div className="lwe-portal-cols" style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 22 }}>
            {/* products */}
            <div className="lwe-prod-grid">
              {visibleProducts.map((p) => {
                const inCart = cart[p.id] || 0;
                const soldOut = inCart >= p.bottles;
                return (
                  <div className="lwe-prod" key={p.id}>
                    <button className="estate estate-link" onClick={() => setBrandView(p.estate)}>{p.estate} <Info size={11} style={{ verticalAlign: "-1px" }} /></button>
                    <div className="name lwe-serif">{p.vintage} {p.name}</div>
                    <div className="meta">{p.region}</div>
                    {p.library && <div className="lib">Library Release</div>}
                    <div className="foot">
                      <div>
                        <div className="lwe-price">{fmt(p.price)} <small>/ btl</small></div>
                        <div className="lwe-stock">{p.bottles - inCart} of {p.bottles} available</div>
                      </div>
                      {inCart > 0 ? (
                        <div className="lwe-qty">
                          <button onClick={() => setQty(p.id, -1)}><Minus size={14} /></button>
                          <span>{inCart}</span>
                          <button onClick={() => setQty(p.id, 1)} disabled={soldOut}><Plus size={14} /></button>
                        </div>
                      ) : (
                        <button className="lwe-add" onClick={() => { setQty(p.id, 1); showToast("Added to order"); }}>
                          <Plus size={12} style={{ verticalAlign: "-2px" }} /> Add
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* selections cart */}
            <div className="lwe-cart">
              <div className="lwe-panel" style={{ padding: 24 }}>
                <div className="lwe-section-label" style={{ marginBottom: 16 }}><Wine size={13} /> Your Selections</div>
                {cartItems.length === 0 ? (
                  <p style={{ color: "var(--cream-dim)", fontSize: 13 }}>No bottles selected yet. Add wines to build your order.</p>
                ) : (
                  <>
                    {cartItems.map((i) => (
                      <div className="lwe-cart-line" key={i.id}>
                        <div>
                          <div className="nm">{i.name}</div>
                          <div className="q">{i.estate} · {i.qty} × {fmt(i.price)}</div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span>{fmt(i.price * i.qty)}</span>
                          <button className="lwe-cart-remove" onClick={() => setCart((c) => ({ ...c, [i.id]: 0 }))}><X size={14} /></button>
                        </div>
                      </div>
                    ))}
                    <div className="lwe-summary-row" style={{ marginTop: 16 }}>
                      <span style={{ color: "var(--cream-dim)" }}>Bottles</span>
                      <span>{cartItems.reduce((s, i) => s + i.qty, 0)}</span>
                    </div>
                    <div className="lwe-summary-row">
                      <span style={{ color: "var(--cream-dim)" }}>Order Total</span>
                      <span style={{ color: "var(--gold-soft)", fontSize: 18 }}>{fmt(subtotal)}</span>
                    </div>

                    <button className="lwe-btn" style={{ width: "100%", justifyContent: "center", marginTop: 18 }} onClick={() => setShowOrder(true)}>
                      Review &amp; Complete Order <ArrowRight size={14} />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="lwe-footer">
            Every wine offered direct from our cellars with ex-château provenance. · Lawrence Wine Estates
          </div>
        </div>
      )}

      {/* ---------------------------------------------------------------- */}
      {view === "portal" && brandView && BRANDS[brandView] && (() => {
        const b = BRANDS[brandView];
        const wines = PRODUCTS.filter((p) => p.estate === brandView);
        return (
          <div className="lwe-shell" style={{ paddingTop: 36, paddingBottom: 60 }}>
            <button className="lwe-back" onClick={() => setBrandView(null)}>
              <ChevronLeft size={16} /> Back to selections
            </button>

            <div className="lwe-brand-hero">
              <div className="lwe-section-label"><Grape size={13} /> Lawrence Wine Estates</div>
              <div className="lwe-brand-logo"><EstateLogo name={brandView} size={64} color="var(--cream)" /></div>
              <p className="lwe-brand-sig">Signature: {b.signature}</p>
            </div>

            <div className="lwe-fact-row">
              <div className="lwe-fact"><CalendarDays size={15} /><div><span>Established</span>{b.founded}</div></div>
              <div className="lwe-fact"><MapPin size={15} /><div><span>Location</span>{b.location}</div></div>
              <div className="lwe-fact"><Grape size={15} /><div><span>Appellations</span>{b.region}</div></div>
              <div className="lwe-fact"><UserRound size={15} /><div><span>Winemaker</span>{b.winemaker}</div></div>
            </div>

            <div className="lwe-brand-cols">
              <div>
                <div className="lwe-section-label"><ScrollText size={13} /> The Estate</div>
                <p className="lwe-brand-body">{b.history}</p>

                <div className="lwe-section-label" style={{ marginTop: 30 }}><UserRound size={13} /> Winemaking</div>
                <p className="lwe-brand-body">{b.winemakerBio}</p>
              </div>

              <div className="lwe-points-panel">
                <div className="lwe-section-label"><Sparkles size={13} /> Selling Points</div>
                {b.points.map((pt, i) => (
                  <div className="lwe-point" key={i}><Check size={14} /> <span>{pt}</span></div>
                ))}
              </div>
            </div>

            <div className="lwe-section-label" style={{ marginTop: 40 }}><Wine size={13} /> {brandView} in the {OFFER_MONTH} Offer</div>
            <div className="lwe-brand-wines">
              {wines.map((w) => (
                <div className="lwe-brand-wine" key={w.id}>
                  <div>
                    <div className="lwe-bw-name lwe-serif">{w.vintage} {w.name}</div>
                    <div className="lwe-bw-meta">{w.region}{w.library ? " · Library Release" : ""}</div>
                  </div>
                  <div className="lwe-bw-price">{fmt(w.price)}</div>
                </div>
              ))}
            </div>

            <button className="lwe-btn" style={{ marginTop: 28 }} onClick={() => { setEstateFilter(brandView); setBrandView(null); }}>
              Shop {brandView} <ArrowRight size={15} />
            </button>
          </div>
        );
      })()}

      {/* order handoff modal */}
      {showOrder && (
        <div className="lwe-overlay" onClick={() => setShowOrder(false)}>
          <div className="lwe-modal" onClick={(e) => e.stopPropagation()}>
            <button className="lwe-modal-x" onClick={() => setShowOrder(false)}><X size={18} /></button>
            <div className="lwe-section-label"><ClipboardCheck size={13} /> Complete Your Order</div>
            <h3 className="lwe-serif" style={{ fontSize: 28, marginBottom: 6 }}>Review &amp; submit your selections</h3>
            <p style={{ color: "var(--cream-dim)", fontSize: 13, marginBottom: 22 }}>
              Review your selections below, then open the secure order form to complete your order. You'll add your contact and delivery details on the form itself.
            </p>

            <div className="lwe-field"><label>Notes (optional — included with the wine list)</label><input className="lwe-input" value={order.notes} onChange={(e) => setOrder({ ...order, notes: e.target.value })} placeholder="Shipping, timing, special requests…" /></div>

            <label style={{ display: "block", fontSize: 10, letterSpacing: ".2em", textTransform: "uppercase", color: "var(--cream-dim)", margin: "6px 0 8px" }}>Requested Wines</label>
            <textarea id="lwe-order-text" className="lwe-order-text" readOnly value={winesText} onFocus={(e) => e.target.select()} />

            <div className="lwe-modal-actions">
              <button className="lwe-btn lwe-btn-ghost" onClick={copyOrder}>
                {copied ? <><Check size={15} /> Copied</> : <><Copy size={15} /> Copy Wine List</>}
              </button>
              <a className="lwe-btn" href={prefillUrl} target="_blank" rel="noopener noreferrer" onClick={() => showToast("Opening the secure order form")}>
                Open Secure Order Form <ExternalLink size={14} />
              </a>
            </div>
            <p style={{ fontSize: 11, color: "var(--cream-dim)", marginTop: 16, lineHeight: 1.5 }}>
              <Lock size={11} style={{ verticalAlign: "-1px", marginRight: 5 }} />
              Opening the form pre-fills your selections into the "Please list your requested wines below" field. Add your contact and delivery details directly in the secure form. If the field is empty when it opens, use Copy Wine List above and paste it in.
            </p>
          </div>
        </div>
      )}

      {toast && <div className="lwe-toast"><Check size={13} /> {toast}</div>}
    </div>
  );
}
