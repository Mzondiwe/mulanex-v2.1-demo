import { feedItems } from '../lib/data'
import { useFlags } from './useFlags'

export default function Feed(){
  const flags = useFlags()
  if (!flags.FEED_ENABLED) return <p className="warning">This feature (Feed) is disabled in Settings.</p>
  return (
    <div>
      <h1 className="h1">Activity Feed</h1>
      <ul className="list">
        {feedItems.map(f => (<li key={f.id}><b>{f.date}</b> — {f.text}</li>))}
      </ul>
    </div>
  )
}
