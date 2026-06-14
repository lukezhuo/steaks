"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import CutCard from "./CutCard";
import { CUTS, PRIMALS, SUBPRIMALS, primalName, subprimalName } from "@/lib/cuts";

const PRIMAL_DIAGRAMS = {
  chuck: {
    outline:"M70 80 Q220 25 470 45 Q700 45 920 130 L900 420 Q650 470 410 450 Q180 465 70 350 Z",
    regions:[
      { id:"chuck-tender", d:"M70 80 Q220 25 360 43 L350 215 L75 230 Z", x:205, y:135 },
      { id:"chuck-roll", d:"M360 43 Q700 35 920 130 L900 260 L350 215 Z", x:630, y:145 },
      { id:"shoulder-clod", d:"M75 230 L350 215 L900 260 L900 420 Q650 470 410 450 Q180 465 70 350 Z", x:485, y:345 }
    ]
  },
  rib: {
    outline:"M80 70 Q500 20 920 85 L900 425 Q510 470 90 420 Z",
    regions:[
      { id:"ribeye-roll", d:"M80 70 Q500 20 920 85 L910 245 Q500 210 85 235 Z", x:500, y:135 },
      { id:"rib-back-ribs", d:"M85 235 Q500 210 910 245 L900 425 Q510 470 90 420 Z", x:500, y:345 }
    ]
  },
  loin: {
    outline:"M55 95 Q430 25 925 80 L930 410 Q650 470 310 440 L60 375 Z",
    regions:[
      { id:"short-loin", d:"M55 95 Q220 55 360 50 L350 280 L60 260 Z", x:205, y:165 },
      { id:"top-sirloin-butt", d:"M360 50 Q560 35 690 48 L680 285 L350 280 Z", x:515, y:165 },
      { id:"bottom-sirloin", d:"M690 48 Q820 58 925 80 L930 410 Q800 445 680 430 L680 285 Z", x:805, y:235 },
      { id:"tenderloin", d:"M60 260 L350 280 L680 285 L680 430 Q490 465 310 440 L60 375 Z", x:370, y:355 }
    ]
  },
  round: {
    outline:"M85 95 Q340 15 720 65 Q900 95 935 235 L900 420 Q620 480 250 440 L70 350 Z",
    regions:[
      { id:"top-round", d:"M85 95 Q340 15 500 45 L485 235 L75 245 Z", x:275, y:145 },
      { id:"bottom-round", d:"M500 45 Q780 55 900 150 L925 275 L635 285 L485 235 Z", x:700, y:165 },
      { id:"eye-round", d:"M75 245 L485 235 L635 285 L520 355 L95 350 Z", x:330, y:300 },
      { id:"round-knuckle", d:"M95 350 L520 355 L635 285 L925 275 L900 420 Q620 480 250 440 L70 350 Z", x:655, y:390 }
    ]
  },
  brisket: {
    outline:"M65 150 Q330 40 720 80 Q900 105 935 255 L850 420 Q500 475 145 405 L55 290 Z",
    regions:[{ id:"whole-brisket", d:"M65 150 Q330 40 720 80 Q900 105 935 255 L850 420 Q500 475 145 405 L55 290 Z", x:500, y:265 }]
  },
  plate: {
    outline:"M60 90 Q500 30 930 90 L900 410 Q510 475 80 405 Z",
    regions:[
      { id:"plate-short-ribs", d:"M60 90 Q330 45 565 55 L555 285 L70 275 Z", x:305, y:170 },
      { id:"hanging-tender", d:"M565 55 Q790 55 930 90 L915 275 L555 285 Z", x:745, y:170 },
      { id:"plate-skirt", d:"M70 275 L555 285 L915 275 L900 410 Q510 475 80 405 Z", x:500, y:365 }
    ]
  },
  flank: {
    outline:"M60 100 Q450 25 925 95 L900 410 Q520 475 80 400 Z",
    regions:[{ id:"flank", d:"M60 100 Q450 25 925 95 L900 410 Q520 475 80 400 Z", x:500, y:260 }]
  },
  shank: {
    outline:"M220 45 L780 45 L720 455 Q500 490 280 455 Z",
    regions:[
      { id:"fore-shank", d:"M220 45 L500 45 L500 475 Q385 475 280 455 Z", x:365, y:245 },
      { id:"hind-shank", d:"M500 45 L780 45 L720 455 Q615 475 500 475 Z", x:635, y:245 }
    ]
  }
};

