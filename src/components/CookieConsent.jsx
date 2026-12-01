import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  COOKIE_SETTINGS_EVENT,
  saveCookieConsent,
  useCookieConsent,
} from '../lib/cookieConsent'

export default function CookieConsent() {
  const choice = useCookieConsent()
  const location = useLocation()
  const navigate = useNavigate()
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [error, setError] = useState('')
  const consentRequired = Boolean(location.state?.consentRequired)
  const showBanner = choice === null || settingsOpen

  useEffect(() => {
    const openSettings = () => {
      setError('')
      setSettingsOpen(true)
    }
    window.addEventListener(COOKIE_SETTINGS_EVENT, openSettings)
    return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, openSettings)
  }, [])

  function choose(nextChoice) {
    try {
      saveCookieConsent(nextChoice)
      setSettingsOpen(false)
      setError('')
      if (nextChoice === 'rejected') navigate('/', { replace: true, state: null })
      else if (consentRequired) navigate('/', { replace: true, state: null })
    } catch (saveError) {
      console.error('Could not save the cookie preference:', saveError)
      setError('Your choice could not be saved. Check your browser storage settings and try again.')
    }
  }

  function closeSettings() {
    setSettingsOpen(false)
    if (choice === null) {
      setError('Choose Allow or Reject to continue.')
    }
  }

  return (
    <>
      {consentRequired && choice === 'rejected' && !showBanner && (
        <aside role="status" className="fixed inset-x-3 bottom-[calc(4.9rem+env(safe-area-inset-bottom))] z-50 mx-auto max-w-2xl rounded-xl border-2 border-ink bg-sun p-4 shadow-sticker md:inset-x-auto md:bottom-4 md:right-4">
          You rejected cookies. Page creation is unavailable; use Cookie settings to change your choice.
        </aside>
      )}
      {showBanner && (
        <div className="fixed inset-x-0 bottom-0 z-[60] border-t-2 border-ink bg-paper p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-sticker md:inset-x-auto md:bottom-4 md:right-4 md:max-w-xl md:rounded-2xl md:border-2 md:p-5">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-xl font-extrabold">Cookie preferences</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Advertising content may use cookies or similar technologies. Choose Allow to create pages and load ads. If you Reject, you can browse Batify, but page creation will be unavailable.
            </p>
            {error && <p role="alert" className="mt-2 text-sm font-semibold text-flag">{error}</p>}
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" className="btn-primary" onClick={() => choose('accepted')}>Allow cookies</button>
              <button type="button" className="btn-ghost" onClick={() => choose('rejected')}>Reject cookies</button>
              {settingsOpen && choice !== null && (
                <button type="button" className="btn-ghost" onClick={closeSettings}>Cancel</button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
