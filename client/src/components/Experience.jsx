import { useState } from "react";
import { useReveal, useApiData } from "../hooks.js";
import { experienceFallback } from "../data/fallback.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Experience() {
  const [ref, visible] = useReveal();
  const [items] = useApiData("/api/experience", experienceFallback);
  const [activeIdx, setActiveIdx] = useState(0);
  const current = items[activeIdx] || items[0];

  return (
    <section id="experience">
      <SectionHeading num="02" title="Experience" />
      <div ref={ref} className={`exp reveal${visible ? " is-visible" : ""}`}>
        <div className="exp__tabs" role="tablist" aria-label="Job history">
          {items.map((item, idx) => (
            <button
              key={item._id}
              role="tab"
              aria-selected={idx === activeIdx}
              className={idx === activeIdx ? "is-active" : ""}
              onClick={() => setActiveIdx(idx)}
            >
              {item.company}
            </button>
          ))}
        </div>

        {current && (
          <div className="exp__panel" role="tabpanel">
            <h3>
              {current.role} ·{" "}
              {current.companyUrl ? (
                <a href={current.companyUrl} target="_blank" rel="noreferrer">
                  {current.company}
                </a>
              ) : (
                current.company
              )}
            </h3>
            <span className="range">{current.range}</span>
            <ul>
              {(current.bullets || []).map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
            <div className="tags">
              {(current.stack || []).map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
