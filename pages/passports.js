import { passports } from '../lib/data'
import { useFlags } from './useFlags'

export default function Passports(){
  const flags = useFlags()
  if (!flags.PASSPORTS_ENABLED) return <p className="warning">This feature (Passports) is disabled in Settings.</p>
  return (
    <div>
      <h1 className="h1">Passports</h1>
      <ul className="list">
        {passports.map((p,i) => (
          <li key={i}>
            <b>{p.level}</b>: Requirements — {p.requirements.join(', ')} — Perks — {p.perks.join(', ')}
          </li>
        ))}
      </ul>
    </div>
  )
}
