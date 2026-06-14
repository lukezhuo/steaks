import Image from "next/image";
import CutExplorer from "@/components/CutExplorer";
import { CUTS, SOURCES } from "@/lib/cuts";

export default function Home() {
  return (
    <>
      <section className="hero">
        <Image src="/images/hero-beef-cuts.png" alt="An overhead arrangement of sliced ribeye, tenderloin, and brisket" fill priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow light">The butcher&apos;s field guide</p>
          <h1>Know your cut.<br /><em>Cook it right.</em></h1>
          <p className="hero-deck">From chuck to shank, explore where every cut comes from, what it brings to the table, and how to make it remarkable.</p>
          <a className="button light-button" href="#map">Explore the animal <span>↓</span></a>
        </div>
        <p className="hero-caption">A practical atlas of American beef cuts</p>
      </section>
      <section className="intro" id="map">
        <div><p className="eyebrow">01 — Anatomy</p><h2>It starts with<br /><em>where.</em></h2></div>
        <p>American beef begins with eight large primals. Those become subprimals, then the familiar steaks and roasts at the butcher counter.</p>
      </section>
      <CutExplorer />
      <section className="guide" id="guide">
        <div className="guide-copy">
          <div><p className="eyebrow light">03 — The essential rule</p><h2>Match the heat<br />to the <em>muscle.</em></h2></div>
          <p>Tender cuts thrive with dry, direct heat. Collagen-rich cuts need time, moisture, and lower temperatures. That one idea explains most of beef cookery.</p>
        </div>
        <div className="method-list">
          <div><span>01</span><h3>Hot & fast</h3><p>Ribeye, strip, tenderloin, skirt</p><strong>Grill · Sear · Broil</strong></div>
          <div><span>02</span><h3>Low & slow</h3><p>Brisket, chuck, short ribs, shank</p><strong>Smoke · Braise · Slow roast</strong></div>
          <div><span>03</span><h3>Gentle & precise</h3><p>Round, tri-tip, larger roasts</p><strong>Reverse sear · Low roast</strong></div>
        </div>
        <p className="safety">USDA safety note: whole beef steaks, chops, and roasts should reach at least <strong>145°F</strong> and rest for <strong>3 minutes</strong>. Culinary temperatures shown elsewhere reflect common preference and may be lower.</p>
      </section>
      <section className="sources">
        <p className="eyebrow">Sources & methodology</p>
        <h2>Useful facts,<br /><em>honestly labeled.</em></h2>
        <p>Nutrition varies by grade, trim, and preparation. Values here are rounded reference estimates for a 3 oz cooked serving, informed by USDA entries for comparable cuts.</p>
        <div className="source-list">{SOURCES.map(s => <a href={s.url} target="_blank" rel="noreferrer" key={s.label}><span>{s.label}</span><small>{s.detail}</small><b>↗</b></a>)}</div>
      </section>
    </>
  );
}
