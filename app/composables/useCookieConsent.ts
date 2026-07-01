export function useCookieConsent() {
  const consent = useCookie<'accepted' | 'declined' | null>('nocte-consent', {
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  })

  const showBanner = computed(() => consent.value === null || consent.value === undefined)
  const hasConsent = computed(() => consent.value === 'accepted')

  function accept() {
    consent.value = 'accepted'
  }

  function decline() {
    consent.value = 'declined'
  }

  return { showBanner, hasConsent, accept, decline }
}
