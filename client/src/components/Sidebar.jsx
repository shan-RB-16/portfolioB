import { useActiveSection } from "../hooks.js";

const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "writing", label: "Writing" },
];

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Darshan-RB" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/darshan-rb-345220251/" },
  { label: "Discord", href: "https://discord.com/users/801773878216359937" },
];

export default function Sidebar() {
  const active = useActiveSection(NAV.map((n) => n.id));

  return (
    <aside className="sidebar">
      <div className="sidebar__top">
        <a href="#top" className="name-link">
          <h1 className="sidebar__name">Darshan RB</h1>
        </a>
        <h2 className="sidebar__role">Full-Stack Developer</h2>
        <p className="sidebar__desc">
          I build accessible, reliable full-stack products for the web,
          end to end with the MERN stack.
        </p>

        <nav aria-label="Primary">
          <ul className="sidebar__nav">
            {NAV.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={active === item.id ? "is-active" : ""}>
                  <span className="bar" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="sidebar__bottom">
        <div className="sidebar__email">
          <a href="mailto:shanworks16@gmail.com">shanworks16@gmail.com</a>
        </div>
        <div className="sidebar__socials">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
