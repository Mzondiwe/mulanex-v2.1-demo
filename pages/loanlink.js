import { useFlags } from './useFlags'

export default function LoanLink(){
  const flags = useFlags()
  if (!flags.LOAN_LINK_ENABLED) return <p className="warning">This feature (LoanLink) is disabled in Settings.</p>
  function apply(){ alert('Demo: would POST to LendingScape with secure payload.'); }
  return (
    <div>
      <h1 className="h1">LoanLink</h1>
      <div className="card">
        <p className="muted">This demo simulates an instant handoff to the LendingScape backend.</p>
        <p><b>Offer:</b> Working Capital · up to 20,000 ZMW</p>
        <p><b>Basis:</b> Passport level & behavior score.</p>
        <button className="btn" onClick={apply}>Apply (demo)</button>
      </div>
    </div>
  )
}
