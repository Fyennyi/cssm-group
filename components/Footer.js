import parse from 'html-react-parser';
import { useLanguage } from '../contexts/LanguageContext';

const socials = [
  ['Facebook', 'https://www.facebook.com/cssm.group'],
  ['Twitter', 'https://www.twitter.com/CSSMGroup'],
  ['Instagram', 'https://www.instagram.com/cssm.group'],
  ['LinkedIn', 'https://www.linkedin.com/company/cssmgroup'],
];

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="footerContainer">
      <div className="wrap grid">
        <div>
          <h3>{t('site-title')}</h3>
          <p>{t('footer-description')}</p>
        </div>
        <div>
          <h3>{t('footer-contacts')}</h3>
          <p>{parse(t('footer-email'))}</p>
          <p>{parse(t('footer-phone'))}</p>
          <p>{t('footer-address')}</p>
        </div>
        <div>
          <h3>{t('footer-follow')}</h3>
          <ul>
            {socials.map(([name, url]) => <li key={name}><a href={url}>{name}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="wrap footerEnd">
        {t('footer-credit')} <a href="https://www.facebook.com/incolor.webstudio" target="_blank" rel="noopener noreferrer">InColor Studios</a>
      </div>
    </footer>
  );
}
