import styles from '../styles/Home.module.css'

export default function Home(){
  return (
    <div className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.heroInner}>
          <h1>Buy a home with confidence</h1>
          <p>Simple, modern mortgage experience — replica for assignment.</p>
          <div className={styles.ctas}>
            <a href="/start" className={styles.btn}>Get Started</a>
            <a href="/mortgage-calculator?taxes=265&zip=421005" className={styles.ghost}>Calculator</a>
          </div>
        </div>
        <img src="/placeholder-hero.svg" alt="hero" className={styles.heroImage} />
      </div>
    </div>
  )
}
