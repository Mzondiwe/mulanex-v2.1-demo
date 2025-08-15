import { useState } from 'react'
import { notifications as seed } from '../lib/data'
import { useFlags } from './useFlags'

export default function Notifications(){
  const flags = useFlags()
  if (!flags.NOTIFICATIONS_ENABLED) return <p className="warning">This feature (Notifications) is disabled in Settings.</p>
  const [items, setItems] = useState(seed)
  function mark(id){ setItems(items.map(n => n.id===id ? {...n, read:true} : n)) }
  return (
    <div>
      <h1 className="h1">Notifications</h1>
      <ul className="list">
        {items.map(n => (
          <li key={n.id}>
            <span className={n.read ? 'disabled' : ''}><b>{n.date}</b> — {n.text}</span>
            {!n.read && <button className="btn" style={{marginLeft:8}} onClick={()=>mark(n.id)}>Mark read</button>}
          </li>
        ))}
      </ul>
    </div>
  )
}
