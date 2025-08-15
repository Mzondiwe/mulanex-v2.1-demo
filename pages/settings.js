import { useEffect, useState } from 'react'
import { DEFAULT_FLAGS, loadFlags, saveFlags } from '../lib/flags'

export default function Settings(){
  const [flags, setFlags] = useState(DEFAULT_FLAGS)
  useEffect(()=>{ setFlags(loadFlags()) },[])

  function onChange(key){
    const next = { ...flags, [key]: !flags[key] }
    setFlags(next)
    saveFlags(next)
  }

  const items = [
    ['MISSIONS_ENABLED','MISSIONS ENABLED'],
    ['PASSPORTS_ENABLED','PASSPORTS ENABLED'],
    ['BNPL_ENABLED','BNPL ENABLED'],
    ['LOAN_LINK_ENABLED','LOAN LINK ENABLED'],
    ['WALLET_ENABLED','WALLET ENABLED'],
    ['FEED_ENABLED','FEED ENABLED'],
    ['MERCHANTS_ENABLED','MERCHANTS ENABLED'],
    ['REFERRALS_ENABLED','REFERRALS ENABLED'],
    ['NOTIFICATIONS_ENABLED','NOTIFICATIONS ENABLED'],
  ]

  return (
    <div>
      <h1 className="h1">Settings — Feature Switches</h1>
      <p className="muted">These switches are on by default and saved to your browser for demo/testing.</p>
      <div className="card">
        {items.map(([k,label]) => (
          <div key={k} style={{display:'flex',alignItems:'center',gap:12, margin:'8px 0'}}>
            <input id={k} type="checkbox" checked={!!flags[k]} onChange={()=>onChange(k)} />
            <label htmlFor={k}>{label}</label>
          </div>
        ))}
      </div>
    </div>
  )
}
