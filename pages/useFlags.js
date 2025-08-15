import { useEffect, useState } from 'react'
import { DEFAULT_FLAGS, loadFlags } from '../lib/flags'

export function useFlags() {
  const [flags, setFlags] = useState(DEFAULT_FLAGS)
  useEffect(() => { setFlags(loadFlags()) }, [])
  return flags
}

export function Disabled({ name }) {
  return <p className="warning">This feature ({name}) is disabled in Settings.</p>
}