function SubprimalPreview({ primal, item }) {
  const diagram = PRIMAL_DIAGRAMS[primal];
  const region = diagram?.regions.find(candidate => candidate.id === item.id);
  const firstCut = CUTS.find(cut => cut.subprimal === item.id);
  if (!diagram || !region) return null;
  const content = (
    <>
      <svg viewBox="0 0 1000 500" aria-hidden="true">
        <path className="mini-primal" d={diagram.outline} />
        <path className="mini-subprimal" d={region.d} />
        <path className="mini-outline" d={diagram.outline} />
      </svg>
      <span>{item.name}</span>
    </>
  );
  return firstCut
    ? <Link className="subprimal-preview" href={`/cuts/${firstCut.slug}`}>{content}</Link>
    : <div className="subprimal-preview">{content}</div>;
}

function CowMap({ onChoose, selected }) {
  const [hovered, setHovered] = useState(null);
  const regions = [
    { key:"chuck", id:"chuck", d:"M345 250 C430 205 535 196 650 208 L650 555 L555 565 L475 600 L385 540 C350 460 337 350 345 250 Z" },
    { key:"rib", id:"rib", d:"M650 208 C715 202 770 205 825 213 L825 555 L650 555 Z" },
    { key:"short-loin", id:"loin", d:"M825 213 C880 205 935 202 985 208 L985 555 L825 555 Z" },
    { key:"sirloin", id:"loin", d:"M985 208 C1040 202 1095 205 1145 218 L1145 555 L985 555 Z" },
    { key:"round", id:"round", d:"M1145 218 C1240 220 1330 245 1400 295 L1408 555 L1328 650 L1145 620 Z" },
    { key:"brisket", id:"brisket", d:"M385 540 L555 565 L610 650 L545 700 L410 660 Z" },
    { key:"fore-shank", id:"shank", d:"M555 565 L650 555 L680 650 L630 895 L535 895 L545 700 L610 650 Z" },
    { key:"plate", id:"plate", d:"M650 555 L985 555 L985 650 C900 675 790 682 680 650 Z" },
    { key:"flank", id:"flank", d:"M985 555 L1145 555 L1190 650 C1115 650 1050 650 985 650 Z" },
    { key:"hind-shank", id:"shank", d:"M1190 650 L1328 650 L1380 895 L1260 895 L1215 735 Z" }
  ];
  const preview = hovered || (selected !== "all" ? selected : null);
  const previewSubprimals = preview ? SUBPRIMALS.filter(item => item.primal === preview) : [];
  const previewCuts = preview ? CUTS.filter(cut => cut.primal === preview) : [];

  return (
    <div className="cow-wrap">
      <div className="diagram-heading">
        <div><p className="eyebrow">American fabrication</p><h3>Beef primal chart</h3></div>
        <p>Interactive side view · Select any section</p>
      </div>
      <div className="cow-stage" onMouseLeave={() => setHovered(null)}>
        <svg className={`cow ${preview ? "has-preview" : ""}`} viewBox="0 0 1536 1024" role="img" aria-labelledby="cow-title cow-desc">
          <title id="cow-title">Interactive diagram of beef primal cuts</title>
          <desc id="cow-desc">Hover over a region for a magnified view, or select it to explore its cuts.</desc>
          <image href="/images/angus-side-profile.png" x="0" y="0" width="1536" height="1024" preserveAspectRatio="xMidYMid meet" />
          <g>
            {regions.map((region, i) => (
              <g key={region.key} className={`primal-region ${selected === region.id ? "selected" : ""} ${preview === region.id ? "previewed" : ""}`}
                onMouseEnter={() => setHovered(region.id)}
                onFocus={() => setHovered(region.id)}
                onBlur={() => setHovered(null)}
                onClick={() => onChoose(region.id)} role="button" tabIndex="0"
                onKeyDown={e => (e.key === "Enter" || e.key === " ") && onChoose(region.id)}
                aria-label={`Explore ${primalName(region.id)}`}>
                <path d={region.d} className={`region r${i}`} />
              </g>
            ))}
          </g>
          <g className="cow-lines">
            <path d="M650 208 V555 M825 213 V555 M985 208 V650 M1145 218 V620 M385 540 C620 550 880 548 1145 555 M555 565 C570 610 590 650 610 650 M680 650 C790 682 900 675 985 650 M1190 650 C1250 665 1290 660 1328 650" />
          </g>
          <g className="cow-labels">
            <text x="500" y="400"><tspan>Chuck</tspan><tspan x="500" dy="28">26%</tspan></text>
            <text x="735" y="390"><tspan>Rib</tspan><tspan x="735" dy="28">9.5%</tspan></text>
            <text x="905" y="380"><tspan>Short loin</tspan><tspan x="905" dy="28">8%</tspan></text>
            <text x="1065" y="390"><tspan>Sirloin</tspan><tspan x="1065" dy="28">9%</tspan></text>
            <text x="1265" y="405"><tspan>Round</tspan><tspan x="1265" dy="28">27%</tspan></text>
            <text x="480" y="620"><tspan>Brisket</tspan><tspan x="480" dy="28">6%</tspan></text>
            <text x="605" y="675"><tspan>Fore shank</tspan><tspan x="605" dy="28">4%</tspan></text>
            <text x="830" y="620"><tspan>Short plate</tspan><tspan x="830" dy="28">5.5%</tspan></text>
            <text x="1060" y="610"><tspan>Flank</tspan><tspan x="1060" dy="28">5%</tspan></text>
          </g>
        </svg>
        {preview && (
          <aside className={`primal-peek ${["round","loin","flank"].includes(preview) ? "peek-left" : ""}`} aria-live="polite">
            <div className={`peek-gallery count-${previewSubprimals.length}`}>
              {previewSubprimals.map(item => <SubprimalPreview primal={preview} item={item} key={item.id} />)}
            </div>
            <div className="peek-copy">
              <p className="eyebrow">Cuts from the primal</p>
              <h4>{primalName(preview)}</h4>
              <div className="peek-subprimals">
                {previewSubprimals.map(item => <span key={item.id}>{item.name}</span>)}
              </div>
              {previewCuts.length > 0 && <div className="peek-cuts">
                {previewCuts.map(cut => <Link href={`/cuts/${cut.slug}`} key={cut.slug}>{cut.name} <b>↗</b></Link>)}
              </div>}
              <button type="button" onClick={() => onChoose(preview)}>Explore all {primalName(preview)} cuts</button>
            </div>
          </aside>
        )}
      </div>
      <div className="map-footer">
        <p className="map-hint"><span /> Select a primal to reveal its subprimals and cuts</p>
        <p className="yield-note">Percentages are approximate carcass yield shares and vary by fabrication method.</p>
      </div>
    </div>
  );
}

