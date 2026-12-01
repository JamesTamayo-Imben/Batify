import { useEffect, useState } from 'react'

export const COOKIE_CONSENT_KEY = 'batify:cookie-consent'
export const COOKIE_CONSENT_EVENT = 'batify:cookie-consent-change'
export const COOKIE_SETTINGS_EVENT = 'batify:open-cookie-settings'

export function readCookieConsent() {
  try {
    const choice = window.localStorage.getItem(COOKIE_CONSENT_KEY)
    return choice === 'accepted' || choice === 'rejected' ? choice : null
  } catch (error) {
    console.error('Could not read the cookie preference:', error)
    return null
  }
}

export function saveCookieConsent(choice) {
  if (choice !== 'accepted' && choice !== 'rejected') {
    throw new TypeError('Cookie preference must be accepted or rejected.')
  }

  window.localStorage.setItem(COOKIE_CONSENT_KEY, choice)
  window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT))
}

export function useCookieConsent() {
  const [choice, setChoice] = useState(readCookieConsent)

  useEffect(() => {
    const refresh = () => setChoice(readCookieConsent())
    window.addEventListener(COOKIE_CONSENT_EVENT, refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener(COOKIE_CONSENT_EVENT, refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  return choice
}
