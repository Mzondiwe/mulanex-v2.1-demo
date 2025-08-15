import Link from 'next/link'
import { ious, rewardsLedger } from '../lib/data'
import { useFlags } from './useFlags'

export default function Home() {
  const flags = useFlags()
  const totalXP = rewardsLedger.reduce((a,b)=>a+(b.xp||0),0)

  return (
    <div>
      <h1 className="h1">Welcome to <span style={{color:'var(--brand)'}}>Mulanex V2.1</span></h1>
      <p className="muted">Your gateway to missions, passports, loans, and more.</p>
      <div className="grid" style={{marginTop:16}}>
        <div className="card">
          <h3>Recent IOUs</h3>
          <ul className="list">
            {ious.map(i => (
              <li key={i.id}>{i.from} → {i.to} • {i.amount} {i.currency} • due {i.due} • <span className="badge">{i.status}</span></li>
            ))}
          </ul>
          <Link className="btn" href="/iou">Open IOUs</Link>
        </div>
        <div className="card">
          <h3>Rewards Wallet</h3>
          <p className="total">{totalXP} XP</p>
          <ul className="list">
            {rewardsLedger.slice(0,3).map(r => (
              <li key={r.id}>{r.reason} — +{r.xp} XP • {r.date}</li>
            ))}
          </ul>
          <Link className="btn" href="/wallet">View Wallet</Link>
        </div>
        <div className="card">
          <h3>Quick Links</h3>
          <div className="grid">
            <Link className="btn" href="/missions">Missions</Link>
            <Link className="btn" href="/passports">Passports</Link>
            <Link className="btn" href="/bnpl">BNPL</Link>
            <Link className="btn" href="/loanlink">LoanLink</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