function PrimalInteriorMap({ primal, subprimals, selected, onChoose }) {
  const diagram = PRIMAL_DIAGRAMS[primal];
  if (!diagram) return null;
  return (
    <div className="interior-map-wrap" id="primal-detail">
      <div className="interior-heading">
        <div><p className="eyebrow">Subprimal fabrication</p><h3>The shape of the {primalName(primal)}</h3></div>
        <p>Each section shares an edge. No regions overlap.</p>
      </div>
      <div className="primal-shape-stage">
        <svg className={`primal-shape primal-shape-${primal}`} viewBox="0 0 1000 500" role="img" aria-label={`${primalName(primal)} subprimal diagram`}>
          <path className="primal-shape-shadow" d={diagram.outline} />
          {diagram.regions.map((region, index) => {
            const item = subprimals.find(candidate => candidate.id === region.id);
            if (!item) return null;
            const cuts = CUTS.filter(cut => cut.subprimal === item.id);
            return (
              <g key={item.id} className={`subprimal-region sr${index} ${selected === item.id ? "selected" : ""}`}
                onClick={() => onChoose(item.id)} onKeyDown={event => (event.key === "Enter" || event.key === " ") && onChoose(item.id)}
                role="button" tabIndex="0">
                <path d={region.d} />
                <text x={region.x} y={region.y}>
                  <tspan x={region.x}>{item.name}</tspan>
                  <tspan x={region.x} dy="24">{cuts.length ? cuts.map(cut => cut.name).join(" · ") : item.note}</tspan>
                </text>
              </g>
            );
          })}
          <path className="primal-shape-outline" d={diagram.outline} />
        </svg>
      </div>
      <div className="shape-cut-links">
        {subprimals.map(item => {
          const cuts = CUTS.filter(cut => cut.subprimal === item.id);
          return <div key={item.id}><strong>{item.name}</strong>{cuts.map(cut => <Link key={cut.slug} href={`/cuts/${cut.slug}`}>{cut.name} ↗</Link>)}</div>;
        })}
      </div>
    </div>
  );
}

