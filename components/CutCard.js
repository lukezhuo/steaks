import Link from "next/link";
import { primalName, subprimalName } from "@/lib/cuts";

export default function CutCard({ cut }) {
  return (
    <Link className="cut-card" href={`/cuts/${cut.slug}`}>
      <div className="cut-card-top">
        <span className="eyebrow">{primalName(cut.primal)} <i>→</i> {subprimalName(cut.subprimal)}</span>
        <span className="arrow">↗</span>
      </div>
      <h3>{cut.name}</h3>
      <p>{cut.desc}</p>
      <div className="card-meta">
        <span>{cut.method}</span><span>{cut.calories} cal</span><span>{cut.protein}g protein</span>
      </div>
    </Link>
  );
}
