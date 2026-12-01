import { ArrowRight, Heart, Sparkle } from "lucide-react"
import styles from "./SpecialDay.module.css"

const colors = ["#ffc8dd", "#ff8db6", "#ffdf9f", "#b8c9ff", "#dbc0ff"]
const particles = Array.from({ length: 78 }, (_, i) => {
  // Offset successive launches around an ellipse, leaving space for the greeting.
  const angle = i * Math.PI * (3 - Math.sqrt(5))
  const x = Math.cos(angle)
  const y = Math.sin(angle)
  return {
    "--start-x": `${x * 12}vw`,
    "--start-y": `${y * 15}vh`,
    "--end-x": `${x * (45 + i % 18)}vw`,
    "--end-y": `${y * (45 + i % 21)}vh`,
    "--turn": `${(i % 2 ? -1 : 1) * (22 + i % 65)}deg`,
    "--duration": `${4 + (i % 9) * 0.26}s`,
    "--delay": `-${(i * 1.37) % 6}s`,
    color: colors[i % colors.length],
  }
})

export default function SpecialDay({ onContinue }) {
  return (
    <main className={styles.stage}>
      <div className={styles.lights} aria-hidden="true">
        <i /><i /><i />
      </div>
      <div className={styles.spray} aria-hidden="true">
        {particles.map((style, i) => {
          const Shape = i % 3 === 0 ? Heart : Sparkle
          return <Shape key={i} className={styles.particle} style={style}
            size={i % 3 === 0 ? 12 + i % 14 : 5 + i % 11} fill="currentColor" />
        })}
      </div>
      <div className={styles.greeting}>
        <div className={styles.ball} aria-hidden="true"><i /></div>
        <h1>Your special day <em>is here.</em></h1>
        <button type="button" onClick={onContinue}>For you <ArrowRight size={19} /></button>
      </div>
    </main>
  )
}
