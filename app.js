const app = document.querySelector("#app");
const params = new URLSearchParams(location.search);
const activeCut = CUTS.find(cut => cut.slug === params.get("cut"));

const primalName = id => PRIMALS.find(p => p.id === id)?.name || id;
const cutUrl = slug => `?cut=${slug}`;
const card = cut => `
  <a class="cut-card" href="${cutUrl(cut.slug)}">
    <div class="cut-card-top">
      <span class="eyebrow">${primalName(cut.primal)}</span>
      <span class="arrow">↗</span>
    </div>
    <h3>${cut.name}</h3>
    <p>${cut.desc}</p>
    <div class="card-meta"><span>${cut.method}</span><span>${cut.calories} cal</span><span>${cut.protein}g protein</span></div>
  </a>`;

function cowMap() {
  return `
    <div class="cow-wrap">
      <svg class="cow" viewBox="0 0 1000 560" role="img" aria-labelledby="cow-title cow-desc">
        <title id="cow-title">Interactive diagram of beef primal cuts</title>
        <desc id="cow-desc">Select a colored region to explore cuts from that part of the cow.</desc>
        <defs>
          <clipPath id="body-clip">
            <path d="M190 126 C250 70 385 64 512 77 C625 41 790 63 862 139 L923 155 L970 221 L931 265 L874 263 C851 296 828 326 816 367 L827 487 L773 487 L750 344 L684 365 L615 364 L592 487 L537 487 L550 346 L397 338 L352 487 L298 487 L309 326 C260 302 224 264 204 218 L153 225 L126 189 L160 147 Z"/>
          </clipPath>
        </defs>
        <g class="cow-base">
          <path d="M190 126 C250 70 385 64 512 77 C625 41 790 63 862 139 L923 155 L970 221 L931 265 L874 263 C851 296 828 326 816 367 L827 487 L773 487 L750 344 L684 365 L615 364 L592 487 L537 487 L550 346 L397 338 L352 487 L298 487 L309 326 C260 302 224 264 204 218 L153 225 L126 189 L160 147 Z"/>
          <path d="M190 139 Q147 104 123 123 Q155 139 164 175" class="tail"/>
          <path d="M915 158 L933 114 L950 164 M928 168 L970 142 L952 187" class="horns"/>
        </g>
        <g clip-path="url(#body-clip)">
          ${PRIMALS.map((p, i) => `
            <a href="#all-cuts" class="primal-region" data-primal="${p.id}" aria-label="Explore ${p.name}">
              <rect x="${p.x * 10}" y="${p.y * 5.6}" width="${p.w * 10}" height="${p.h * 5.6}" class="region r${i}" />
            </a>`).join("")}
        </g>
        <g class="cow-lines">
          <path d="M420 85 V327 M550 74 V346 M690 66 V363 M810 94 V370 M250 294 H815 M430 325 V365 M640 292 V363"/>
        </g>
        ${PRIMALS.slice(0, 8).map(p => `<text x="${(p.x + p.w/2)*10}" y="${(p.y + p.h/2)*5.6}" class="cow-label">${p.name}</text>`).join("")}
      </svg>
      <p class="map-hint"><span></span> Select a primal to filter the field guide</p>
    </div>`;
}

function home() {
  app.innerHTML = `
    <section class="hero">
      <img src="assets/hero-beef-cuts.png" alt="An overhead arrangement of sliced ribeye, tenderloin, and brisket" />
      <div class="hero-shade"></div>
      <div class="hero-copy">
        <p class="eyebrow light">The butcher's field guide</p>
        <h1>Know your cut.<br><em>Cook it right.</em></h1>
        <p class="hero-deck">From chuck to shank, explore where every cut comes from, what it brings to the table, and how to make it remarkable.</p>
        <a class="button light-button" href="#map">Explore the animal <span>↓</span></a>
      </div>
      <p class="hero-caption">A practical atlas of American beef cuts</p>
    </section>

    <section class="intro" id="map">
      <div>
        <p class="eyebrow">01 — Anatomy</p>
        <h2>It starts with<br><em>where.</em></h2>
      </div>
      <p>Every cut carries the story of the muscle it came from. Less-worked muscles tend to be tender; hardworking ones bring deeper flavor and reward time.</p>
    </section>

    <section class="map-section">
      ${cowMap()}
      <div class="primal-key">
        ${PRIMALS.map(p => `<button data-primal="${p.id}"><span>${p.name}</span><small>${p.note}</small></button>`).join("")}
      </div>
    </section>

    <section class="cuts-section" id="all-cuts">
      <div class="section-head">
        <div><p class="eyebrow">02 — The cuts</p><h2>The full<br><em>field guide.</em></h2></div>
        <div class="cut-tools">
          <label class="search"><span>Search</span><input type="search" placeholder="Try “ribeye” or “braise”" /></label>
          <button class="filter-pill active" data-filter="all">All cuts</button>
        </div>
      </div>
      <div class="active-filter" aria-live="polite">Showing all ${CUTS.length} cuts</div>
      <div class="cut-grid">${CUTS.map(card).join("")}</div>
    </section>

    <section class="guide" id="guide">
      <div class="guide-copy">
        <p class="eyebrow light">03 — The essential rule</p>
        <h2>Match the heat<br>to the <em>muscle.</em></h2>
        <p>Tender cuts thrive with dry, direct heat. Collagen-rich cuts need time, moisture, and lower temperatures. That one idea explains most of beef cookery.</p>
      </div>
      <div class="method-list">
        <div><span>01</span><h3>Hot & fast</h3><p>Ribeye, strip, tenderloin, skirt</p><strong>Grill · Sear · Broil</strong></div>
        <div><span>02</span><h3>Low & slow</h3><p>Brisket, chuck, short ribs, shank</p><strong>Smoke · Braise · Slow roast</strong></div>
        <div><span>03</span><h3>Gentle & precise</h3><p>Round, tri-tip, larger roasts</p><strong>Reverse sear · Low roast</strong></div>
      </div>
      <p class="safety">USDA safety note: whole beef steaks, chops, and roasts should reach at least <strong>145°F</strong> and rest for <strong>3 minutes</strong>. Culinary temperatures shown elsewhere reflect common preference and may be lower.</p>
    </section>

    <section class="sources">
      <p class="eyebrow">Sources & methodology</p>
      <h2>Useful facts,<br><em>honestly labeled.</em></h2>
      <p>Nutrition varies by grade, trim, and preparation. Values here are rounded reference estimates for a 3 oz cooked serving, informed by USDA entries for comparable cuts.</p>
      <div class="source-list">${SOURCES.map(s => `<a href="${s.url}" target="_blank" rel="noreferrer"><span>${s.label}</span><small>${s.detail}</small><b>↗</b></a>`).join("")}</div>
    </section>`;

  bindHome();
}

