import { rewardsLedger } from '../lib/data'
import { useFlags } from './useFlags'

export default function Wallet(){
  const flags = useFlags()
  if (!flags.WALLET_ENABLED) return <p className="warning">This feature (Wallet) is disabled in Settings.</p>
  const total = rewardsLedger.reduce((a,b)=> a + (b.xp||0), 0)
  return (
    <div>
      <h1 className="h1">Rewards Wallet</h1>
      <p className="total">{total} XP</p>
      <ul className="list">
        {rewardsLedger.map(r => (
          <li key={r.id}>{r.date} — {r.reason} (+{r.xp} XP)</li>
        ))}
      </ul>
    </div>
  )
}
