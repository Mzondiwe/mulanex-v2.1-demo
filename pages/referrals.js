import { referrals } from '../lib/data'
import { useFlags } from './useFlags'

export default function Referrals(){
  const flags = useFlags()
  if (!flags.REFERRALS_ENABLED) return <p className="warning">This feature (Referrals) is disabled in Settings.</p>
  function copy(){ navigator.clipboard.writeText(referrals.code); alert('Copied: '+referrals.code) }
  return (
    <div>
      <h1 className="h1">Referrals</h1>
      <p>Your code: <b>{referrals.code}</b> <button className="btn" onClick={copy}>Copy</button></p>
      <p>Total referred: <b>{referrals.count}</b></p>
      <ul className="list">
        {referrals.recent.map((n,i)=>(<li key={i}>{n}</li>))}
      </ul>
    </div>
  )
}
