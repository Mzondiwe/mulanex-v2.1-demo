export const DEFAULT_FLAGS = {
  MISSIONS_ENABLED: true,
  PASSPORTS_ENABLED: true,
  BNPL_ENABLED: true,
  LOAN_LINK_ENABLED: true,
  WALLET_ENABLED: true,
  FEED_ENABLED: true,
  MERCHANTS_ENABLED: true,
  REFERRALS_ENABLED: true,
  NOTIFICATIONS_ENABLED: true,
};

const KEY = 'mulanex_flags';

export function loadFlags() {
  if (typeof window === 'undefined') return DEFAULT_FLAGS;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT_FLAGS;
    const val = JSON.parse(raw);
    return { ...DEFAULT_FLAGS, ...val };
  } catch {
    return DEFAULT_FLAGS;
  }
}

export function saveFlags(flags) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEY, JSON.stringify(flags));
}
