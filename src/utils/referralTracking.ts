const REFERRAL_STORAGE_KEY = 'tracy_referral_code';

export function detectAndStoreReferralCode(): void {
  if (typeof window === 'undefined') return;

  const urlParams = new URLSearchParams(window.location.search);
  const refCode = urlParams.get('ref');

  if (refCode && refCode.trim()) {
    const cleanCode = refCode.trim().toUpperCase();
    localStorage.setItem(REFERRAL_STORAGE_KEY, cleanCode);
    console.log('Referral code stored:', cleanCode);
  }
}

export function getReferralCode(): string | null {
  if (typeof window === 'undefined') return null;

  return localStorage.getItem(REFERRAL_STORAGE_KEY);
}

export function clearReferralCode(): void {
  if (typeof window === 'undefined') return;

  localStorage.removeItem(REFERRAL_STORAGE_KEY);
}

export function hasReferralCode(): boolean {
  return getReferralCode() !== null;
}
