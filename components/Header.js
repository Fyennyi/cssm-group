import Link from 'next/link';
import { useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Header() {
  const { lang, changeLanguage, t } = useLanguage();
  const details = useRef(null);

  const choose = (code) => {
    changeLanguage(code);
    details.current.open = false;
  };

  return (
    <header className="siteHeader">
      <div className="wrap">
        <Link className="logo" href="/">CSSM Group</Link>
        <nav>
          <Link href="/#about">{t('section2-title')}</Link>
          <Link href="/#services">{t('section4-title')}</Link>
          <Link href="/#portfolio">{t('section5-title')}</Link>
          <Link href="/#contact">{t('footer-contacts')}</Link>
        </nav>
        <details className="languageSwitcher" ref={details}>
          <summary aria-label={t('dropdown-button')}>{lang.toUpperCase()}</summary>
          <ul>
            {[['uk', 'Українська'], ['en', 'English']].map(([code, label]) => (
              <li key={code}>
                <button type="button" lang={code} aria-current={lang === code || undefined} onClick={() => choose(code)}>{label}</button>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </header>
  );
}
