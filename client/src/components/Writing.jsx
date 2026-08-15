import { useReveal, useApiData } from "../hooks.js";
import { postsFallback } from "../data/fallback.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Writing() {
  const [ref, visible] = useReveal();
  const [items] = useApiData("/api/posts", postsFallback);

  return (
    <section id="writing">
      <SectionHeading num="04" title="Writing" />
      <div ref={ref} className={`writing__list reveal${visible ? " is-visible" : ""}`}>
        {items.map((post) => (
          <a
            key={post._id}
            className="writing__item"
            href={post.url || "#"}
            target={post.url ? "_blank" : undefined}
            rel="noreferrer"
          >
            <span className="year">{post.year}</span>
            <h3>{post.title}</h3>
            <span className="arrow" aria-hidden="true">→</span>
          </a>
        ))}
      </div>
    </section>
  );
}
