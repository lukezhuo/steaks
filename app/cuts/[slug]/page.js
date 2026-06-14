import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CutCard from "@/components/CutCard";
import { CUTS, primalName, subprimalName } from "@/lib/cuts";

export function generateStaticParams() {
  return CUTS.map(cut => ({ slug: cut.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cut = CUTS.find(item => item.slug === slug);
  return cut ? { title: cut.name, description: cut.desc } : {};
}

export default async function CutPage({ params }) {
  const { slug } = await params;
  const cut = CUTS.find(item => item.slug === slug);
  if (!cut) notFound();
  const siblings = CUTS.filter(item => item.primal === cut.primal && item.slug !== cut.slug).slice(0, 3);

  return (
    <article className="detail">
      <div className="detail-hero">
        <Image src={cut.image} alt={`Cooked ${cut.name}`} fill priority sizes="100vw" />
        <div className="detail-overlay" />
        <div className="detail-title">
          <Link className="back" href="/#all-cuts">← Back to all cuts</Link>
          <p className="eyebrow light">{primalName(cut.primal)} → {subprimalName(cut.subprimal)} · also called {cut.aka}</p>
          <h1>{cut.name}</h1>
          <p>{cut.desc}</p>
        </div>
      </div>
      <div className="detail-body">
        <aside className="at-glance">
          <p className="eyebrow">At a glance</p>
          <dl>
            <div><dt>Primal</dt><dd>{primalName(cut.primal)}</dd></div>
            <div><dt>Subprimal</dt><dd>{subprimalName(cut.subprimal)}</dd></div>
            <div><dt>Best method</dt><dd>{cut.method}</dd></div>
            <div><dt>Cook time</dt><dd>{cut.time}</dd></div>
            <div><dt>Target</dt><dd>{cut.temp}</dd></div>
            <div><dt>Difficulty</dt><dd>{cut.level}</dd></div>
            {cut.synonyms?.length > 0 && <div><dt>Also called</dt><dd>{cut.synonyms.join(", ")}</dd></div>}
          </dl>
          <p className="temp-note">For safety, USDA recommends 145°F plus a 3-minute rest for whole beef cuts.</p>
        </aside>
        <div className="detail-main">
          <section>
            <p className="eyebrow">Why it works</p>
            <h2>Built for<br /><em>{cut.method.toLowerCase()}.</em></h2>
            <p className="large-copy">{cut.why}</p>
          </section>
          <section className="nutrition">
            <div><p className="eyebrow">Nutrition</p><h2>What&apos;s<br /><em>inside.</em></h2><small>Approximate, per 3 oz cooked serving</small></div>
            <div className="nutrition-grid">
              <div><strong>{cut.calories}</strong><span>Calories</span></div>
              <div><strong>{cut.protein}g</strong><span>Protein</span></div>
              <div><strong>{cut.fat}g</strong><span>Total fat</span></div>
              <div><strong>{cut.satFat}g</strong><span>Saturated fat</span></div>
              <div><strong>{cut.iron}mg</strong><span>Iron</span></div>
            </div>
          </section>
          <section className="method">
            <p className="eyebrow">The method</p><h2>Cook it with<br /><em>confidence.</em></h2>
            <ol>{cut.steps.map((step, i) => <li key={step}><span>0{i + 1}</span><p>{step}</p></li>)}</ol>
          </section>
          <section className="method easy-method">
            <p className="eyebrow">Easiest way to cook</p><h2>{cut.easyTitle ?? "Air fryer"}<br /><em>method.</em></h2>
            <ol>{cut.airFryer.map((step, i) => <li key={step}><span>0{i + 1}</span><p>{step}</p></li>)}</ol>
          </section>
          {cut.tenderize?.length > 0 && (
            <section className="tenderize">
              <p className="eyebrow">Before you cook</p><h2>Tenderize<br /><em>it first.</em></h2>
              <ul>{cut.tenderize.map(tip => <li key={tip}><p>{tip}</p></li>)}</ul>
            </section>
          )}
          <section className="pairings">
            <p className="eyebrow">Bring alongside</p><div>{cut.pair.map(item => <span key={item}>{item}</span>)}</div>
          </section>
        </div>
      </div>
      {siblings.length > 0 && <section className="more-cuts"><p className="eyebrow">More from the {primalName(cut.primal)}</p><h2>Keep exploring.</h2><div className="cut-grid">{siblings.map(item => <CutCard cut={item} key={item.slug} />)}</div></section>}
    </article>
  );
}
