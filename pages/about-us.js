import styles from '../styles/About.module.css'

export default function About(){
  return (
    <div className={styles.aboutWrap}>
      <div className={styles.container}>
        <h1>About Us</h1>
        <p>
          This is a simplified replica of Better.com's About Us page for the assignment. Focused on responsive layout and accessibility.
        </p>
        <section className={styles.mission}>
          <h2>Our mission</h2>
          <p>Make home financing effortless and transparent.</p>
        </section>
      </div>
    </div>
  )
}
