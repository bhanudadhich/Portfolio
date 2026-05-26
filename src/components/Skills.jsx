import { useEffect, useRef } from 'react'
import styles from './Skills.module.css'

const skills = [
  { name: 'React', icon: '⚛️', level: 85 },
  { name: 'JavaScript', icon: '𝗝𝗦', level: 88 },
  { name: 'Node.js', icon: '🟢', level: 80 },
  { name: 'Express.js', icon: '🚀', level: 78 },
  { name: 'Java', icon: '☕', level: 82 },
  { name: 'HTML & CSS', icon: '🎨', level: 92 },
  { name: 'Git & GitHub', icon: '🔀', level: 85 },
]

export default function Skills() {
  const ref = useRef(null)
  const barRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ref.current?.classList.add(styles.visible)
          barRefs.current.forEach((bar, i) => {
            if (bar) {
              setTimeout(() => {
                bar.style.width = bar.dataset.level + '%'
              }, 150 + i * 80)
            }
          })
        }
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <p className={styles.label}>Expertise</p>
          <h2 className={styles.heading}>Skills &amp; Technologies</h2>
        </div>

        <div className={styles.grid} ref={ref}>
          {skills.map((skill, i) => (
            <div key={skill.name} className={styles.card} style={{ animationDelay: `${i * 0.07}s` }}>
              <div className={styles.cardTop}>
                <div className={styles.iconWrap}>
                  <span className={styles.icon}>{skill.icon}</span>
                </div>
                <div className={styles.info}>
                  <span className={styles.skillName}>{skill.name}</span>
                  <span className={styles.percent}>{skill.level}%</span>
                </div>
              </div>
              <div className={styles.track}>
                <div
                  className={styles.bar}
                  ref={el => (barRefs.current[i] = el)}
                  data-level={skill.level}
                  style={{ width: 0 }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
