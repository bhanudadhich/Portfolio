import { useEffect, useRef } from 'react'
import styles from './About.module.css'

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add(styles.visible) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className={styles.section}>
      <div className="container">
        <div className={styles.inner} ref={ref}>
          <div className={styles.left}>
            <div className={styles.avatarWrap}>
              <div className={styles.avatar}>
                <span>BD</span>
              </div>
              <div className={styles.ring} />
              <div className={styles.ring2} />
            </div>
          </div>

          <div className={styles.right}>
            <p className={styles.label}>About Me</p>
            <h2 className={styles.heading}>
              Crafting digital<br />
              <span>experiences</span> that matter
            </h2>
            <p className={styles.bio}>
              I&apos;m Bhanu Dadhich, a passionate Full-Stack Developer based in Kota, Rajasthan. I love building
              clean, efficient web applications that solve real-world problems — from interactive frontends with
              React to robust backends with Node.js and Express.
            </p>
            <p className={styles.bio}>
              I enjoy exploring the intersection of AI and web development, creating tools that are not just
              functional but genuinely delightful to use. Currently open to exciting new opportunities.
            </p>

            <div className={styles.stats}>
              {[
                { value: '2+', label: 'Years Coding' },
                { value: '5+', label: 'Projects Built' },
                { value: '8+', label: 'Technologies' },
              ].map(s => (
                <div key={s.label} className={styles.stat}>
                  <span className={styles.statVal}>{s.value}</span>
                  <span className={styles.statLabel}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
