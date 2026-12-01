import { Sparkle } from "lucide-react"
import styles from "./BirthdayBackdrop.module.css"

// Place the portraits at different heights as soon as the birthday card opens.
const portraits = [
  { src: "david", lane: "9%", delay: "-12s", tilt: "-6deg" },
  { src: "memory-1", lane: "90%", delay: "-5s", tilt: "5deg" },
  { src: "memory-2", lane: "18%", delay: "-2s", tilt: "4deg" },
  { src: "memory-3", lane: "82%", delay: "-16s", tilt: "-4deg" },
  { src: "memory-4", lane: "35%", delay: "-9s", tilt: "-3deg" },
]

export default function BirthdayBackdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      {portraits.map(({ src, lane, delay, tilt }) => (
        <div key={src} className={styles.portrait}
          style={{ "--lane": lane, "--delay": delay, "--tilt": tilt }}>
          <img src={`/intro/${src}.jpg`} alt="" />
        </div>
      ))}
      {Array.from({ length: 32 }, (_, i) => (
        <Sparkle key={i} className={styles.sparkle} size={8 + (i % 5) * 3}
          style={{
            left: `${(i * 37 + 2) % 100}%`,
            top: `${(i * 23 + 7) % 100}%`,
            color: ["#df96c0", "#e6b450", "#ae99d9"][i % 3],
            animationDelay: `-${(i * 0.7) % 5}s`,
            animationDuration: `${3 + (i % 5) * 0.5}s`,
          }} />
      ))}
    </div>
  )
}
