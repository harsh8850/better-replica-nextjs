import { useRouter } from 'next/router'
import MortgageCalculator from '../components/MortgageCalculator'
import styles from '../styles/Calculator.module.css'

export default function Calculator(){
  const router = useRouter()
  const { taxes, zip } = router.query
  const initial = {
    taxes: taxes ? Number(taxes) : 265,
    zip: zip || ''
  }
  return (
    <div className={styles.wrap}>
      <div className={styles.container}>
        <h1>Mortgage Calculator</h1>
        <p>Estimate payments using our calculator. Pre-filled taxes: {initial.taxes} | Zip: {initial.zip}</p>
        <MortgageCalculator initial={initial} />
      </div>
    </div>
  )
}
