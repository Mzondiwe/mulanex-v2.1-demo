import { missions } from '../lib/data'
import { useFlags } from './useFlags'

export default function Missions(){
  const flags = useFlags()
  if (!flags.MISSIONS_ENABLED) return <p className="warning">This feature (Missions) is disabled in Settings.</p>
  return (
    <div>
      <h1 className="h1">Missions</h1>
      <ul className="list">
        {missions.map(m => (
          <li key={m.id}>{m.title} — <b>+{m.xp} XP</b> <span className="badge">{m.status}</span></li>
        ))}
      </ul>
    </div>
  )
}
