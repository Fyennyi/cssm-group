import { useState, useEffect } from 'react'
import Cookies from 'js-cookie'
import { useLanguage } from '../contexts/LanguageContext'

export default function CookieNotice() {
  const { t } = useLanguage();
  const [showNotice, setShowNotice] = useState(false);

  useEffect(() => {
    const consent = Cookies.get('cookieConsent');
    if (!consent) {
      setShowNotice(true);
    }
  }, []);

  const acceptCookies = () => {
    Cookies.set('cookieConsent', 'accepted', { expires: 365 })
    setShowNotice(false)
  }

  if (!showNotice) return null

  return (
    <div className="cookieNotice">
      <p>{t('cookie-notice-text')}</p>
      <button type="button" onClick={acceptCookies} className="btn">{t('cookie-notice-accept')}</button>
    </div>
  )
}
