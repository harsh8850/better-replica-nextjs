import Link from 'next/link'
import styles from '../styles/Home.module.css'

export default function Header(){
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>Better Replica</div>
        <nav className={styles.nav}>
          <Link href="/">Home</Link>
          <Link href="/about-us">About Us</Link>
          <Link href="/mortgage-calculator?taxes=265&zip=421005">Mortgage Calculator</Link>
          <Link href="/start">Start</Link>
        </nav>
      </div>
    </header>
  )
}
