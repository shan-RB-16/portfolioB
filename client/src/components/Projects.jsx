import { useReveal, useApiData } from "../hooks.js";
import { projectsFallback } from "../data/fallback.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Projects() {
  const [ref, visible] = useReveal();
  const [items] = useApiData("/api/projects", projectsFallback);

  return (
    <section id="projects">
      <SectionHeading num="03" title="Projects" />
      <div ref={ref} className={`projects__grid reveal${visible ? " is-visible" : ""}`}>
        {items.map((p) => (
          <article className="project-card" key={p._id}>
            <div className="project-card__top">
              <span className="project-card__icon" aria-hidden="true">◧</span>
              <div className="project-card__links">
                {p.repoUrl && (
                  <a href={p.repoUrl} target="_blank" rel="noreferrer">Code</a>
                )}
                {p.liveUrl && (
                  <a href={p.liveUrl} target="_blank" rel="noreferrer">Live</a>
                )}
              </div>
            </div>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            {p.highlight && <span className="highlight">{p.highlight}</span>}
            <div className="project-card__tags">
              {(p.stack || []).map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