function bindHome() {
  const grid = document.querySelector(".cut-grid");
  const status = document.querySelector(".active-filter");
  const input = document.querySelector("input[type=search]");
  let primal = "all";

  const render = () => {
    const query = input.value.toLowerCase().trim();
    const shown = CUTS.filter(c => (primal === "all" || c.primal === primal) && `${c.name} ${c.method} ${c.desc}`.toLowerCase().includes(query));
    grid.innerHTML = shown.length ? shown.map(card).join("") : `<p class="empty">No cuts found. Try a broader search.</p>`;
    const label = primal === "all" ? "all" : primalName(primal);
    status.textContent = `Showing ${shown.length} ${label === "all" ? "cuts" : `${label} cuts`}`;
  };

  const choose = id => {
    primal = id;
    document.querySelectorAll("[data-primal]").forEach(el => el.classList.toggle("selected", el.dataset.primal === id));
    document.querySelector(".filter-pill").classList.toggle("active", id === "all");
    render();
  };

  document.querySelectorAll("[data-primal]").forEach(el => el.addEventListener("click", e => {
    e.preventDefault(); choose(el.dataset.primal); document.querySelector("#all-cuts").scrollIntoView({behavior:"smooth"});
  }));
  document.querySelector(".filter-pill").addEventListener("click", () => choose("all"));
  input.addEventListener("input", render);
}

function detail(cut) {
  const siblings = CUTS.filter(c => c.primal === cut.primal && c.slug !== cut.slug).slice(0, 3);
  app.innerHTML = `
    <article class="detail">
      <div class="detail-hero">
        <img src="${cut.image}" alt="Cooked ${cut.name}" />
        <div class="detail-overlay"></div>
        <div class="detail-title">
          <a class="back" href="./#all-cuts">← Back to all cuts</a>
          <p class="eyebrow light">${primalName(cut.primal)} primal · also called ${cut.aka}</p>
          <h1>${cut.name}</h1>
          <p>${cut.desc}</p>
        </div>
      </div>
      <div class="detail-body">
        <aside class="at-glance">
          <p class="eyebrow">At a glance</p>
          <dl>
            <div><dt>Best method</dt><dd>${cut.method}</dd></div>
            <div><dt>Cook time</dt><dd>${cut.time}</dd></div>
            <div><dt>Target</dt><dd>${cut.temp}</dd></div>
            <div><dt>Difficulty</dt><dd>${cut.level}</dd></div>
          </dl>
          <p class="temp-note">For safety, USDA recommends 145°F plus a 3-minute rest for whole beef cuts.</p>
        </aside>
        <div class="detail-main">
          <section>
            <p class="eyebrow">Why it works</p>
            <h2>Built for<br><em>${cut.method.toLowerCase()}.</em></h2>
            <p class="large-copy">${cut.why}</p>
          </section>
          <section class="nutrition">
            <div><p class="eyebrow">Nutrition</p><h2>What's<br><em>inside.</em></h2><small>Approximate, per 3 oz cooked serving</small></div>
            <div class="nutrition-grid">
              <div><strong>${cut.calories}</strong><span>Calories</span></div>
              <div><strong>${cut.protein}g</strong><span>Protein</span></div>
              <div><strong>${cut.fat}g</strong><span>Total fat</span></div>
              <div><strong>${cut.satFat}g</strong><span>Saturated fat</span></div>
              <div><strong>${cut.iron}mg</strong><span>Iron</span></div>
            </div>
          </section>
          <section class="method">
            <p class="eyebrow">The method</p>
            <h2>Cook it with<br><em>confidence.</em></h2>
            <ol>${cut.steps.map((step, i) => `<li><span>0${i+1}</span><p>${step}</p></li>`).join("")}</ol>
          </section>
          <section class="pairings">
            <p class="eyebrow">Bring alongside</p>
            <div>${cut.pair.map(item => `<span>${item}</span>`).join("")}</div>
          </section>
        </div>
      </div>
      ${siblings.length ? `<section class="more-cuts"><p class="eyebrow">More from the ${primalName(cut.primal)}</p><h2>Keep exploring.</h2><div class="cut-grid">${siblings.map(card).join("")}</div></section>` : ""}
    </article>`;
  document.title = `${cut.name} — Beef Cuts`;
  scrollTo(0, 0);
}

activeCut ? detail(activeCut) : home();
