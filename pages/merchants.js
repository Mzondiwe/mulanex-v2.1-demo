import { merchants } from '../lib/data'
import { useFlags } from './useFlags'

export default function Merchants(){
  const flags = useFlags()
  if (!flags.MERCHANTS_ENABLED) return <p className="warning">This feature (Merchants) is disabled in Settings.</p>
  return (
    <div>
      <h1 className="h1">Merchants</h1>
      <ul className="list">
        {merchants.map(m => (<li key={m.id}><b>{m.name}</b> — {m.category} • {m.location}</li>))}
      </ul>
    </div>
  )
}
