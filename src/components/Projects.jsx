import { useEffect, useRef } from "react";
import styles from "./Project.module.css";

const projects = [
  {
    id: 1,
    title: "AI Interview Agent",
    description:
      "An intelligent interview preparation platform powered by AI. Practice real interview questions, get instant feedback, and improve your performance with adaptive questioning technology.",
    tags: ["React", "AI", "Node.js", "Express"],
    link: "https://three-interview-iq.onrender.com/",
    featured: true,
    emoji: "🤖",
  },
  {
    id: 2,
    title: "Library Management System",
    description:
      "A comprehensive Java-based library management application supporting book cataloging, member management, issue/return tracking, fine calculations, and search functionality.",
    tags: ["Java", "OOP", "Data Structures", "JDBC"],
    link: null,
    featured: false,
    emoji: "📚",
  },
];

export default function Projects() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) ref.current?.classList.add(styles.visible);
      },
      { threshold: 0.15 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <p className={styles.label}>Portfolio</p>
          <h2 className={styles.heading}>Featured Projects</h2>
          <p className={styles.sub}>A selection of things I&apos;ve built</p>
        </div>

        <div className={styles.grid} ref={ref}>
          {projects.map((p, i) => (
            <div
              key={p.id}
              className={`${styles.card} ${p.featured ? styles.featured : ""}`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              {p.featured && (
                <div className={styles.featuredBadge}>Featured</div>
              )}

              <div className={styles.cardEmoji}>{p.emoji}</div>

              <h3 className={styles.cardTitle}>{p.title}</h3>
              <p className={styles.cardDesc}>{p.description}</p>

              <div className={styles.tags}>
                {p.tags.map((t) => (
                  <span key={t} className={styles.tag}>
                    {t}
                  </span>
                ))}
              </div>

              <div className={styles.cardFooter}>
                {p.link ? (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.viewBtn}
                  >
                    View Live
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                    </svg>
                  </a>
                ) : (
                  <span className={styles.noLink}>Source on request</span>
                )}
              </div>

              <div className={styles.cardGlow} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
