import Link from 'next/link';
import { useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Header() {
  const { lang, changeLanguage, t } = useLanguage();
  const details = useRef(null);
  const menu = useRef(null);
  const closeMenu = () => menu.current.matches(':popover-open') && menu.current.hidePopover();

  const choose = (code) => {
    changeLanguage(code);
    details.current.open = false;
  };

  return (
    <header className="siteHeader">
      <div className="wrap">
        <Link className="logo" href="/">CSSM Group</Link>
        <button type="button" className="menuToggle" popoverTarget="menu" aria-label={t('menu-open')}><span></span></button>
        <nav id="menu" popover="auto" ref={menu}>
          <button type="button" className="menuToggle menuClose" popoverTarget="menu" popoverTargetAction="hide" aria-label={t('menu-close')}><span></span></button>
          <Link onClick={closeMenu} href="/#about">{t('section2-title')}</Link>
          <Link onClick={closeMenu} href="/#services">{t('section4-title')}</Link>
          <Link onClick={closeMenu} href="/#portfolio">{t('section5-title')}</Link>
          <Link onClick={closeMenu} href="/#projects">{t('projects-nav')}</Link>
          <Link onClick={closeMenu} href="/#contact">{t('footer-contacts')}</Link>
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
