import { Heart } from "lucide-react"
import styles from "./Loader.module.css"

const memories = [
  { poster: "/intro/david.jpg", lane: "13%", delay: "0s", tilt: "-6deg" },
  { clip: 1, lane: "78%", delay: "0.75s", tilt: "5deg" },
  { clip: 2, lane: "40%", delay: "1.5s", tilt: "-3deg" },
  { clip: 3, lane: "90%", delay: "2.25s", tilt: "4deg" },
  { clip: 4, lane: "22%", delay: "3s", tilt: "-4deg" },
]

const heartLanes = ["6%", "33%", "57%", "71%", "95%"]

const progressColors = ["#df4479", "#c83d92", "#9454bf"]
const secondsPerHeart = 5

export default function Loader({ onComplete }) {
  return (
    <main className={styles.screen}>
      <div className={styles.stream} aria-hidden="true">
        {memories.map(({ poster, clip, lane, delay, tilt }) => (
          <div key={lane} className={styles.box}
            style={{ "--lane": lane, "--delay": delay, "--tilt": tilt }}>
            {clip ? (
              <>
                <img src={`/intro/memory-${clip}.jpg`} alt="" />
                <video autoPlay muted loop playsInline poster={`/intro/memory-${clip}.jpg`}>
                  <source src={`/intro/memory-${clip}.mp4`} type="video/mp4" />
                </video>
              </>
            ) : <img src={poster} alt="" />}
          </div>
        ))}
        {heartLanes.map((lane, index) => (
          <span key={lane} className={styles.floatingHeart}
            style={{ "--lane": lane, "--delay": `${-3 * index}s`, "--tilt": `${index * 5 - 10}deg` }}>
            <Heart size={16 + (index % 3) * 5} />
          </span>
        ))}
      </div>
      <div className={styles.message} role="status">
        <div className={styles.hearts} aria-hidden="true">
          {progressColors.map((color, index) => (
            <span key={color} className={styles.progressHeart} style={{ color }}>
              <Heart />
              <Heart className={styles.fill}
                style={{
                  animationDuration: `${secondsPerHeart}s`,
                  animationDelay: `${index * secondsPerHeart}s`,
                  animationTimingFunction: `steps(${secondsPerHeart}, end)`,
                }}
                onAnimationEnd={index === progressColors.length - 1 ? onComplete : undefined}
              />
            </span>
          ))}
        </div>
        <p>Loading something special...</p>
        <span aria-hidden="true">🎂　✨　🎁　💖　🎈</span>
      </div>
    </main>
  )
}
