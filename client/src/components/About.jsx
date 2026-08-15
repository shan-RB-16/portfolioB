import { useReveal } from "../hooks.js";
import SectionHeading from "./SectionHeading.jsx";

const STACK = [
  "JavaScript (ES6+)",
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "REST APIs",
];

export default function About() {
  const [ref, visible] = useReveal();

  return (
    <section id="about">
      <SectionHeading num="01" title="About" />
      <div ref={ref} className={`about__body reveal${visible ? " is-visible" : ""}`}>
        <p>
          Hi, I'm <strong style={{ color: "var(--lightest-slate)" }}>Darshan</strong> — I like
          building things that work end to end. I'm a full-stack developer
          who's comfortable owning a feature from the database schema all the
          way to the pixel it renders as, and I care about the details that
          separate a working app from a good one.
        </p>
        <p>
          I work primarily in the <strong style={{ color: "var(--lightest-slate)" }}>MERN
          stack</strong> — React on the front end, Node.js and Express for the
          API layer, and MongoDB for data — writing clean, maintainable code
          and keeping an eye on performance and accessibility along the way.
        </p>
        <p>
          Outside of writing code, I'm usually reading through a library's
          source to understand how it actually works, rebuilding a UI I liked
          for practice, or digging into a slow query until it stops being slow.
        </p>

        <ul className="about__stack">
          {STACK.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
