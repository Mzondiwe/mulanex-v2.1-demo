import { bnplDeals } from '../lib/data'
import { useFlags } from './useFlags'

export default function BNPL(){
  const flags = useFlags()
  if (!flags.BNPL_ENABLED) return <p className="warning">This feature (BNPL) is disabled in Settings.</p>
  return (
    <div>
      <h1 className="h1">BNPL Deals</h1>
      <ul className="list">
        {bnplDeals.map(d => (
          <li key={d.id}><b>{d.merchant}</b>: {d.item} — {d.term} (APR {d.apr})</li>
        ))}
      </ul>
    </div>
  )
}
