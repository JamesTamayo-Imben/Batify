import { useEffect, useState } from 'react'
import Icon from './Icon'

const KEY = 'batify:install-dismissed'

function isStandalone() {
  return window.navigator.standalone === true ||
    (typeof window.matchMedia === 'function' && window.matchMedia('(display-mode: standalone)').matches)
}

function isIosSafari() {
  const ua = navigator.userAgent
  const ios = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  return ios && /safari/i.test(ua) && !/crios|fxios|edgios|opios/i.test(ua)
}

function wasDismissed() {
  try { return localStorage.getItem(KEY) === '1' } catch { return false }
}

function rememberDismissal() {
  try { localStorage.setItem(KEY, '1') } catch { /* Install hint remains dismissible for this visit. */ }
}

export default function InstallHint({ installPrompt, installed, onInstall, installError }) {
  const [show, setShow] = useState(false)
  const [iosInstructions, setIosInstructions] = useState(false)

  useEffect(() => {
    if (installed || isStandalone() || wasDismissed()) return undefined

    const reveal = () => {
      if (!wasDismissed() && !isStandalone() && !installed) {
        setIosInstructions(isIosSafari())
        setShow(true)
      }
    }
    if (installPrompt) reveal()
    const timer = window.setTimeout(reveal, 10000)
    return () => window.clearTimeout(timer)
  }, [installPrompt, installed])

  useEffect(() => {
    if (installed) {
      setShow(false)
      rememberDismissal()
    }
  }, [installed])

  function dismiss() {
    setShow(false)
    rememberDismissal()
  }

  if (!show || installed) return null

  return (
    <aside aria-label="Install Batify" className="fixed inset-x-3 bottom-[calc(4.9rem+env(safe-area-inset-bottom))] z-50 mx-auto max-w-lg rounded-2xl border-2 border-ink bg-sun p-4 pr-14 shadow-sticker md:inset-x-auto md:bottom-4 md:right-4">
      <p className="text-sm font-semibold">
        {installPrompt
          ? 'Install Batify for a handy home-screen shortcut. Your browser will ask you to confirm.'
          : iosInstructions
            ? <>Add Batify to your home screen: tap <Icon name="share" size={16} className="inline -translate-y-px" label="Share" /> then choose “Add to Home Screen”.</>
            : 'Want quicker access? Click Install Batify below to open the install prompt, or use your browser menu to add Batify to your home screen.'}
      </p>
      {installPrompt && <button type="button" className="btn-primary btn-sm mt-3" onClick={onInstall}>Install Batify</button>}
      {installError && <p role="alert" className="mt-2 text-sm font-semibold text-flag">{installError}</p>}
      {!installPrompt && <button type="button" className="btn-ghost btn-sm mt-2" onClick={dismiss}>Got it</button>}
      <button type="button" onClick={dismiss} aria-label="Dismiss install suggestion" className="absolute right-1 top-1 grid h-11 w-11 place-items-center rounded-full">
        <Icon name="close" size={18} />
      </button>
    </aside>
  )
}
