import { useEffect, useRef, useState } from "react";

// Fades/slides an element in once it scrolls into view.
export function useReveal(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, ...options }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

// Tracks which section id is currently active in the viewport, for the sidebar nav.
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ids]);

  return active;
}

// Fetches JSON from an API path, falling back to local data on failure.
export function useApiData(path, fallback) {
  const [data, setData] = useState(fallback);
  const [source, setSource] = useState("fallback");

  useEffect(() => {
    let cancelled = false;
    fetch(path)
      .then((res) => {
        if (!res.ok) throw new Error("bad response");
        return res.json();
      })
      .then((json) => {
        if (!cancelled && Array.isArray(json) && json.length > 0) {
          setData(json);
          setSource("api");
        }
      })
      .catch(() => {
        // API not running yet — fallback data stays in state.
      });
    return () => {
      cancelled = true;
    };
  }, [path]);

  return [data, source];
}
