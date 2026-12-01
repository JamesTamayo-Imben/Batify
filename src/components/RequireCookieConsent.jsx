import { Navigate } from 'react-router-dom'
import { useCookieConsent } from '../lib/cookieConsent'

export default function RequireCookieConsent({ children }) {
  const choice = useCookieConsent()
  if (choice === 'accepted') return children
  if (choice === null) {
    return (
      <div className="page-wrap text-center" role="status">
        Choose Allow cookies to create your page, or Reject cookies to return Home.
      </div>
    )
  }
  return <Navigate to="/" replace state={{ consentRequired: true }} />
}
