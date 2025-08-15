import '../styles/globals.css'
import Link from 'next/link'

export default function App({ Component, pageProps }) {
  return (
    <>
      <nav className="nav">
        <Link href="/">MulaNEX</Link>
        <Link href="/iou">IOUs</Link>
        <Link href="/missions">Missions</Link>
        <Link href="/passports">Passports</Link>
        <Link href="/bnpl">BNPL</Link>
        <Link href="/loanlink">LoanLink</Link>
        <Link href="/wallet">Wallet</Link>
        <Link href="/feed">Feed</Link>
        <Link href="/merchants">Merchants</Link>
        <Link href="/referrals">Referrals</Link>
        <Link href="/notifications">Notifications</Link>
        <Link href="/settings">Settings</Link>
      </nav>
      <div className="container">
        <Component {...pageProps} />
        <div className="footer">© 2025 MulaNEX · Demo UI</div>
      </div>
    </>
  )
}
