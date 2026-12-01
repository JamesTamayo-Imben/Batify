import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import Logo from './Logo'
import Icon from './Icon'
import InstallHint from './InstallHint'
import { COOKIE_SETTINGS_EVENT, useCookieConsent } from '../lib/cookieConsent'

const ITEMS = [
  { to: '/', label: 'Home', icon: 'home', end: true },
  { to: '/create', label: 'Write', desktopLabel: 'Write a letter', icon: 'pencil' },
  { to: '/edit', label: 'My page', icon: 'key' },
  { to: '/history', label: 'History', icon: 'clock' },
]

function isStandalone() {
  return window.navigator.standalone === true ||
    (typeof window.matchMedia === 'function' && window.matchMedia('(display-mode: standalone)').matches)
}

export default function NavShell() {
  const { pathname } = useLocation()
  const cookieConsent = useCookieConsent()
  const [installPrompt, setInstallPrompt] = useState(null)
  const [installed, setInstalled] = useState(isStandalone)
  const [installHelp, setInstallHelp] = useState(false)
  const [installError, setInstallError] = useState('')
  const [installing, setInstalling] = useState(false)

  useEffect(() => {
    const onBeforeInstallPrompt = (event) => {
      event.preventDefault()
      setInstallPrompt(event)
    }
    const onInstalled = () => {
      setInstalled(true)
      setInstallPrompt(null)
      setInstallHelp(false)
      setInstallError('')
      setInstalling(false)
    }

    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  async function installApp() {
    if (installing) return
    if (!installPrompt) {
      setInstallError('')
      setInstallHelp(true)
      return
    }

    try {
      setInstalling(true)
      setInstallError('')
      const promptResult = installPrompt.prompt()
      const { outcome } = await installPrompt.userChoice
      await promptResult
      setInstallPrompt(null)
      setInstallHelp(outcome !== 'accepted')
    } catch (error) {
      console.error('Could not open the Batify install prompt:', error)
      setInstallError('The install prompt could not be opened. Try “Install app” in your browser menu.')
      setInstallHelp(true)
    } finally {
      setInstalling(false)
    }
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper/95 pt-safe backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
          <Logo className="text-2xl" />
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {ITEMS.slice(1).map((i) => (
              <NavLink key={i.to} to={i.to} className={({ isActive }) => `whitespace-nowrap rounded-lg border-2 px-3 py-2 text-base font-bold transition-colors ${isActive ? 'border-ink bg-sun text-ink shadow-[0_2px_0_0_rgb(var(--ink))]' : 'border-transparent hover:bg-ink/5'}`}>{i.desktopLabel || i.label}</NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main key={pathname} className="min-w-0 flex-1 pb-nav md:pb-0"><Outlet /></main>

      <footer className="border-t-2 border-ink bg-ink text-sm text-white/80">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-8 gap-y-10 px-4 py-10 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:px-6 md:grid-cols-4 md:pb-10">
          <div className="col-span-2 md:col-span-1">
            <Logo className="!text-white text-2xl" />
            <p className="mt-4 max-w-xs leading-relaxed">Birthday letters, wishes, and gifts in one link.</p>
            {!installed && (
              <>
                <button type="button" className="btn-sun mt-4" onClick={installApp} disabled={installing}>
                  {installing ? 'Opening install prompt…' : 'Install Batify'}
                </button>
                {installHelp && !installError && (
                  <p className="mt-2 max-w-xs text-xs leading-relaxed" role="status">
                    This browser hasn’t offered a direct install prompt. Open its menu and choose “Install app” or “Add to Home Screen”.
                  </p>
                )}
                {installError && <p className="mt-2 max-w-xs text-xs font-semibold text-sun" role="alert">{installError}</p>}
              </>
            )}
          </div>
          <nav aria-label="Create and manage">
            <h2 className="font-bold text-white">Make a page</h2>
            <ul className="mt-3 space-y-1">
              <li><Link className="flex min-h-11 items-center hover:text-sun focus-visible:outline-sun" to="/create">Write a letter</Link></li>
              <li><Link className="flex min-h-11 items-center hover:text-sun focus-visible:outline-sun" to="/edit">Open my page</Link></li>
              <li><Link className="flex min-h-11 items-center hover:text-sun focus-visible:outline-sun" to="/history">Your history</Link></li>
            </ul>
          </nav>
          <nav aria-label="Learn about Batify">
            <h2 className="font-bold text-white">Learn</h2>
            <ul className="mt-3 space-y-1">
              <li><Link className="flex min-h-11 items-center hover:text-sun focus-visible:outline-sun" to="/how-it-works">How it works</Link></li>
              <li><Link className="flex min-h-11 items-center hover:text-sun focus-visible:outline-sun" to="/faq">Questions</Link></li>
              <li><Link className="flex min-h-11 items-center hover:text-sun focus-visible:outline-sun" to="/about">About Batify</Link></li>
              <li><Link className="flex min-h-11 items-center hover:text-sun focus-visible:outline-sun" to="/about-developer">About the developer</Link></li>
              <li><Link className="flex min-h-11 items-center hover:text-sun focus-visible:outline-sun" to="/contact">Contact us</Link></li>
            </ul>
          </nav>
          <div className="col-span-2 border-t border-white/20 pt-5 md:col-span-1 md:border-0 md:pt-0">
            <p className="font-bold text-white">Keep your edit link safe.</p>
            <p className="mt-2 leading-relaxed">Anyone with that private link can manage your page. Share the public page link with friends.</p>
            <Link to="/how-it-works" className="mt-3 inline-flex min-h-11 items-center font-bold text-sun underline underline-offset-4 hover:text-white focus-visible:outline-sun">Learn how it works</Link>
          </div>
          <div className="col-span-2 flex flex-col gap-2 border-t border-white/20 pt-5 text-xs sm:flex-row sm:items-center sm:justify-between md:col-span-4">
            <div>
              <p>Batify · Bati na, may pa-gift pa.</p>
              <button type="button" className="mt-2 min-h-11 underline underline-offset-4 hover:text-sun focus-visible:outline-sun" onClick={() => window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT))}>
                Cookie settings{cookieConsent ? ` (${cookieConsent})` : ''}
              </button>
            </div>
            <Link to="/" className="min-h-11 inline-flex items-center hover:text-sun focus-visible:outline-sun">Back to home</Link>
          </div>
        </div>
      </footer>

      <InstallHint installPrompt={installPrompt} installed={installed} onInstall={installApp} installError={installError} />

      <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-ink bg-paper md:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <ul className="mx-auto grid max-w-md grid-cols-4">
          {ITEMS.map((i) => (
            <li key={i.to}>
              <NavLink to={i.to} end={i.end} className={({ isActive }) => `mx-1 my-1 flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl border-2 text-xs font-bold transition-colors ${isActive ? 'border-ink bg-sun text-ink shadow-[0_2px_0_0_rgb(var(--ink))]' : 'border-transparent text-muted hover:bg-ink/5'}`}>
                {({ isActive }) => (
                  <>
                    <span className="grid h-7 w-12 place-items-center rounded-full"><Icon name={i.icon} size={20} /></span>
                    {i.label}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
