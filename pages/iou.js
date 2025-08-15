import { useEffect, useState } from 'react'
import { ious as seed } from '../lib/data'
import { useFlags } from './useFlags'

export default function IOUs() {
  const flags = useFlags()
  const [list, setList] = useState(seed)
  const [form, setForm] = useState({ from:'', to:'', amount:'', due:'' })

  function sendIOU(e){
    e.preventDefault()
    const n = { id: String(Date.now()), from: form.from, to: form.to, amount: Number(form.amount||0), currency:'ZMW', due: form.due, status:'pending' }
    setList([n, ...list])
    setForm({ from:'', to:'', amount:'', due:'' })
    alert('Demo: IOU created locally.')
  }

  return (
    <div>
      <h1 className="h1">IOUs</h1>
      <div className="grid">
        <div className="card">
          <h3>Create IOU</h3>
          <form onSubmit={sendIOU}>
            <label className="label">From</label>
            <input className="input" value={form.from} onChange={e=>setForm({...form, from:e.target.value})} required />
            <label className="label" style={{marginTop:8}}>To</label>
            <input className="input" value={form.to} onChange={e=>setForm({...form, to:e.target.value})} required />
            <label className="label" style={{marginTop:8}}>Amount (ZMW)</label>
            <input className="input" type="number" value={form.amount} onChange={e=>setForm({...form, amount:e.target.value})} required />
            <label className="label" style={{marginTop:8}}>Due date</label>
            <input className="input" type="date" value={form.due} onChange={e=>setForm({...form, due:e.target.value})} required />
            <div style={{marginTop:12}}><button className="btn" type="submit">Send IOU (demo)</button></div>
          </form>
          <p className="muted" style={{marginTop:8}}>Recipient receives SMS/WhatsApp in production.</p>
        </div>
        <div className="card">
          <h3>Your IOUs</h3>
          <ul className="list">
            {list.map(i => (
              <li key={i.id}>
                <b>{i.from} → {i.to}</b> • {i.amount} {i.currency} • Due {i.due} • <span className="badge">{i.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
