import { useState, useEffect } from 'react'

export default function MortgageCalculator({initial}){
  const [price, setPrice] = useState(initial?.price || 300000)
  const [down, setDown] = useState(initial?.down || 60000)
  const [rate, setRate] = useState(initial?.rate || 6.5)
  const [term, setTerm] = useState(initial?.term || 30)
  const [taxes, setTaxes] = useState(initial?.taxes || 265)
  const [monthly, setMonthly] = useState(0)

  useEffect(()=>{
    const principal = price - down
    const monthlyRate = rate / 100 / 12
    const n = term * 12
    let m = 0
    if (monthlyRate === 0) m = principal / n
    else m = (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -n))
    const taxPerMonth = (taxes / 12)
    setMonthly(Math.max(0, m + taxPerMonth))
  }, [price, down, rate, term, taxes])

  return (
    <div style={{maxWidth:900, margin:'0 auto'}}>
      <div style={{display:'grid', gap:'1rem'}}>
        <div>
          <label>Home price</label>
          <input type="number" value={price} onChange={e=>setPrice(Number(e.target.value))} />
        </div>
        <div>
          <label>Down payment</label>
          <input type="number" value={down} onChange={e=>setDown(Number(e.target.value))} />
        </div>
        <div>
          <label>Interest rate (annual %)</label>
          <input type="number" value={rate} step="0.01" onChange={e=>setRate(Number(e.target.value))} />
        </div>
        <div>
          <label>Term (years)</label>
          <select value={term} onChange={e=>setTerm(Number(e.target.value))}>
            <option value={15}>15</option>
            <option value={20}>20</option>
            <option value={25}>25</option>
            <option value={30}>30</option>
          </select>
        </div>
        <div>
          <label>Annual taxes ($)</label>
          <input type="number" value={taxes} onChange={e=>setTaxes(Number(e.target.value))} />
        </div>
        <div style={{padding:'1rem', border:'1px solid #eee', borderRadius:8}}>
          <h3>Estimated monthly payment</h3>
          <div style={{fontSize:24, fontWeight:700}}>${monthly.toFixed(2)}</div>
        </div>
      </div>
    </div>
  )
}