export default function CutExplorer() {
  const [primal, setPrimal] = useState("all");
  const [subprimal, setSubprimal] = useState("all");
  const [query, setQuery] = useState("");
  const shown = useMemo(() => CUTS.filter(cut =>
    (primal === "all" || cut.primal === primal) &&
    (subprimal === "all" || cut.subprimal === subprimal) &&
    `${cut.name} ${cut.aka} ${(cut.synonyms || []).join(" ")} ${cut.method} ${cut.desc} ${subprimalName(cut.subprimal)}`.toLowerCase().includes(query.toLowerCase().trim())
  ), [primal, subprimal, query]);
  const visibleSubprimals = primal === "all" ? [] : SUBPRIMALS.filter(item => item.primal === primal);

  const choose = id => {
    setPrimal(id);
    setSubprimal("all");
    requestAnimationFrame(() => document.querySelector("#primal-detail")?.scrollIntoView({ behavior: "smooth", block: "center" }));
  };

  return (
    <>
      <section className="map-section">
        <CowMap onChoose={choose} selected={primal} />
        <div className="primal-key">
          {PRIMALS.map(p => (
            <button key={p.id} className={primal === p.id ? "selected" : ""} onClick={() => choose(p.id)}>
              <span>{p.name}</span><small>{p.pct}% of carcass · {p.note}</small>
            </button>
          ))}
        </div>
        <div className={`subprimal-panel ${primal === "all" ? "is-intro" : ""}`}>
          <div>
            <p className="eyebrow">{primal === "all" ? "The hierarchy" : `${primalName(primal)} subprimals`}</p>
            <h3>{primal === "all" ? "Primal → subprimal → retail cut" : `Inside the ${primalName(primal)}`}</h3>
            <p>{primal === "all"
              ? "The eight primals are the large first divisions of the carcass. Butchers break those into subprimals, then fabricate the steaks and roasts sold at retail."
              : "Choose a subprimal to narrow the field guide to the steaks and roasts fabricated from it."}</p>
          </div>
          {visibleSubprimals.length > 0 && <div className="subprimal-chips">
            <button className={subprimal === "all" ? "active" : ""} onClick={() => setSubprimal("all")}>All {primalName(primal)}</button>
            {visibleSubprimals.map(item => (
              <button key={item.id} className={subprimal === item.id ? "active" : ""} onClick={() => setSubprimal(item.id)}>
                <span>{item.name}</span><small>{item.note}</small>
              </button>
            ))}
          </div>}
        </div>
        {visibleSubprimals.length > 0 &&
          <PrimalInteriorMap primal={primal} subprimals={visibleSubprimals} selected={subprimal} onChoose={setSubprimal} />}
      </section>
      <section className="cuts-section" id="all-cuts">
        <div className="section-head">
          <div><p className="eyebrow">02 — The cuts</p><h2>The full<br /><em>field guide.</em></h2></div>
          <div className="cut-tools">
            <label className="search"><span>Search</span><input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Try “ribeye” or “braise”" /></label>
            <button className={`filter-pill ${primal === "all" ? "active" : ""}`} onClick={() => { setPrimal("all"); setSubprimal("all"); }}>All cuts</button>
          </div>
        </div>
        <div className="active-filter" aria-live="polite">
          Showing {shown.length} {subprimal !== "all" ? `${subprimalName(subprimal)} cuts` : primal === "all" ? "cuts" : `${primalName(primal)} cuts`}
        </div>
        <div className="cut-grid">
          {shown.length ? shown.map(cut => <CutCard cut={cut} key={cut.slug} />) : <p className="empty">No cuts found. Try a broader search.</p>}
        </div>
      </section>
    </>
  );
}
